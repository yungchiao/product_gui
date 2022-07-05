import pytest
from collections import UserDict
from code_generator.engines import EngineFactory
from jinja2 import FileSystemLoader

from code_generator.engines import DefaultEngineFactory

DEFAULT_TEMPLATES_DIR = "./tests/templates"


class TestCodeGenEngine:
    def setup_method(self, method):
        self.factory = DefaultEngineFactory()
        self.engine = self.factory.get_engine()

    def teardown_method(self, method):
        pass

    def test_base_engine_should_write_text(self):
        engine = self.factory.get_engine()
        engine.set_template_dir(DEFAULT_TEMPLATES_DIR)
        file = "dummy.jinja"
        text = engine.build(template_file=file, template_data={})
        assert len(text) > 0

    def test_template_data_as_dict_should_present_in_result(self):

        model = {}
        val = "2450123"
        random = 4444
        model["foo"] = {"bar": val}
        model["random"] = random
        e = self.factory.get_engine()
        e.set_template_dir(DEFAULT_TEMPLATES_DIR)
        file = "dummy.jinja"
        text = e.build(template_file=file, template_data={"bar": val, "random": random})
        assert val in text
        assert str(random) in text

    def test_template_data_as_userDict_should_present_in_result(self):

        model = {}
        val = "98uI28xc"
        random = 4444
        model["foo"] = {"bar": val}
        model["random"] = random
        e = self.factory.get_engine()
        e.set_template_dir(DEFAULT_TEMPLATES_DIR)
        file = "dummy.jinja"
        userdata = UserDict()
        userdata.update({"bar": val, "random": random})
        text = e.build(template_file=file, template_data=userdata)
        assert val in text
        assert str(random) in text

    def test_tb_template_should_render_database_names(self):
        file = "tb.jinja"
        self.engine.set_template_dir(DEFAULT_TEMPLATES_DIR)
        data = { "db_names": "\"test_db\""}
        text = self.engine.build(template_file=file, template_data=data)
        assert "\"test_db\"" in text

    def test_tb_template_should_render_list_of_time_column_name_pairs(self):
        file = "tb.jinja"
        self.engine.set_template_dir(DEFAULT_TEMPLATES_DIR)
        value_pairs = """[{"yyyymm":"202201"},{"yyyymm":"202202"}]"""
        data = { "time_column_name_value_paris": value_pairs}
        text = self.engine.build(template_file=file, template_data=data)
        assert value_pairs in text


    def test_generated_code_should_be_runnable(self):
        pytest.skip("yet implemented")
