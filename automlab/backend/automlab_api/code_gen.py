import datetime
import io
import logging
import os
from collections import UserDict
from pathlib import Path
from typing import AnyStr, Dict

from api.clients import DocFileNameBuilder
from api.config import Config
from api.model import ensure_request_content
from code_generator.engines import (BaseEngine, CodeTemplateLookUp,
                                    EngineFactory)
from flask import (Blueprint, Request, current_app, g, request, send_file,
                   session)
from werkzeug.utils import secure_filename

bp = Blueprint("aml_code_gen", __name__)
logger = logging.getLogger(__name__)
default_template_name = "aml_1.2.jinja"


class AmlCodeData(UserDict):
    """domain data for AutoMLab code generation

    Properties
    ----------

        - project_name: string
        - dataset_training: string
        - dataset_test: string
        - split_training_data_as_test: bool
        - label_column: string
        - feature_columns: string[], e.g. ["col1", "col2"]
        - excluded_feature_columns: string[], e.g. ["col1", "col2"]
        - models_to_run: string[], e.g. ["logistic_regression", "random_forest", "lightgbm", "gradient_boosted_tree]
        - mmlspark_version_string: string
        - mmlspark_repos : string[]
        - num_generations: int
        - max_generations: int
        - training_timeout: string (e.g. 10s, 10m, 10h)
        - expect_performance
            - auc:float (0.0 - 1.0)
            - acc:float (0.0 - 1.0)
            - f1:float (0.0 - 1.0)
            - precision:float (0.0 - 1.0)
            - recall:float (0.0 - 1.0)
        - max_categories_threshold
        - is_smote_enabled: bool
        - auto_visualization: bool
        - note: string
    
    """

    # parse data in constructor
    def __init__(self, data: Dict):
        super().__init__(data)
        # set a iso8601 timestamp if not provided
        if not self.data.get("generated_timestamp"):
            self.data["generated_timestamp"] = datetime.datetime.now().isoformat()

    def is_valid(self) -> bool:
        """Checks if the data is valid.
        
        Required Properties
        -------------------

        - project_name: string
        - training_data: string
        - label_column: string
        - timeout: string (e.g. 10s, 10m, 10h)
        - models_to_run: string[]. The accpeted values are "logistic_regression", "random_forest", "lightgbm", "gradient_boosted_tree"
        - num_generations: positive integer

        
        """
        if self.data is None:
            return False

        if not self.data.get("project_name"):
            return False

        if not self.data.get("training_data"):
            return False

        if not self.data.get("label_column"):
            return False

        if not self.data.get("timeout"):
            return False

        if not self.data.get("models_to_run"):
            return False

        # check invalid value for algorithms
        for algo in self.data.get("models_to_run"):
            if algo not in [
                    "logistic_regression", "random_forest", "lightgbm",
                    "gradient_boosted_tree"
            ]:
                return False

        if not self.data.get("num_generations"):
            return False

        # check num_generations is positive integer and less than 100
        try:
            num_generations = int(self.data.get("num_generations"))
            if num_generations <= 0:
                return False
            if num_generations > 100:
                return False
        except ValueError:
            return False

        return True


class Factory(EngineFactory):
    """AutoMLab code generator engine factory"""

    def get_engine(self):
        """
        Gets the default engine object that looks for templates inside the current package.
        """
        cfg: Config = current_app.config["app_config"]
        if cfg is None:
            raise ValueError(
                "Try to initialize the engine, but current app does not have Config object."
            )

        class AmlCodeEngine(BaseEngine):

            def build(self, *, template_file: str,
                      template_data: AmlCodeData) -> AnyStr:
                return super().build(template_file=template_file,
                                     template_data=template_data)

        return AmlCodeEngine(
            CodeTemplateLookUp.by_file_location(
                [cfg.static_template_folder, cfg.local_template_folder]))


def get_code_gen_engine():
    """Gets the instance of code generation engine"""
    return Factory().get_engine()


MAX_NUM_CACHED_CODE_SNIPPET = 200

def simple_gen_code_cache(uid: str, code: str):
    """Append new snippet into the cache. But if the cache is full, the first one will be removed.

    NOTE: If you're going to change this implementation. please refer to the create_app() routine.
    """

    if len(current_app.internal_code_cache) > MAX_NUM_CACHED_CODE_SNIPPET:
        current_app.internal_code_cache.pop(0)

    logger.info(
        f"OK. The system stores code in cache with uid={uid} len={len(code)}")
    current_app.internal_code_cache.append((uid, code))
    return (uid, code)


@bp.route("/code_snippet/<snippet_id>")
def get_snippet(snippet_id):
    """File the code body and send JSON to the browser"""
    id = secure_filename(snippet_id)
    logger.info(f"Get code snippet with id={id}")
    if current_app.internal_code_cache:
        for uid, code_body in current_app.internal_code_cache:
            if uid == id:
                logger.info(f"Found code snippet with id={id}")
                return code_body, 200

    logger.info(f"Code body not found with id={id}")
    return "File not found", 400


@bp.route("/code_snippet/download/<snippet_id>")
def download_snippet(snippet_id):
    """Find the code body in the cache and send a Python file to the browser"""
    id = secure_filename(snippet_id)
    logger.info(f"Download code snippet with id={id}")
    if current_app.internal_code_cache and len(
            current_app.internal_code_cache) > 0:
        for uid, code_body in current_app.internal_code_cache:
            if uid == id:
                logger.info(f"Found code snippet with id={id}")
                file_buffer = io.BytesIO(bytearray(code_body,
                                                   encoding="utf-8"))
                return send_file(file_buffer,
                                 as_attachment=True,
                                 mimetype="text/plain",
                                 download_name=f"{id}")

    logger.info(f"Code body not found with id={id}")
    return "File not found.", 400


@ensure_request_content
@bp.route("/code_snippet", methods=["POST"])
def generate():
    try:
        engine = get_code_gen_engine()
        body = request.get_json(True)
        if 'params' not in body:
            logger.info("No params found in the request body.")
            return {"result": "error", "reason": "no params found."}
        params = body.get('params')
        o = AmlCodeData(params)
        logger.info(f"creating code snippet with data={o.data}")
        code_snippet = engine.build(template_file=default_template_name,
                                    template_data=o)
        file_name_builder = DocFileNameBuilder()
        file_name = file_name_builder.build(product_name="AML",
                                            name=o.get("project_name", "untitled"),
                                            file_extension="py")
        logger.info(f"file name generated, file_name={file_name}")
        simple_gen_code_cache(file_name, code_snippet)
        return {
            "code": code_snippet,
            "snippet_id": file_name,
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}


@ensure_request_content
@bp.route("/code_snippet/upload", methods=["POST"])
def upload_code_snippet():
    return 500, "Not implemented yet."

