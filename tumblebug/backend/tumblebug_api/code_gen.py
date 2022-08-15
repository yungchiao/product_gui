import logging
from collections import UserDict
from datetime import datetime
from enum import Enum
from typing import AnyStr

from api.config import Config
from api.model import ensure_request_content
from code_generator.engines import (BaseEngine, CodeTemplateLookUp,
                                    EngineFactory)
from flask import Blueprint, Request, current_app, request

bp = Blueprint("tb_code_gen", __name__)
logger = logging.getLogger(__name__)

default_template_name = "tb_1.0.jinja"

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
    KEY_TABLE_FULL_TABLE_NAME = "key_table_full_table_name"
    KEY_TABLE_TARGET_ID_COLUMN_NAMES = "key_table_target_id_column_names"
    KEY_TABLE_TIME_COLUMN_NAME = "key_table_time_column_name"
    SPARK_ENV_RESOURCE_DYNAMICAL_ALLOCATION = "spark_env_resource_dynamical_allocation"
    SPARK_ENV_NUM_CPU_CORE_FOR_DRIVER = "spark_env_num_cpu_core_for_driver"
    SPARK_ENV_NUM_RAM_FOR_DRIVER = "spark_env_num_ram_for_driver"
    SPARK_ENV_NUM_CPU_CORE_FOR_EXECUTOR = "spark_env_num_cpu_core_for_executor"
    SPARK_ENV_NUM_RAM_FOR_EXECUTOR = "spark_env_num_ram_for_executor"
    SPARK_ENV_NUM_EXECUTORS = "spark_env_num_executors"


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


__internal_cache = {}
""" Demo Only. internal in-memory cache for generated code body. """


def simple_gen_code_cache(code: str) -> str:
    import secrets

    key = secrets.token_hex()[:6]
    __internal_cache[key] = code
    return key


@ensure_request_content
@bp.route("/code_snippet", methods=["POST"])
def generate():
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
    convert_to_list_of_str_repr_in_dict(params, Keys.KEY_TABLE_TARGET_ID_COLUMN_NAMES.value)

    td = TbCodeData(params)

    try:
        code_snippet = engine.build(template_file=file, template_data=td)
        snippet_id = simple_gen_code_cache(code_snippet)

        return {
            "code": code_snippet,
            "snippet_id": snippet_id,
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}


@bp.route("/health", methods=["GET"])
def healthy_check():
    return {"status": "ok", "datetime": datetime.now().isoformat()}
