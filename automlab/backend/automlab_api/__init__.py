import os
from flask import Blueprint, Flask
from api.config import Config
from api.base_app import create_app as create_base_app
from .code_gen import bp as code_gen_bp
import logging


def create_app(config: Config):
    """creates Flask app for AutoMLab services."""
    if config is None:
        raise Exception("Config object is not set.")

    # rshiue: 從跟 DS 大整合開始，我把 parent blueprints 都移到 create_app() 的方法之中
    # 因此, 各自 product api 需要加上 /v1/automlab 的 prefix
    logging.info(f"API_VERSION={config.api_version}")
    aml_bp = Blueprint("automlab", __name__, url_prefix=f"/{config.api_version}/automlab")

    # inherit the base_app's blueprint and register product-specific blueprints.
    # 不要: v1_main_bp.register_blueprint(aml_bp)
    aml_bp.register_blueprint(code_gen_bp)
    # config.app_prefix = "/tb"
    # 整合 kubeflow -- 根據 APP_PREFIX 改變實體 api 的 prefix
    # if config.app_prefix != '/':
    #     v1_main_bp.url_prefix = config.app_prefix + v1_main_bp.url_prefix
    app: Flask = create_base_app(name=__name__, config=config)
    app.register_blueprint(aml_bp)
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
