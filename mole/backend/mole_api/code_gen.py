import io
import json
import logging
import os
import secrets
import subprocess
from datetime import datetime
from pathlib import Path
from shlex import quote
from typing import AnyStr, Dict
from api.clients import DocFileNameBuilder
from api.datastudio import save_doc_by_request
from pyhocon.converter import HOCONConverter

from flask import (Blueprint, Request, current_app, g, request, send_file,
                   session)
from werkzeug.utils import secure_filename

ALLOWED_EXTENSIONS = {'txt', 'conf'}
DEFAULT_MOUNT_PATH = "/home/jovyan/mole/"

bp = Blueprint("mole_code_gen", __name__)
logger = logging.getLogger(__name__)

MAX_NUM_CACHED_CODE_SNIPPET = 200


def simple_gen_code_cache(uid: str, code: str):
    """Append new snippet into the cache. But if the cache is full, the first one will be removed.

    NOTE: If you're going to change this implementation. please refer to the create_app() routine.
    """

    if len(current_app.internal_code_cache) > MAX_NUM_CACHED_CODE_SNIPPET:
        current_app.internal_code_cache.pop(0)

    logger.info(
        f"OK. The system stores code in cache with uid={uid} len={len(code)}")
    current_app.internal_code_cache.append((uid, code))
    return (uid, code)


@bp.route("/code_snippet/<snippet_id>")
def get_snippet(snippet_id):
    """File the code body and send JSON to the browser"""
    if current_app.internal_code_cache:
        for uid, code_body in current_app.internal_code_cache:
            if uid == snippet_id:
                return code_body, 200

    logger.info(f"Code body not found with id={snippet_id}")
    return "File not found", 400


@bp.route("/code_snippet/download/<snippet_id>")
def download_snippet(snippet_id):
    """Find the code body in the cache and send a file to the browser"""
    if current_app.internal_code_cache and len(
            current_app.internal_code_cache) > 0:
        for uid, code_body in current_app.internal_code_cache:
            if uid == snippet_id:
                file_buffer = io.BytesIO(bytearray(code_body,
                                                   encoding="utf-8"))
                return send_file(file_buffer,
                                 as_attachment=True,
                                 mimetype="text/plain",
                                 download_name=f"{snippet_id}")

    logger.info(f"Code body not found with id={snippet_id}")
    return "File not found.", 400


@bp.route("/code_snippet", methods=["POST"])
def generate():
    """Try to generate a valid HOCON file and return the file content."""
    data: dict = request.get_json()
    if data["product"]["name"] != "mole":
        return "incorrect product", 400

    source = data.get("params")
    if source is None:
        return "invalid request. no params found", 400
    
    if source.get("uiProjectName") is None:
        return "invalid request. no uiProjectName found", 400

    # ensure the `mole` is the root element according to Mole spec.
    if source.get("mole") is None:
        source = {"mole": source}

    # append timestamp
    source["mole"]["generatedTimestamp"] = datetime.now().isoformat()
    user_project_name = source["mole"]["uiProjectName"]
    src = json.dumps(source)
    logger.info(f"current app instance path = {current_app.instance_path}")
    logger.info("incoming params to generate: \n" + src)

    file_name = DocFileNameBuilder().build(product_name="MOLE", 
                                           name=f"{user_project_name}", 
                                           file_extension='conf')
    hocon = convert_to_hocon(src)
    simple_gen_code_cache(file_name, hocon)

    return {"result": "ok", "snippet_id": file_name, "code": hocon}, 200


EXT_JAR_LOCATION = r'json-hocon.jar'
TEMP_JSON_FILE = r"_temp"
TEMP_HOCON_FILE = r"_temp"


def remove_quotes_from_env_like_values(text: str) -> str:
    """
    search the whole text.
    find and replace the env-like variable with the value without surrounding quotes. see use cases below.
    finally return the modified text.
    
    USE CASES
    ----

    GIVEN username="$VALUE"
    OR username='$VALUE'
    THEN removes the quotes
    AND return username=$VALUE

    GIVEN username = "$VALUE"
    OR username = '$VALUE'
    THEN removes the quotes
    AND return username = $VALUE
    AND be sure the space before and after the equal sign is preserved.

    GIVEN username=$VALUE
    THEN do nothing

    GIVEN username=VALUE
    THEN do nothing

    GIVEN username="VALUE"
    OR username='VALUE'
    THEN do nothing

    >>> remove_quotes_from_env_like_values('username="$VALUE"')
    'username=$VALUE'

    >>> remove_quotes_from_env_like_values('username = "$VALUE"')
    'username = $VALUE'

    >>> remove_quotes_from_env_like_values(f"username='$VALUE'")
    'username=$VALUE'

    >>> remove_quotes_from_env_like_values('username=$VALUE')
    'username=$VALUE'

    >>> remove_quotes_from_env_like_values('username=VALUE')
    'username=VALUE'

    >>> text2 = '''
    ... {
    ... username="$VALUE",
    ... password = "$PASSWORD"
    ... product = foo
    ... name="bar"
    ... }'''
    >>> text2 = remove_quotes_from_env_like_values(text2)
    >>> text3 = '''
    ... {
    ... username=$VALUE,
    ... password = $PASSWORD
    ... product = foo
    ... name="bar"
    ... }'''
    >>> print( text2 == text3)
    True
    
    """
    import re
    pattern = re.compile(r'(\w+)(\s*)=(\s*)([\"\'])(\$\w+)([\"\'])')
    return pattern.sub(r'\1\2=\3\5', text)


def surround_env_like_values_with_quotes(text: str) -> str:
    """
    find text like `name = $VALUE` and surround the $VALUE with quotes, like `name = "$VALUE"`

    USE CASES
    ----

    GIVEN username=$VALUE
    THEN return username="$VALUE"

    GIVEN username = $VALUE
    THEN return username = "$VALUE"

    GIVEN username = V$VALUE
    THEN do nothing

    GIVEN username = VVVV$
    THEN do nothing

    GIVEN username = "$VALUE"
    THEN do nothing

    >>> surround_env_like_values_with_quotes('username=$VALUE')
    'username="$VALUE"'

    >>> surround_env_like_values_with_quotes('username = $VALUE')
    'username = "$VALUE"'

    >>> surround_env_like_values_with_quotes('username = V$VALUE')
    'username = V$VALUE'

    >>> surround_env_like_values_with_quotes('username = VVVV$')
    'username = VVVV$'

    """
    import re
    pattern = re.compile(r'(\w+)(\s*)=(\s*)(\$\w+)')
    return pattern.sub(r'\1\2=\3"\4"', text)


def convert_to_hocon(rawJson: str) -> str:
    source_file = os.path.join(
        current_app.instance_path,
        f"{TEMP_JSON_FILE}_{secrets.token_hex()[:4]}.json")
    dest_file = os.path.join(
        current_app.instance_path,
        f"{TEMP_HOCON_FILE}_{secrets.token_hex()[:4]}.conf")
    with open(source_file, mode="w+") as f:
        f.write(rawJson)
        f.flush()
        f.close()

    HOCONConverter.convert_from_file(source_file, dest_file, "hocon", 4, False)

    with open(dest_file, mode="r") as r:
        hocon_text = remove_quotes_from_env_like_values(r.read())
        logger.debug(f"hocon text output = \n{hocon_text}")
        r.close()

    try:
        os.remove(source_file)
        os.remove(dest_file)
    except:
        logger.error("failed to remove temp files")

    return hocon_text


def convert_to_json(rawHocon: str) -> str:
    source_file = os.path.join(
        current_app.instance_path,
        f"{TEMP_JSON_FILE}_{secrets.token_hex()[:4]}.conf")
    dest_file = os.path.join(
        current_app.instance_path,
        f"{TEMP_HOCON_FILE}_{secrets.token_hex()[:4]}.json")

    with open(source_file, mode="w+") as f:
        rawHocon = surround_env_like_values_with_quotes(rawHocon)
        f.write(rawHocon)
        f.flush()
        f.close()

    HOCONConverter.convert_from_file(source_file, dest_file, "json", 4, False)

    with open(dest_file, mode="r") as r:
        json_text = r.read()
        logger.debug(f"json text output = \n{json_text}")
        r.close()

    try:
        os.remove(source_file)
        os.remove(dest_file)
    except:
        logger.error("failed to remove temp files")

    return json_text


def toFormat(format: str, path_to_src: str, path_to_dest: str):
    """utility function to convert JSON to Hocon or Hocon to Json files."""
    jar_path = os.path.join(current_app.instance_path, EXT_JAR_LOCATION)
    command = f"java -cp {quote(jar_path)} net.shiue.HoconJsonConverter {quote(format)} {quote(path_to_src)} {quote(path_to_dest)}"
    logger.info(f"executing={command}")
    # note: I turn on the shell=True, so above string-variables are wrapped with quote()
    cp = subprocess.run(command, check=False, shell=True)

    if cp.returncode != 0:
        logger.error("failed to convert JSON to HOCON")
        raise Exception(cp.stderr)

    return Path(path_to_dest)


def toHocon(path_to_src: str, path_to_dest: str):
    """convert a JSON file to a HOCON file."""
    return toFormat("HOCON", path_to_src, path_to_dest)


def toJson(path_to_src: str, path_to_dest: str):
    """convert a HOCON file to a JSON file."""
    return toFormat("JSON", path_to_src, path_to_dest)


def allowed_file_name(name: str) -> bool:
    """simple validates the file name uploaded by user."""
    return "." in name and name.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@bp.route("/code_snippet/upload", methods=["POST"])
def upload_code_snippet():
    """User uploads a file and system returns the parameter name and value in it.
    If there are any errors, they will be recored and return.
    """
    upload = None

    if "file" in request.files:
        upload = request.files[
            'file']  # client's upload process should have key 'file'
        if upload.filename == "":
            return {"result": "error", "reason": "no file selected"}

    if upload is None:
        return {"result": "error", "reason": "no file uploaded"}

    fn = secure_filename(upload.filename)
    if fn == "":
        return {"result": "error", "reason": "file name is not valid"}

    if not allowed_file_name(fn):
        return {"result": "error", "reason": "file name is not allowed"}

    if upload.content_length >= 10 * 1000 * 1000:  # not reliable due to content_length usualy not avaliable.
        return {"result": "error", "reason": "file is too large"}

    text = upload.read()
    print(f"incoming file content(may be byte) \n{text}")

    try:
        result = convert_to_json(text.decode('utf-8'))
    except (UnicodeDecodeError, AttributeError):
        result = convert_to_json(str(text, "utf-8"))
    except:
        logger.error(msg="failed to convert to json ", stack_info=True)
        return {
            "result": "error",
            "reason": "the file is not valid or not supported format"
        }

    return {"result": "ok", "params": result}



@bp.route('/code_snippet/save', methods=['POST'])
def save_code_snippet_by_id():
    """save the code snippet via the doc api."""
    # define the snippet lookup function for the save_doc_by_request() to use
    def get_from_cache(id):
        if current_app.internal_code_cache:
            for uid, code_body in current_app.internal_code_cache:
                if uid == id:
                    logger.info(f"Found code snippet with id={id}")
                    return code_body
                
        return None


    # calls the common save doc routine
    resp = save_doc_by_request(request, DEFAULT_MOUNT_PATH, get_from_cache )
    return resp



if __name__ == "__main__":
    # run doc test
    import doctest
    doctest.testmod()
