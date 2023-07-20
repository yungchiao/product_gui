import logging
import os
import io
from collections import UserDict
from datetime import datetime
from enum import Enum
import secrets
from typing import AnyStr, Dict
from pathlib import Path

from api.config import Config
from api.model import ensure_request_content
from code_generator.engines import (BaseEngine, CodeTemplateLookUp,
                                    EngineFactory)
from flask import g, Blueprint, Request, current_app, session, request, send_file
from werkzeug.utils import secure_filename

bp = Blueprint("aml_code_gen", __name__)
logger = logging.getLogger(__name__)
default_template_name = "aml_1.2.jinja"


@bp.route("/code_snippet/<snippet_id>")
def get_snippet(snippet_id):
    """File the code body and send JSON to the browser"""
    if current_app.internal_code_cache:
        for uid, code_body in current_app.internal_code_cache:
            if uid == snippet_id:
                return code_body, 200

    logger.info(f"Code body not found with id={snippet_id}")
    return "File not found", 400


@bp.route("/code_snippet/download/<snippet_id>")
def download_snippet(snippet_id):
    pass


@ensure_request_content
@bp.route("/code_snippet", methods=["POST"])
def generate():
    engine = CodeGenFactory().get_engine()
    file = default_template_name

    try:
        code_snippet = engine.build(template_file=file, template_data={})
        # snippet_id = simple_gen_code_cache(td["file_hash"], code_snippet)

        return {
            "code": code_snippet,
            "snippet_id": None,
            "result": "ok",
        }
    except Exception as e:
        logger.error(e, exc_info=True)
        return {"result": "error", "reason": "can not generate code snippet."}


@ensure_request_content
@bp.route("/code_snippet/upload", methods=["POST"])
def upload_code_snippet():
    return 500, "Not implemented yet."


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
        return BaseEngine(
            CodeTemplateLookUp.by_file_location(
                [cfg.static_template_folder, cfg.local_template_folder]))
