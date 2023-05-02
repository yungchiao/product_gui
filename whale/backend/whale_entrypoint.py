
import logging
import os

from api.base_app import create_app
from api.config import Config
from flask import Flask
from pathlib import Path
from whale_api import whale_bp

"""
Creates product specified API endpoints
"""
from api.base_app import v1_main_bp

logger = logging.getLogger(__name__)
config = Config.from_env()

def create_whale_app(config: Config):
    """creates Flask app for Tumblebug services."""
    if config is None:
        raise Exception("Config object is not set.")

    # beaver_bp = Blueprint("beaver", __name__, url_prefix="beaver")
    v1_main_bp.register_blueprint(whale_bp)
    app: Flask = create_app(name=__name__, config=config)

    return app


# setup the path for static files and code-templates(jinja).
# both on the local development and Docker(production)
# because in production-build, we all COPY entrypoint.py to another location. So we have to specify the
# corrent location for the related files. Please refer to the Dockfile for more details.
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir
config.static_template_folder = os.path.join(static_dir, "config_templates")

app = create_whale_app(config=config)

if __name__ == "__main__":
    app.run()

