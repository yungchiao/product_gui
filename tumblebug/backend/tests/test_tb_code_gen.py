from typing import AnyStr

import pytest
from api.config import Config
from tumblebug_api import create_tb_app
from tumblebug_api.code_gen import CodeGenFactory, TbCodeData
import logging

DEFAULT_TEMPLATES_DIR = "./tests/"

# TODO: add engine tests


# class TestTbCodeGenEngine:
#     def setup_method(self, method):
#         with _app.app_context:
#             self.engine = CodeGenFactory().get_engine()

#     def teardown_method(self, method):
#         pass

#     def test_tb_code_gen_should_render_all_vars(self):
#         file = "tb_complete.jinja"
#         data = TbCodeData()
#         data[TbCodeData.USE_DATABASES] = """['test_db1']"""
#         data[TbCodeData.TIME_COLUMN_NAME_VALUE_PAIRS] = """[{"yyyymm": "202201"}, {"yyyymm": "202202"}]"""
#         code: AnyStr = self.engine.build(template_file=file, template_data=data)
#         assert data.get(TbCodeData.USE_DATABASES) is not None
#         assert code.find(data.get(TbCodeData.USE_DATABASES)) > -1
#         assert code.find(data.get(TbCodeData.TIME_COLUMN_NAME_VALUE_PAIRS)) > -1

