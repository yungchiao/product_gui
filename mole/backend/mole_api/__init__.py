from api.base_app import create_app
from api.config import Config
from flask import Blueprint, Flask
from api.kubeflow.crud_backend import authn

from api.settings import is_ds_deployment
from .code_gen import bp as bp_code_gen
import logging

logger = logging.getLogger(__name__)

probe_bp = Blueprint("app_probe", __name__)

@probe_bp.route("/healthz")
@probe_bp.route("/ready")
@authn.no_authentication
def healthz():
    """To Mole, there is nothing specific to check. So we just return 200."""
    return "OK", 200

def create_mole_app(config: Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")

    mole_bp = Blueprint("mole",
                        __name__,
                        url_prefix=f"/{config.api_version}/mole")
    # inherit the base_app's blueprint and register product-specific blueprints.
    mole_bp.register_blueprint(bp_code_gen)
    app: Flask = create_app(name=__name__, config=config, k8s_app=is_ds_deployment())
    app.register_blueprint(mole_bp)
    app.register_blueprint(probe_bp)

    app.internal_code_cache = []

    return app
