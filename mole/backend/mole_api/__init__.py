from api.base_app import create_app
from api.config import Config
from flask import Blueprint, Flask
from .code_gen import bp as bp_code_gen
import logging

logger = logging.getLogger(__name__)


def create_mole_app(config: Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")

    mole_bp = Blueprint("mole",
                        __name__,
                        url_prefix=f"/{config.api_version}/mole")
    # inherit the base_app's blueprint and register product-specific blueprints.
    mole_bp.register_blueprint(bp_code_gen)
    app: Flask = create_app(name=__name__, config=config)
    app.register_blueprint(mole_bp)

    app.internal_code_cache = []

    return app
