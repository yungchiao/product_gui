from collections import UserDict
import logging
from pathlib import Path
from typing import AnyStr, Dict, List, Type, TypeVar, Union
from jinja2 import Environment, FileSystemLoader, PackageLoader, Template
from abc import ABC, abstractmethod

logger = logging.getLogger(__name__)


class CodeTemplateLookUp:
    def __init__(
        self,
        *,
        package_name: str = None,
        package_path: str = None,
        path_to_template_directories: Union[List[str], List[Path]] = None,
    ) -> None:
        self.package_name = package_name
        self.package_path = package_path
        self.path_to_template_directories = path_to_template_directories

        if self.package_name and self.package_name:
            self.env = Environment(
                loader=PackageLoader(self.package_name, self.package_path)
            )
            return

        if self.path_to_template_directories:
            self.env = Environment(
                loader=FileSystemLoader(self.path_to_template_directories)
            )
            return

    def _get_template(self, path_or_name: Union[str, Path]) -> Template:
        """Gets the concrete template obejct to render with.
        Here, we hide the actual implemtation of the template
        """
        logger.info(f"try to get the template file for {path_or_name}")
        tmp = self.env.get_template(path_or_name)
        logger.info(f"OK, located a template {tmp} for {path_or_name}")
        return tmp

    def by_package(package_name: str, package_path: str) -> "CodeTemplateLookUp":
        """
        instruct the engine to find the concrete template file(e.g. foobar.jinja) inside `package_name` 's `package_path` (e.g. `templates` folder)
        """
        return CodeTemplateLookUp(package_path=package_path, package_name=package_name)

    def by_file_location(
        directoriess: Union[List[str], List[Path]]
    ) -> "CodeTemplateLookUp":
        return CodeTemplateLookUp(path_to_template_directories=directoriess)


class EngineFactory(ABC):
    """factory for creating code-generator engine.
    This factory should hide any Jinja or other template-framework from other projects.

    """

    @abstractmethod
    def get_engine(self) -> "BaseEngine":
        raise NotImplementedError


class DefaultEngineFactory(EngineFactory):
    def get_engine(self, lookup: CodeTemplateLookUp) -> "BaseEngine":
        return BaseEngine(lookup)


T = TypeVar("T", UserDict, dict)


class BaseEngine:
    """
    The base process engine to load templates from File System and render the code.
    """

    def __init__(self, template_lookup: CodeTemplateLookUp) -> None:
        if template_lookup is None:
            raise ValueError(
                "template_lookup can not be null, try calling CodeTemplateLookup.by_**"
            )
        self._code_template_lookup = template_lookup

    def set_lookup(self, lookup: CodeTemplateLookUp):
        self._code_template_lookup = lookup

    def build(self, *, template_file, template_data: T) -> AnyStr:
        """Generate the code by template file and variables"""
        return self._code_template_lookup._get_template(template_file).render(
            **template_data
        )
