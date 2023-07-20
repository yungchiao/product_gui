from flask import Blueprint, Flask
from api.config import Config
from api.base_app import v1_main_bp, create_app as create_base_app
from .code_gen import bp as code_gen_bp


def create_app(config: Config):
    """creates Flask app for AutoMLab services."""
    if config is None:
        raise Exception("Config object is not set.")

    aml_bp = Blueprint("automlab", __name__, url_prefix="/automlab")

    # inherit the base_app's blueprint and register product-specific blueprints.
    v1_main_bp.register_blueprint(aml_bp)
    aml_bp.register_blueprint(code_gen_bp)
    # config.app_prefix = "/tb"
    # 整合 kubeflow -- 根據 APP_PREFIX 改變實體 api 的 prefix
    # if config.app_prefix != '/':
    #     v1_main_bp.url_prefix = config.app_prefix + v1_main_bp.url_prefix
    app: Flask = create_base_app(name=__name__, config=config)
    """
    NOTE: For now, we're NOT integrating any user-identity system, so the user is always anonymous by default.
    Thus the user session is not constant, but we still have to retain the code cache somewhere. 
    I personally let the worker count to ONLY 1, and store the code cahe in current_app. This ensure 
    the code-gen routines can read/write proper code snippets.
    """
    app.internal_code_cache = []

    return app
