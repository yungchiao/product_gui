from collections import UserDict
import logging
from sys import prefix
from typing import AnyStr

from flask import Blueprint
from code_generator.engines import BaseEngine
from code_generator.engines import EngineFactory


bp = Blueprint("tb_code_gen",__name__)
logger = logging.getLogger(__name__)

class TbCodeData(UserDict):
    """
    Keys:
        USE_DATABASES: ["test_db1"]
        TIME_COLUMN_NAME_VALUE_PAIRS: [{"yyyymm": "202201"}, {"yyyymm": "202202"}]
    """

    USE_DATABASES:str = 'use_databases'
    TIME_COLUMN_NAME_VALUE_PAIRS:str = 'time_column_name_value_pairs'
    PROFILING_TABLE_PREFIX:str = 'profiling_table_prefix'
    OUTPUT_PROFILING_DB:str = 'output_profiling_db'
    OUTPUT_PROFILING_TABLE_SUFFIX:str = 'output_profiling_table_suffix'
    # TODO ... more to come


    

class CodeGenFactory(EngineFactory):
    """Tumblebug code generator
    """
    def get_engine(self):
        return TbCodeEngine()


class TbCodeEngine(BaseEngine):
    def build(self, *, template_file:str, template_data:TbCodeData) -> AnyStr:
        return super().build(template_file = template_file, template_data = template_data)

# TODO: move to env vars
DEFAULT_TEMPLATES_DIR= './tumblebug_api/templates/'

@bp.route("/generate", methods=['GET', 'POST']) # TODO: should only accept POST
def generate():
    engine = CodeGenFactory().get_engine()
    file = "tb_complete.jinja"
    engine.set_template_dir(DEFAULT_TEMPLATES_DIR)
    # TODO: use request body params
    data = TbCodeData()
    data[TbCodeData.USE_DATABASES] = """['test_db1']"""
    data[TbCodeData.TIME_COLUMN_NAME_VALUE_PAIRS] = """[{"yyyymm": "202201"}, {"yyyymm": "202202"}]"""
    result = engine.build(template_file=file, template_data=data)
    return {
        'code': result
    }


