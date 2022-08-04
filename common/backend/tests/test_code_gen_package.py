import pytest
from code_generator.engines import CodeTemplateLookUp

from code_generator.engines import DefaultEngineFactory


class TestCodeGenEngineByPackage:
    def setup_method(self, method):
        factory = DefaultEngineFactory()
        self.engine = factory.get_engine(
            CodeTemplateLookUp.by_package(
                package_name="code_generator.engines", package_path="templates"
            )
        )

    def tear_down(self, method):
        pass

    def test_load_template_from_package_should_be_successful(self):
        random_text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam ut aliquam risus. Aliquam ultricies iaculis quam, vitae gravida dui molestie."
        text: str = self.engine.build(
            template_file="dummy.jinja", template_data={"foo": "username", "bar": random_text}
        )
        assert text is not None
        assert text.find(random_text) > -1
