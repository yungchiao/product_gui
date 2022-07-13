

from sys import prefix
from flask import Flask
from api.base_app import create_app
from api.config import Config
from .code_gen import bp as bp_code_gen


def create_tb_app(config:Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")

    app:Flask = create_app(name=__name__, config=config)
    
    with app.app_context():
        app.register_blueprint(bp_code_gen, url_prefix='/code')

    return app


