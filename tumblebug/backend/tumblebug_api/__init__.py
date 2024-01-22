
from api.base_app import create_app
from api.config import Config
from flask import Blueprint, Flask
from api.kubeflow.crud_backend import authn

from api.settings import is_ds_deployment
from .code_gen import CodeGenFactory, bp as code_gen_bp
import os

import logging


probe_bp = Blueprint("app_probe", __name__)

@probe_bp.route("/healthz")
@authn.no_authentication
def healthz():
    """To AutoMLab, there is nothing specific to check. So we just return 200."""
    return "OK", 200

@probe_bp.route("/ready")
@authn.no_authentication
def ready():
    """We check the code-gen engine is ready or not."""
    if CodeGenFactory().get_engine() is None:
        return "CodeGenEngine is not ready", 500
    
    return "OK", 200

def create_tb_app(config: Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")
    
    logging.info(f"API_VERSION={config.api_version}")
    tb_bp = Blueprint("tumblebug", __name__, url_prefix=f"/{config.api_version}/tumblebug")
    tb_bp.register_blueprint(code_gen_bp)
    app: Flask = create_app(name=__name__, config=config, k8s_app=is_ds_deployment())
    app.register_blueprint(tb_bp)
    app.register_blueprint(probe_bp)
    
    """
    NOTE: For now, we're NOT integrating any user-identity system, so the user is always anonymous by default.
    Thus the user session is not constant, but we still have to retain the code cache somewhere. 
    I personally let the worker count to ONLY 1, and store the code cahe in current_app. This ensure 
    the code-gen routines can read/write proper code snippets.
    """
    app.internal_code_cache = []


    return app

