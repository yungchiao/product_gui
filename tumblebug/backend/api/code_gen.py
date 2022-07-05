from collections import UserDict
from typing import AnyStr
from code_generator.engines import BaseEngine
from code_generator.engines import EngineFactory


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


