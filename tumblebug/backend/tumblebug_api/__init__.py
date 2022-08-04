

from sys import prefix
from flask import Blueprint, Flask
from api.base_app import create_app
from api.config import Config
from code_generator.engines import DefaultEngineFactory
from .code_gen import CodeGenFactory, bp as bp_code_gen


"""
Creates product specified API endpoints
"""
from api.base_app import v1_main_bp

def create_tb_app(config:Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")

    tb_bp = Blueprint('tumblebug', __name__, url_prefix='/tumblebug')

    # inherit the base_app's blueprint and register product-specific blueprints.
    v1_main_bp.register_blueprint(tb_bp)
    tb_bp.register_blueprint(bp_code_gen)
    app:Flask = create_app(name=__name__, config=config)
    
    return app


