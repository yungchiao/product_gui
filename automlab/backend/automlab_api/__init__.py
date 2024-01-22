import os
from flask import Blueprint, Flask, current_app
from api.config import Config
from api.base_app import create_app as create_base_app
from api.kubeflow.crud_backend import authn
from api.settings import is_ds_deployment
from .code_gen import bp as code_gen_bp, get_code_gen_engine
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
    if get_code_gen_engine() is None:
        return "CodeGenEngine is not ready", 500
    
    return "OK", 200

def create_app(config: Config):
    """creates Flask app for AutoMLab services."""
    if config is None:
        raise Exception("Config object is not set.")

    # rshiue: 從跟 DS 大整合開始，我把 parent blueprints 都移到 create_app() 的方法之中
    # 因此, 各自 product api 需要加上 /v1/automlab 的 prefix
    logging.info(f"API_VERSION={config.api_version}")
    aml_bp = Blueprint("automlab", __name__, url_prefix=f"/{config.api_version}/automlab")
    aml_bp.register_blueprint(code_gen_bp)
    is_ds = is_ds_deployment()
    app: Flask = create_base_app(name=__name__, config=config, k8s_app=is_ds)
    app.register_blueprint(aml_bp)
    app.register_blueprint(probe_bp)
    # add template folder for code-gen
    app.config['static_template_folder'] = os.path.join(os.path.abspath( os.path.dirname(__file__) ), '../code_templates')
    """
    NOTE: For now, we're NOT integrating any user-identity system, so the user is always anonymous by default.
    Thus the user session is not constant, but we still have to retain the code cache somewhere. 
    I personally let the worker count to ONLY 1, and store the code cahe in current_app. This ensure 
    the code-gen routines can read/write proper code snippets.
    """
    app.internal_code_cache = []

    return app
