import logging
import os
import io
from collections import UserDict
from datetime import datetime
from enum import Enum
import secrets
from typing import AnyStr, Dict
from pathlib import Path

from api.config import Config
from api.model import ensure_request_content
from code_generator.engines import (BaseEngine, CodeTemplateLookUp,
                                    EngineFactory)
from flask import g, Blueprint, Request, current_app, session, request, send_file
from werkzeug.utils import secure_filename
from code_generator.code_parse import lookup, parse_generated_code
from api.git import clone_with_http, push_all_changes, set_existed_repo


bp = Blueprint("tb_code_gen", __name__)
logger = logging.getLogger(__name__)

# The default Jinja file to generate code with.
default_template_name = "tb_1.0_2.jinja"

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


class TbCodeData(UserDict):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self["generated_timestamp"] = datetime.now().isoformat()
        self["file_hash"] = secrets.token_hex()[:8]
        # output path is optional
        # https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/187
        if self.get(Keys.MODEL_OUTPUT_PATH.value) is None or self.get(Keys.MODEL_OUTPUT_PATH.value) == "":
            self[Keys.MODEL_OUTPUT_PATH.value] = get_default_output_dir_name()
        

def get_default_output_dir_name() -> str :
    """get dir name by timestamp in ISO8601 format"""
    from datetime import datetime
    return datetime.now().strftime("%Y%m%dT%H%M%S")

class Keys(Enum):
    LABEL_TABLE_FULL_TABLE_NAME = "label_table_full_table_name"
    LABEL_TABLE_TARGET_ID_COLUMN_NAMES = "label_table_target_id_column_names"
    LABEL_TABLE_TIME_COLUMN_NAME = "label_table_time_column_name"
    LABEL_TABLE_LABEL_COLUMN_NAME = "label_table_label_column_name"
    LABEL_TABLE_SAMPLING_RATE = "label_table_sampling_rate"
    LABEL_TABLE_POSITIVE_SAMPLING_RATE = "label_table_positive_sampling_rate"
    FEATURE_TABLE_USE_DATABASES = "feature_table_use_databases"
    FEATURE_TABLE_INCLUDE_TABLES = "feature_table_include_tables"
    FEATURE_TABLE_EXCLUDE_TABLES = "feature_table_exclude_tables"
    FEATURE_TABLE_MAX_NUM_DATAFRAMES_PER_SELECTION = "feature_table_max_num_dataframes_per_selection"
    FEATURE_TABLE_COLUMN_FILTER_DATE_TYPE_NULL_RATE = "feature_table_column_filter_date_type_null_rate"
    FEATURE_TABLE_COLUMN_FILTER_TIME_TYPE_NULL_RATE = "feature_table_column_filter_time_type_null_rate"
    FEATURE_TABLE_COLUMN_FILTER_NUMERICAL_TYPE_NULL_RATE = "feature_table_column_filter_numerical_type_null_rate"
    FEATURE_TABLE_COLUMN_FILTER_BOOLEAN_TYPE_NULL_RATE = "feature_table_column_filter_boolean_type_null_rate"
    FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_NULL_RATE = "feature_table_column_filter_categorical_type_null_rate"
    FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_COUNT = "feature_table_column_filter_categorical_type_distinct_count"
    FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_RATE = "feature_table_column_filter_categorical_type_distinct_rate"
    ALGORITHM_MIN_SU = "algorithm_min_su"
    KEY_TABLE_FULL_TABLE_NAME = "key_table_full_table_name"
    # https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/187
    # KEY_TABLE_TARGET_ID_COLUMN_NAMES = "key_table_target_id_column_names"
    # KEY_TABLE_TIME_COLUMN_NAME = "key_table_time_column_name"
    SPARK_ENV_RESOURCE_DYNAMICAL_ALLOCATION = "spark_env_resource_dynamical_allocation"
    SPARK_ENV_NUM_CPU_CORE_FOR_DRIVER = "spark_env_num_cpu_core_for_driver"
    SPARK_ENV_NUM_RAM_FOR_DRIVER = "spark_env_num_ram_for_driver"
    SPARK_ENV_NUM_CPU_CORE_FOR_EXECUTOR = "spark_env_num_cpu_core_for_executor"
    SPARK_ENV_NUM_RAM_FOR_EXECUTOR = "spark_env_num_ram_for_executor"
    SPARK_ENV_NUM_EXECUTORS = "spark_env_num_executors"
    SPARK_ENV_NUM_MAX_DYNAMICAL_EXECUTORS = "spark_env_num_max_dynamical_executors"
    SPARK_ENV_MASTER_URL = "spark_env_master_url"
    SPARK_ENV_APP_NAME = "spark_env_app_name"
    PROFILING_USE_PROFILE_TABLE = "profiling_use_profile_table"
    PROFILING_COLLECT_NEW_PROFILES = "profiling_collect_new_profiles"
    PROFILING_REFERENCE_PROFILE_TABLES = "profiling_reference_profile_tables"
    PROFILING_TABLE_PREFIX = "profiling_table_prefix"
    PROFILING_OUTPUT_PROFILE_DB = "profiling_output_profile_db"
    PROFILING_OUTPUT_PROFILE_TABLE_SUFFIX = "profiling_output_profile_table_suffix"
    MODEL_OUTPUT_PATH = "model_output_path"


class CodeGenFactory(EngineFactory):
    """Tumblebug code generator"""

    def get_engine(self):
        """
        Gets the default engine object that looks for templates inside the current package.
        """
        cfg: Config = current_app.config["app_config"]
        if cfg is None:
            raise ValueError("Try to initialize the engine, but current app does not have Config object.")
        return TbCodeEngine(
            CodeTemplateLookUp.by_file_location([cfg.static_template_folder, cfg.local_template_folder])
        )


class TbCodeEngine(BaseEngine):
    def build(self, *, template_file: str, template_data: TbCodeData) -> AnyStr:
        return super().build(template_file=template_file, template_data=template_data)


MAX_NUM_CACHED_CODE_SNIPPET = 200
INTERNAL_CODE_CACHE = "internal_code_cache"
# __internal_cache = []
""" Demo Only. internal in-memory cache for generated code body. """


def simple_gen_code_cache(uid:str, code: str):
    """Append new snippet into the cache. But if the cache is full, the first one will be removed.

    NOTE: If you're going to change this implementation. please refer to the create_app() routine.
    """
    
    if len(current_app.internal_code_cache) > MAX_NUM_CACHED_CODE_SNIPPET:
        current_app.internal_code_cache.pop(0)

    logger.info(f"OK. The system stores code in cache with uid={uid} len={len(code)}")
    current_app.internal_code_cache.append((uid, code))
    return (uid, code)

@bp.route("/code_snippet/<snippet_id>")
def get_snippet(snippet_id):
    """File the code body and send JSON to the browser"""
    if current_app.internal_code_cache :
        for uid, code_body in current_app.internal_code_cache :
            if uid == snippet_id:
                return code_body, 200

    logger.info(f"Code body not found with id={snippet_id}")
    return "File not found", 400


@bp.route("/code_snippet/download/<snippet_id>")
def download_snippet(snippet_id):
    """Find the code body in the cache and send a Python file to the browser"""
    if current_app.internal_code_cache  and len(current_app.internal_code_cache ) > 0:
        for uid, code_body in current_app.internal_code_cache :
            if uid == snippet_id:
                file_buffer = io.BytesIO(bytearray(code_body, encoding="utf-8"))
                return send_file(file_buffer, 
                        as_attachment=True,
                        mimetype="text/plain", 
                        download_name=f"tumblebug_code_{snippet_id}.py")


    logger.info(f"Code body not found with id={snippet_id}")
    return "File not found.", 400


@ensure_request_content
@bp.route("/code_snippet", methods=["POST"])
def generate():
    """Build a code snippet from user's parameters."""
    engine = CodeGenFactory().get_engine()
    file = default_template_name
    data: dict = request.get_json()
    # data = json.loads(fake_json)
    product = data.get("product")
    action = data.get("action")
    if not product or not action:
        logger.warn("Error. product or action not found. The request is not valid.")
        pass

    params: dict = data.get("params")

    convert_to_list_of_str_repr_in_dict(params, Keys.LABEL_TABLE_TARGET_ID_COLUMN_NAMES.value)
    convert_to_list_of_str_repr_in_dict(params, Keys.FEATURE_TABLE_USE_DATABASES.value)
    convert_to_list_of_str_repr_in_dict(params, Keys.FEATURE_TABLE_INCLUDE_TABLES.value)
    convert_to_list_of_str_repr_in_dict(params, Keys.FEATURE_TABLE_EXCLUDE_TABLES.value)
    # https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/187
    # KeyTable.ID and Time removed.
    # convert_to_list_of_str_repr_in_dict(params, Keys.KEY_TABLE_TARGET_ID_COLUMN_NAMES.value)
    convert_to_list_of_str_repr_in_dict(params, Keys.PROFILING_REFERENCE_PROFILE_TABLES.value)

    td = TbCodeData(params)

    try:
        code_snippet = engine.build(template_file=file, template_data=td)
        snippet_id = simple_gen_code_cache(td["file_hash"], code_snippet)

        return {
            "code": code_snippet,
            "snippet_id": td["file_hash"],
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}


@bp.route("/health", methods=["GET"])
def healthy_check():
    """just return a service time"""
    return {"status": "ok", "datetime": datetime.now().isoformat()}


ALLOWED_EXTENSIONS = {'txt', 'py'}

@ensure_request_content
@bp.route("/code_snippet/upload", methods=["POST"])
def upload_code_snippet():
    """User uploads a file and system returns the parameter name and value in it.
    If there are any errors, they will be recored and return.
    """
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

    # with open(file.stream, "r", encoding="utf-8"):
    #     print(file.stream)

    text = file.read()
    print(f"incoming \n{text}")

    pared_code_model = parse_generated_code(text)
    vm = build_parameter_value_map(pared_code_model)

    if len(vm.get("exceptions", [])) > 0 or vm is None:
        return {"result": "error", "params": vm.get("params"), "reason": "some fields could not be recognized.", "detail": vm.get("exceptions")}
    else:
        return {"result": "ok", "params": vm.get("params"), "detail": "", "reason": "" }
    


def allowed_file_name(name:str) -> bool:
    """simple validates the file name uploaded by user."""
    return "." in name and name.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def build_parameter_value_map(parsed_map:Dict) -> Dict:
    """Build a complete dictionary of view data for frontend.
    
        obj["params"] = {...view argument name -> value...}
        obj["exceptions"] = { ...exceptions when parsing respectively... }
    """

    if not parsed_map:
        return None

    vm = {}
    vm["params"] = map = {}
    vm["exceptions"] = []

    # ================ LABEL CONFIG ================

    try:
        g = lookup("full_table_name", parsed_map)
        map[Keys.LABEL_TABLE_FULL_TABLE_NAME.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_FULL_TABLE_NAME.value}")
    
    try:
        g = lookup("key_table_name", parsed_map)
        map[Keys.KEY_TABLE_FULL_TABLE_NAME.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.KEY_TABLE_FULL_TABLE_NAME.value}")

    try:
        g = lookup("target_id_column_names", parsed_map)
        map[Keys.LABEL_TABLE_TARGET_ID_COLUMN_NAMES.value] = next(g)
        # map[Keys.KEY_TABLE_TARGET_ID_COLUMN_NAMES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_TARGET_ID_COLUMN_NAMES.value}")
        # vm["exceptions"].append( f"{Keys.KEY_TABLE_TARGET_ID_COLUMN_NAMES.value}")

    try:
        g = lookup("time_column_name", parsed_map)
        map[Keys.LABEL_TABLE_TIME_COLUMN_NAME.value] = next(g)
        # map[Keys.KEY_TABLE_TIME_COLUMN_NAME.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_TIME_COLUMN_NAME.value} ")
        # vm["exceptions"].append( f"{Keys.KEY_TABLE_TIME_COLUMN_NAME.value} ")
    
    try:
        g = lookup("label_column_name", parsed_map)
        map[Keys.LABEL_TABLE_LABEL_COLUMN_NAME.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_LABEL_COLUMN_NAME.value} ")
    
    try:
        g = lookup("sampling_rate", parsed_map)
        map[Keys.LABEL_TABLE_SAMPLING_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_SAMPLING_RATE.value} ")
    
    try:
        g = lookup("positive_sampling_rate", parsed_map)
        map[Keys.LABEL_TABLE_POSITIVE_SAMPLING_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.LABEL_TABLE_POSITIVE_SAMPLING_RATE.value} ")
    
    
    # ================ FEATURE CONFIG ================

    try:
        g = lookup("use_databases", parsed_map)
        map[Keys.FEATURE_TABLE_USE_DATABASES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_USE_DATABASES.value} ")
    
    try:
        g = lookup("included_tables", parsed_map)
        map[Keys.FEATURE_TABLE_INCLUDE_TABLES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_INCLUDE_TABLES.value} ")
    
    try:
        g = lookup("excluded_tables", parsed_map)
        map[Keys.FEATURE_TABLE_EXCLUDE_TABLES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_EXCLUDE_TABLES.value} ")
    
    # FIXME: where is this?
    try:
        g = lookup("max_num_df_per_selection", parsed_map)
        map[Keys.FEATURE_TABLE_MAX_NUM_DATAFRAMES_PER_SELECTION.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_MAX_NUM_DATAFRAMES_PER_SELECTION.value} ")
    
    try:
        g = lookup("upperbound_of_null_percentage_on_date_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_DATE_TYPE_NULL_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_DATE_TYPE_NULL_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_null_percentage_on_time_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_TIME_TYPE_NULL_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_TIME_TYPE_NULL_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_null_percentage_on_numerical_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_NUMERICAL_TYPE_NULL_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_TIME_TYPE_NULL_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_null_percentage_on_boolean_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_BOOLEAN_TYPE_NULL_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_BOOLEAN_TYPE_NULL_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_null_percentage_on_categorical_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_NULL_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_NULL_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_distinct_percentage_on_categorical_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_RATE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_RATE.value} ")
    
    try:
        g = lookup("upperbound_of_distinct_count_on_categorical_type", parsed_map)
        map[Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_COUNT.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.FEATURE_TABLE_COLUMN_FILTER_CATEGORICAL_TYPE_DISTINCT_COUNT.value} ")
    
    # ================ ALGORITHM CONFIG ================
    try:
        g = lookup("min_label_su", parsed_map)
        map[Keys.ALGORITHM_MIN_SU.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.ALGORITHM_MIN_SU.value} ")
    

    # ================ KEY TABLE CONFIG ================

    # --> see LABEL CONFIG. They are using the same argument names.

    # ================ PROFILING CONFIG ================

    try:
        g = lookup("use_profile_table", parsed_map)
        map[Keys.PROFILING_USE_PROFILE_TABLE.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_USE_PROFILE_TABLE.value} ")
    
    try:
        g = lookup("reference_profiling_tables", parsed_map)
        map[Keys.PROFILING_REFERENCE_PROFILE_TABLES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_REFERENCE_PROFILE_TABLES.value} ")
    
    try:
        g = lookup("profiling_table_prefix", parsed_map)
        map[Keys.PROFILING_TABLE_PREFIX.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_TABLE_PREFIX.value} ")
    
    try:
        g = lookup("collect_new_profiling_info", parsed_map)
        map[Keys.PROFILING_COLLECT_NEW_PROFILES.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_COLLECT_NEW_PROFILES.value} ")
    
    try:
        g = lookup("output_profiling_db", parsed_map)
        map[Keys.PROFILING_OUTPUT_PROFILE_DB.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_OUTPUT_PROFILE_DB.value} ")
    
    try:
        g = lookup("output_profiling_table_suffix", parsed_map)
        map[Keys.PROFILING_OUTPUT_PROFILE_TABLE_SUFFIX.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.PROFILING_OUTPUT_PROFILE_TABLE_SUFFIX.value} ")
    

    # ================ SPARK CONFIG ================


    try:
        g = lookup("spark.driver.cores", parsed_map)
        map[Keys.SPARK_ENV_NUM_CPU_CORE_FOR_DRIVER.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_NUM_CPU_CORE_FOR_DRIVER.value} ")
    
    try:
        g = lookup("spark.driver.memory", parsed_map)
        map[Keys.SPARK_ENV_NUM_RAM_FOR_DRIVER.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_NUM_RAM_FOR_DRIVER.value} ")
    
    try:
        g = lookup("spark.executor.instances", parsed_map)
        map[Keys.SPARK_ENV_NUM_EXECUTORS.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_NUM_EXECUTORS.value} ")
    
    try:
        g = lookup("spark.executor.memory", parsed_map)
        map[Keys.SPARK_ENV_NUM_RAM_FOR_EXECUTOR.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_NUM_RAM_FOR_EXECUTOR.value} ")
    
    try:
        g = lookup("spark.executor.cores", parsed_map)
        map[Keys.SPARK_ENV_NUM_CPU_CORE_FOR_EXECUTOR.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_NUM_CPU_CORE_FOR_EXECUTOR.value} ")
    
    try:
        g = lookup("spark.dynamicAllocation.enabled", parsed_map)
        map[Keys.SPARK_ENV_RESOURCE_DYNAMICAL_ALLOCATION.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_RESOURCE_DYNAMICAL_ALLOCATION.value} ")
    
    try:
        g = lookup("spark.master", parsed_map)
        map[Keys.SPARK_ENV_MASTER_URL.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_MASTER_URL.value} ")
    
    try:
        g = lookup("spark.app.name", parsed_map)
        map[Keys.SPARK_ENV_APP_NAME.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.SPARK_ENV_APP_NAME.value} ")
    
    # ================ Model Output Path ================
    try:
        g = lookup("output_path", parsed_map)
        map[Keys.MODEL_OUTPUT_PATH.value] = next(g)
    except StopIteration:
        vm["exceptions"].append( f"{Keys.output_path.value} ")

    return vm



TOKEN = 'ce4146ee20b24c81e82e203aca88105b4a19ce73'
# git_url = "http://"+os.environ["ACCESSTOKEN"]+"@gitea-http-default.apps-crc.testing/data-studio-org/alice.git"
git_url = "http://"+TOKEN+"@gitea-http-default.apps-crc.testing/data-studio-org/alice.git"
# dest_dir = "/home/jovyan/alice"
dest_dir = './target'

product_dir = f"{dest_dir}/tumblebug"

@bp.route("/code_snippet/save/<snippet_id>", methods=["POST"])
def save_snippet(snippet_id):
    if current_app.internal_code_cache is None:
        return {"result": "error", "reason": "no internal code store"}

    for uid, code_body in current_app.internal_code_cache :
        if uid == snippet_id:
            if not os.path.exists(product_dir):
                Path(dest_dir).mkdir(parents=True, exist_ok=True)
                clone_with_http(git_url, product_dir, 'alice', 'alice@example.com')
            else:
                set_existed_repo(git_url, product_dir, 'alice', 'alice@example.com')
            
            with open(f'{product_dir}/{snippet_id}.py', 'w',  encoding='utf-8') as f:
                f.write(code_body)
            
            push_all_changes(git_url, f"adds a tumblebug code snippet")
            return {"result" : "ok", "snippet_id": snippet_id, "sha1": "None"}

@bp.route("/code_snippet/saved_list", methods=["GET"])
def get_saved_snippets():
    return { "result": "ok", "resultSet": []}, 200
