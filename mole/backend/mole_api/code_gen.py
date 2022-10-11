import subprocess
import json
import logging
import os
import io
from collections import UserDict
from datetime import datetime
from enum import Enum
from pathlib import Path
import secrets
from typing import AnyStr, Dict

from api.config import Config
from api.model import ensure_request_content
from flask import g, Blueprint, Request, current_app, session, request, send_file
from werkzeug.utils import secure_filename
from code_generator.code_parse import lookup, parse_generated_code
from shlex import quote


bp = Blueprint("mole_code_gen", __name__)
logger = logging.getLogger(__name__)

@bp.route("/health", methods=["GET"])
def healthy_check():
    """just return a service time"""
    return {"status": "ok", "datetime": datetime.now().isoformat()}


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
    if current_app.internal_code_cache  and len(current_app.internal_code_cache ) > 0:
        for uid, code_body in current_app.internal_code_cache :
            if uid == snippet_id:
                file_buffer = io.BytesIO(bytearray(code_body, encoding="utf-8"))
                return send_file(file_buffer, 
                        as_attachment=True,
                        mimetype="text/plain", 
                        download_name=f"mole_{snippet_id}.conf")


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

    # ensure the `mole` is the root element according to Mole spec.
    if source.get("mole") is None:
        source = {"mole": source}

    # append timestamp
    source["mole"]["generatedTimestamp"] = datetime.now().isoformat()
    src = json.dumps(source)
    logger.info(f"current app instance path = {current_app.instance_path}")
    logger.info("incoming params to generate: \n" + src)

    uid = secrets.token_hex()[:4]
    hocon = convert_to_hocon(src)
    simple_gen_code_cache(uid, hocon)

    return {"result": "ok",
            "snippet_id": uid,
            "code": hocon}, 200


# FIXME: shoudl be stored in static dir of Flask
EXT_JAR_LOCATION = r'json-hocon.jar'
TEMP_JSON_FILE = r"_temp"
TEMP_HOCON_FILE = r"_temp"


def convert_to_hocon(rawJson: str) -> str:
    source_file = os.path.join(current_app.instance_path, f"{TEMP_JSON_FILE}_{secrets.token_hex()[:4]}.json")
    dest_file = os.path.join(current_app.instance_path, f"{TEMP_HOCON_FILE}_{secrets.token_hex()[:4]}.conf")
    with open(source_file, mode="w+") as f:
        f.write(rawJson)
        f.flush()
        f.close()

    with open(dest_file, mode="w+") as f2:
        toHocon(source_file, dest_file)
        f2.close()

    with open(dest_file, mode="r") as r:
        hocon_text = r.read()
        r.close()

    try:
        os.remove(source_file)
        os.remove(dest_file)
    except:
        logger.error("failed to remove temp files")

    return hocon_text


def convert_to_json(rawHocon: str) -> str:
    source_file = f"{TEMP_HOCON_FILE}_{secrets.token_hex()[:4]}.conf"
    dest_file = f"{TEMP_JSON_FILE}_{secrets.token_hex()[:4]}.json"
    with open(source_file, mode="w+") as f:
        f.write(rawHocon)
        f.flush()
        f.close()

    toHocon(source_file, dest_file)

    with open(dest_file, mode="r") as r:
        hocon_text = r.read()
        r.close()

    try:
        os.remove(source_file)
        os.remove(dest_file)
    except:
        logger.error("failed to remove temp files")

    return hocon_text


def toFormat(format: str, path_to_src: str, path_to_dest: str):
    """utility function to convert JSON to Hocon or Hocon to Json files."""
    jar_path = os.path.join(current_app.instance_path, EXT_JAR_LOCATION)
    command = f"java -cp {quote(jar_path)} net.shiue.HoconJsonConverter {quote(format)} {quote(path_to_src)} {quote(path_to_dest)}"
    logger.info(f"executing={command}")
    # note: I turn on the shell=True, so above string-variables are wrapped with quote()
    cp = subprocess.run( command , check=False, shell=True) 

    if cp.returncode != 0:
        logger.error("failed to convert JSON to HOCON")
        raise Exception(cp.stderr)

    return Path(path_to_dest)


def toHocon(path_to_src: str, path_to_dest: str):
    """convert a JSON file to a HOCON file."""
    return toFormat("HOCON", path_to_src, path_to_dest)


def toJson(path_to_src: str, path_to_dest: str):
    """convert a JSON file to a HOCON file."""
    return toFormat("JSON", path_to_src, path_to_dest)
