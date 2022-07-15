
import logging
from typing import Type
from flask_cors import CORS

from flask_login import LoginManager

from .authentication import always_anonymous_user

from .user import AnonymousUser as CommonAnonymousUser

from .settings import APP_SECRET_KEY
from .config import Config, Env
from flask import Flask, current_app

"""Base Flask application for common service operations.

    - login
    - authentication
    - authorization
    - application configs

"""

logger = logging.getLogger(__name__)

def create_app(*, name:str, config:Config) -> Flask:
    """Creates the basic Flask application.
    This will initialize API. Try API.get() to refer the instance.

    """

    if config is None:
        raise Exception("When create_app, the Config object is None.")

    from .authentication import bp as bp_authn
    from . import API
    
    API.init(config)

    _app = Flask(__name__)
    _app.secret_key = APP_SECRET_KEY
    if APP_SECRET_KEY is None:
        logger.error("Secret key is not set. set a environment variable(APP_SECRET_KEY) with a solid value.")

    with _app.app_context():
        login_manager = LoginManager() # TODO: extract the creation of login-manager to Authentication classes.
        login_manager.anonymous_user = CommonAnonymousUser
        login_manager.user_loader(always_anonymous_user)
        login_manager.init_app(_app)
        current_app.config['app_config'] = config
        _app.debug = config.env == Env.Dev
        _app.register_blueprint(bp_authn, url_prefix='/user')
        if config.enable_cors:
            CORS(_app)
    

    return _app



