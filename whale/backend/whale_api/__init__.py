import logging
from pathlib import Path
import json

from flask import Blueprint, Flask, request, current_app, send_file
from api.base_app import create_app
from api.clients import DocFileNameBuilder

from api.config import Config
from api.kubeflow.crud_backend import authn
from api.settings import is_ds_deployment
from .code_gen import whale_bp

LOG_FORMAT = "%(asctime)s | %(name)s | %(levelname)s | %(message)s"
logging.basicConfig(format=LOG_FORMAT, level=logging.DEBUG)
logger = logging.getLogger(__name__)

DEFAULT_JINJA_TEMPLATE = "whale_1.0.jinja"
# per whale_1.0.jinja
CUSTOM_CODE_BLOCK_START = "# === your dataframe logic === 編寫串流商業邏輯"
CUSTOM_CODE_BLOCK_END = "# === your dataframe logic end ==="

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
    import tempfile
    dir = tempfile.TemporaryDirectory() 
    if dir is None:
        return "can not create temp dir", 500
    
    return "OK", 200



def create_whale_app(config: Config):
    """creates Flask app for Whale services."""
    if config is None:
        raise Exception("Config object is not set.")

    bp = Blueprint("whale",
                   __name__,
                   url_prefix=f"/{config.api_version}/whale")
    bp.register_blueprint(whale_bp)
    app: Flask = create_app(name=__name__,
                            config=config,
                            k8s_app=is_ds_deployment())
    app.register_blueprint(bp)
    app.register_blueprint(probe_bp)

    return app
