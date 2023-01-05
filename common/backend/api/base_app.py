import logging
from typing import Type
from flask_cors import CORS

from flask_login import LoginManager

from .authentication import always_anonymous_user

from .user import AnonymousUser as CommonAnonymousUser
from .authentication import bp as bp_authn

from .settings import APP_SECRET_KEY
from .config import Config, Env
from flask import Blueprint, Flask, current_app
from .kubeflow.crud_backend import create_app as kf_create_app

"""Base Flask application for common service operations.

    - login
    - authentication
    - authorization
    - application configs

"""

logger = logging.getLogger(__name__)

v1_main_bp = Blueprint("v1", __name__, url_prefix="/v1")
user_bp = Blueprint("user", __name__, url_prefix="/user")
user_bp.register_blueprint(bp_authn)
v1_main_bp.register_blueprint(user_bp)


def create_app(*, name: str, config: Config) -> Flask:
    """Creates the basic Flask application.
    This will initialize API. Try API.get() to refer the instance.

    """

    if config is None:
        raise Exception("When create_app, the Config object is None.")

    # from . import API

    # API.init(config)

    config.LOG_LEVEL = logging.DEBUG

    # _app = Flask(__name__, static_folder=config.static_folder, static_url_path='')
    logger.info(f'serving static files at {config.static_folder}')
    _app = kf_create_app(__name__, config.static_folder, config)
    _app.secret_key = APP_SECRET_KEY
    if APP_SECRET_KEY is None:
        logger.warning(
            "Secret key is not set. set a environment variable(APP_SECRET_KEY) with a solid value."
        )

    with _app.app_context():
        # login_manager = (
        #     LoginManager()
        # )  # TODO: extract the creation of login-manager to Authentication classes.
        # login_manager.anonymous_user = CommonAnonymousUser
        # login_manager.user_loader(always_anonymous_user)
        # login_manager.init_app(_app)
        current_app.config["app_config"] = config
        _app.debug = config.env == Env.Dev
        _app.register_blueprint(v1_main_bp)
        # if config.enable_cors:
        CORS(_app)

    return _app
