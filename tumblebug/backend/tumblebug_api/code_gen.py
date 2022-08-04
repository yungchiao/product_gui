from collections import UserDict
import logging
from datetime import datetime
import os
from typing import AnyStr

from flask import Blueprint, current_app
from api.config import Config
from code_generator.engines import BaseEngine, CodeTemplateLookUp
from code_generator.engines import EngineFactory


bp = Blueprint("tb_code_gen", __name__)
logger = logging.getLogger(__name__)


class TbCodeData(UserDict):
    """
    Keys:
        USE_DATABASES: ["test_db1"]
        TIME_COLUMN_NAME_VALUE_PAIRS: [{"yyyymm": "202201"}, {"yyyymm": "202202"}]
    """

    USE_DATABASES: str = "use_databases"
    TIME_COLUMN_NAME_VALUE_PAIRS: str = "time_column_name_value_pairs"
    PROFILING_TABLE_PREFIX: str = "profiling_table_prefix"
    OUTPUT_PROFILING_DB: str = "output_profiling_db"
    OUTPUT_PROFILING_TABLE_SUFFIX: str = "output_profiling_table_suffix"
    # TODO ... more to come


class CodeGenFactory(EngineFactory):
    """Tumblebug code generator"""

    def get_engine(self):
        """
        Gets the default engine object that looks for templates inside the current package.
        """
        cfg: Config = current_app.config["app_config"]
        if cfg is None:
            raise ValueError(
                "Try to initialize the engine, but current app does not have Config object."
            )
        return TbCodeEngine(
            CodeTemplateLookUp.by_file_location(
                [cfg.static_template_folder, cfg.local_template_folder]
            )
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


@bp.route("/code_snippet", methods=["POST"])
def generate():
    engine = CodeGenFactory().get_engine()
    file = "tb_complete.jinja"

    # TODO: use request body params

    try:
        data = TbCodeData()
        data[TbCodeData.USE_DATABASES] = """['test_db1']"""
        data[
            TbCodeData.TIME_COLUMN_NAME_VALUE_PAIRS
        ] = """[{"yyyymm": "202201"}, {"yyyymm": "202202"}]"""
        code_body = engine.build(template_file=file, template_data=data)
        snippet_id = simple_gen_code_cache(code_body)
        return {
            "code": code_body,
            "snippet_id": snippet_id,
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}


@bp.route("/health", methods=["GET"])
def healthy_check():
    return {"status": "ok", "datetime": datetime.now().isoformat()}
