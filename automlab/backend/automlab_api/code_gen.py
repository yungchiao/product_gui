import datetime
import io
import logging
import os
import jsons
from collections import UserDict
from pathlib import Path
from typing import AnyStr, Dict

from api.clients import DocFileNameBuilder
from api.config import Config
from api.datastudio import DataStudioUserDoc, create_client
from api.model import ensure_request_content
from code_generator.code_parse import lookup, parse_generated_code
from code_generator.engines import (BaseEngine, CodeTemplateLookUp,
                                    EngineFactory)
from flask import (Blueprint, Request, current_app, g, request, send_file,
                   session)
from werkzeug.utils import secure_filename

bp = Blueprint("aml_code_gen", __name__)
logger = logging.getLogger(__name__)
default_template_name = "aml_1.2.jinja"
ALLOWED_EXTENSIONS = {'txt', 'py'}
DEFAULT_MOUNT_PATH = "/home/jovyan/automlab/"

class AmlCodeData(UserDict):
    """domain data for AutoMLab code generation

    Properties
    ----------

        - project_name: string
        - dataset_training: string
        - dataset_test: string
        - split_training_data_as_test: bool
        - label_column: string
        - feature_columns: string[], e.g. ["col1", "col2"]
        - excluded_feature_columns: string[], e.g. ["col1", "col2"]
        - models_to_run: string[], e.g. ["logistic_regression", "random_forest", "lightgbm", "gradient_boosted_tree]
        - mmlspark_version_string: string
        - mmlspark_repos : string[]
        - num_generations: int
        - max_generations: int
        - training_timeout: string (e.g. 10s, 10m, 10h)
        - expect_performance
            - auc:float (0.0 - 1.0)
            - acc:float (0.0 - 1.0)
            - f1:float (0.0 - 1.0)
            - precision:float (0.0 - 1.0)
            - recall:float (0.0 - 1.0)
        - max_categories_threshold
        - is_smote_enabled: bool
        - auto_visualization: bool
        - note: string
    
    """

    # parse data in constructor
    def __init__(self, data: Dict):
        super().__init__(data)
        # set a iso8601 timestamp if not provided
        if not self.data.get("generated_timestamp"):
            self.data["generated_timestamp"] = datetime.datetime.now().isoformat()

    def is_valid(self) -> bool:
        """Checks if the data is valid.
        
        Required Properties
        -------------------

        - project_name: string
        - training_data: string
        - label_column: string
        - timeout: string (e.g. 10s, 10m, 10h)
        - models_to_run: string[]. The accpeted values are "logistic_regression", "random_forest", "lightgbm", "gradient_boosted_tree"
        - num_generations: positive integer

        
        """
        if self.data is None:
            return False

        if not self.data.get("project_name"):
            logger.info('project name is not provided.')
            return False

        if not self.data.get("training_data"):
            logger.info('training_data is not provided.')
            return False

        if not self.data.get("label_column"):
            logger.info('label_column is not provided.')
            return False

        if not self.data.get("timeout"):
            logger.info('timeout is not provided.')
            return False

        if not self.data.get("models_to_run"):
            logger.info('models_to_run is not provided.')
            return False
        
        if self.data.get('feature_columns'):
            if not isinstance(self.data.get('feature_columns'), list):
                logger.info('feature_columns is not a list.')
                return False
            
        if self.data.get('excluded_feature_columns'):
            if not isinstance(self.data.get('excluded_feature_columns'), list):
                logger.info('excluded_feature_columns is not a list.')
                return False

        # check invalid value for algorithms
        for algo in self.data.get("models_to_run"):
            if algo not in [
                    "logistic_regression", "random_forest", "lightgbm",
                    "gradient_boosted_tree"
            ]:
                logger.info(f'invalid algorithm name: {algo}')
                return False

        if not self.data.get("num_generations"):
            logger.info('num_generations is not provided.')
            return False

        # check num_generations is positive integer and less than 100
        try:
            num_generations = int(self.data.get("num_generations"))
            if num_generations <= 0:
                logger.info('num_generations is not a positive integer.')
                return False
            if num_generations > 100:
                logger.info('num_generations is too large. max is 100.')
                return False
        except ValueError:
            logger.info('num_generations is not a valid integer.')
            return False

        return True


class Factory(EngineFactory):
    """AutoMLab code generator engine factory"""

    def get_engine(self):
        """
        Gets the default engine object that looks for templates inside the current package.
        """
        cfg: Config = current_app.config["app_config"]
        if cfg is None:
            raise ValueError(
                "Try to initialize the engine, but current app does not have Config object."
            )

        class AmlCodeEngine(BaseEngine):

            def build(self, *, template_file: str,
                      template_data: AmlCodeData) -> AnyStr:
                return super().build(template_file=template_file,
                                     template_data=template_data)

        return AmlCodeEngine(
            CodeTemplateLookUp.by_file_location(
                [cfg.static_template_folder, cfg.local_template_folder]))


def get_code_gen_engine():
    """Gets the instance of code generation engine"""
    return Factory().get_engine()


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
    id = secure_filename(snippet_id)
    logger.info(f"Get code snippet with id={id}")
    if current_app.internal_code_cache:
        for uid, code_body in current_app.internal_code_cache:
            if uid == id:
                logger.info(f"Found code snippet with id={id}")
                return code_body, 200

    logger.info(f"Code body not found with id={id}")
    return "File not found", 400


@bp.route("/code_snippet/download/<snippet_id>")
def download_snippet(snippet_id):
    """Find the code body in the cache and send a Python file to the browser"""
    id = secure_filename(snippet_id)
    logger.info(f"Download code snippet with id={id}")
    if current_app.internal_code_cache and len(
            current_app.internal_code_cache) > 0:
        for uid, code_body in current_app.internal_code_cache:
            if uid == id:
                logger.info(f"Found code snippet with id={id}")
                file_buffer = io.BytesIO(bytearray(code_body,
                                                   encoding="utf-8"))
                return send_file(file_buffer,
                                 as_attachment=True,
                                 mimetype="text/plain",
                                 download_name=f"{id}")

    logger.info(f"Code body not found with id={id}")
    return "File not found.", 400


@ensure_request_content
@bp.route("/code_snippet", methods=["POST"])
def generate():
    try:
        engine = get_code_gen_engine()
        body = request.get_json(True)
        if 'params' not in body:
            logger.info("No params found in the request body.")
            return {"result": "error", "reason": "no params found."}
        params = body.get('params')
        # convert to valid model names(algorithm names)
        params['models_to_run']  = convert_model_names( params.get('models_to_run', []) )
        # convert_to_list_of_str_repr_in_dict(params, "feature_columns")
        # convert_to_list_of_str_repr_in_dict(params, "excluded_feature_columns")
        
        logger.debug(f'converted models_to_run={params.get("models_to_run")}')
        o = AmlCodeData(params)
        if( o.is_valid() == False):
            return {"result": "error", "reason": "invalid params."}, 400
        
        logger.info(f"creating code snippet with data={o.data}")
        code_snippet = engine.build(template_file=default_template_name,
                                    template_data=o)
        file_name_builder = DocFileNameBuilder()
        file_name = file_name_builder.build(product_name="AML",
                                            name=o.get("project_name", "untitled"),
                                            file_extension="py")
        logger.info(f"file name generated, file_name={file_name}")
        simple_gen_code_cache(file_name, code_snippet)
        return {
            "code": code_snippet,
            "snippet_id": file_name,
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}

def allowed_file_name(name:str) -> bool:
    """simple validates the file name uploaded by user."""
    return "." in name and name.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@ensure_request_content
@bp.route("/code_snippet/upload", methods=["POST"])
def upload_code_snippet():

    file = None

    if "file" in request.files:
        file = request.files['file']
        if file.filename == "":
            return {"result": "error", "reason": "no file selected"}
    
    if file is None:
        return {"result": "error", "reason": "no file uploaded"}

    fn = secure_filename(file.filename)
    if fn == "":
        return {"result": "error", "reason": "file name is not valid"}

    if not allowed_file_name(fn):
        return {"result": "error", "reason": "file name is not allowed"}

    text = file.read()
    # logger.info(f"uploaded: \n{text}")

    parsed_code_model = parse_generated_code(text)
    vm = build_parameter_value_map(parsed_code_model)

    if len(vm.get("exceptions", [])) > 0 or vm is None:
        return {"result": "error", "params": vm.get("params"), "reason": "some fields could not be recognized.", "detail": vm.get("exceptions")}
    else:
        return {"result": "ok", "params": vm.get("params"), "detail": "", "reason": ""}


def build_parameter_value_map(parsed_map) -> dict:
    if not parsed_map:
        return None

    vm = {}
    vm["params"] = map = {}
    vm["exceptions"] = []

    try:
        g = lookup("APP_NAME", parsed_map)
        map["APP_NAME"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"APP_NAME")

    try:
        g = lookup("DATASET_TRAINING", parsed_map)
        map["DATASET_TRAINING"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"DATASET_TRAINING")
    
    try:
        g = lookup("DATASET_TEST", parsed_map)
        map["DATASET_TEST"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"DATASET_TEST")

    try:
        g = lookup("SPLIT_TRAINING_DATA_AS_TEST", parsed_map)
        map["SPLIT_TRAINING_DATA_AS_TEST"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"SPLIT_TRAINING_DATA_AS_TEST")

    try:
        g = lookup("LABEL_COLUMN", parsed_map)
        map["LABEL_COLUMN"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"LABEL_COLUMN")

    try:
        g = lookup("MODELS_TO_RUN", parsed_map)
        map["MODELS_TO_RUN"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"MODELS_TO_RUN")

    try:
        g = lookup("MAX_GENERATION", parsed_map)
        map["MAX_GENERATION"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"MAX_GENERATION")
    
    try:
        g = lookup("MAX_CATEGORIES_THRESHOLD", parsed_map)
        map["MAX_CATEGORIES_THRESHOLD"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"MAX_CATEGORIES_THRESHOLD")

    try:
        g = lookup("FEATURE_COLUMNS", parsed_map)
        map["FEATURE_COLUMNS"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"FEATURE_COLUMNS")

    try:
        g = lookup("EXCLUDED_FEATURE_COLUMNS", parsed_map)
        map["EXCLUDED_FEATURE_COLUMNS"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"EXCLUDED_FEATURE_COLUMNS")

    try:
        g = lookup("ENABLE_SMOTE", parsed_map)
        map["ENABLE_SMOTE"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"ENABLE_SMOTE")

    try:
        g = lookup("IS_AUTOVISUALIZATION", parsed_map)
        map["IS_AUTOVISUALIZATION"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"IS_AUTOVISUALIZATION")

    try:
        g = lookup("user_timeout", parsed_map)
        map["user_timeout"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"user_timeout")
    
    try:
        g = lookup("threshold_auc", parsed_map)
        map["threshold_auc"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"threshold_auc")

    try:
        g = lookup("threshold_f1", parsed_map)
        map["threshold_f1"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"threshold_f1")

    try:
        g = lookup("threshold_acc", parsed_map)
        map["threshold_acc"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"threshold_acc")

    try:
        g = lookup("threshold_recall", parsed_map)
        map["threshold_recall"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"threshold_recall")

    try:
        g = lookup("threshold_precision", parsed_map)
        map["threshold_precision"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"threshold_precision")

    try:
        g = lookup("mmlspark_repositories", parsed_map)
        map["mmlspark_repositories"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"mmlspark_repositories")
    
    try:
        g = lookup("mmlspark_version_string", parsed_map)
        map["mmlspark_version_string"] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"mmlspark_version_string")



    return vm


@bp.route("/code_snippet/save", methods=["POST"])
def save_code_snippet_by_id():
    """Per user request, save the code snippet to the Doc API.
    
    ```
    json params:
    {
        "snippet_id": "the id of the code snippet",
        "description": "the description of the code snippet"
    }
    ```

    returns:
    ```
    {
        "result": "ok",
        "reason": ""
    }
    ```
    """

    # gets the snippet content by id from the cache
    # and calls DataStudioDocClient to save the snippet
    params = request.get_json(True)

    if 'snippet_id' not in params:
        logger.info("No snippet_id found in the request body.")
        return {"result": "error", "reason": "no snippet_id found."}
    
    if 'description' not in params:
        logger.warn("No description found in the request body.")
        
    snippet_id = params.get('snippet_id')

    snippet_content = None
    if current_app.internal_code_cache:
        for uid, code_body in current_app.internal_code_cache:
            if uid == snippet_id:
                logger.info(f"Found code snippet with id={snippet_id}")
                snippet_content = code_body
                break

    if snippet_content is None:
        logger.info(f"Code body not found with id={snippet_id}")
        return False
    
    # wrap snippet_content to bytes
    file_obj = bytes(snippet_content, 'utf-8')

    mount_path = DEFAULT_MOUNT_PATH.rstrip("/") +  "/" + str(snippet_id).lstrip('/') 
    logger.info(f"mount_path={mount_path}")
    # create Doc object 
    doc = DataStudioUserDoc.from_dict({
        'namespace': os.getenv("DOC_API_NAMESPACE"),
        'product_name': os.getenv("DOC_API_PRODUCT_NAME"),
        'file_name': snippet_id,
        'file': file_obj,
        'file_content': snippet_content,
        'description': params.get('description', 'undefined'),
        'labels': {},
        'mountPath': mount_path 
    })

    # use DataStudioDocClient
    doc_client = create_client({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": os.getenv("DOC_API_NAMESPACE"),
        "timeout": 5
    })

    result = doc_client.create(doc)

    if result:
        return {"result": "ok", "reason": "", "doc": jsons.dump(doc)}, 200
    else:
        return {"result": "error", "reason": "failed to save the snippet."}, 400
    


def convert_model_names(models: list) -> list:
    """Converts the model names to the format that can be used in the code generation engine.
    For example, the model name "LogisticRegression" will be converted to "logistic_regression".

    - LightGBM will convert to "lightgbm"
    - Random Forest will convert to "random_forest"
    - GBT will conver to "gradient_boosted_tree"
    - Logistic Regression will convert to "logistic_regression"
    """
    if models is None:
        return []

    if len(models) == 0:
        return []

    converted = []
    for m in models:
        if m == "LightGBM":
            converted.append("lightgbm")
        elif m == "Random Forest":
            converted.append("random_forest")
        elif m == "GBT":
            converted.append("gradient_boosted_tree")
        elif m == "Logistic Regression":
            converted.append("logistic_regression")
        else:
            converted.append(m.lower())

    return converted


def conver_to_list_of_str_repr(val: str, sep: str = ",") -> str:
    """Utility function to ensure list of str can output valid Python statement.

    When input a string: 'a, b, c'
    Then output a string: "["a", "b", "c"]"

    When input a string: 'a'
    Then output: '['a']'

    When input a string: '[ ... ]'
    Then output: '[...]' (unchanged)
    """

    if not val or not val.strip():
        return "[]"

    test = val.strip()

    if test.startswith("[") and test.endswith("]"):
        return val

    test = test.split(sep)
    test = [f"""{item.strip()}""" for item in test]

    return test


def convert_to_list_of_str_repr_in_dict(data: dict, key: str) -> dict:
    """checkout the value according to the key in data(map) collection
    and ensure the value is a propery list of str representation"""
    if key not in data:
        raise ValueError("key not found")

    logger.info(f"converting {conver_to_list_of_str_repr(data.get(key))}")
    data[key] = conver_to_list_of_str_repr(data.get(key))

    return data