from collections import UserDict
from typing import AnyStr, Dict, List, Type, TypeVar, Union
from jinja2 import Environment, FileSystemLoader
from abc import ABC, abstractmethod


class EngineFactory(ABC):
    """factory for creating code-generator engine."""

    @abstractmethod
    def get_engine(self) -> "BaseEngine":
        raise NotImplementedError


class DefaultEngineFactory(EngineFactory):
    def get_engine(self) -> "BaseEngine":
        return BaseEngine()

T = TypeVar("T", UserDict, dict)

class BaseEngine:
    """
    The base process engine to load templates from File System and render the code.
    """

    def __init__(self) -> None:
        self.env = Environment()
        self.env.loader = FileSystemLoader(".")

    def set_template_dir(self, dir: str):
        """explict set template's dir. default is '.' """
        self.env.loader = FileSystemLoader(dir)

    def build(self, *, template_file, template_data: T) -> AnyStr:
        """Generate the code by template file and variables"""
        return self.__print_text(template_file=template_file, template_data=template_data)

    def __print_text(self, *, template_file, template_data: T) -> AnyStr:
        return self.env.get_template(template_file).render(**template_data)

