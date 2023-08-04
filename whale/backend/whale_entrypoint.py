import logging
import os

from api.config import Config
from whale_api import create_whale_app

logger = logging.getLogger(__name__)
config = Config.from_env()

# setup the path for static files and code-templates(jinja).
# both on the local development and Docker(production)
# because in production-build, we all COPY entrypoint.py to another location. So we have to specify the
# corrent location for the related files. Please refer to the Dockfile for more details.
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir
config.static_template_folder = os.path.join(static_dir, "config_templates")

logging.info(f"APP_PREFIX={config.app_prefix}")
logging.info(f"STATIC_FOLDER={config.static_folder}")

app = create_whale_app(config=config)
# 沿用 kubeflow 的 config 實作，把 app_prefix...等環境變數傳入
app.config["PREFIX"] = config.app_prefix
app.config["STATIC_DIR"] = static_dir

if __name__ == "__main__":
    app.run()
