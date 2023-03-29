from api.config import Config
from tumblebug_api import create_tb_app
import os
from flask import Blueprint, Response, current_app
import logging

LOG_FORMAT = "%(asctime)s | %(name)s | %(levelname)s | %(message)s"
logging.basicConfig(format=LOG_FORMAT, level=logging.INFO)

config = Config.from_env()
PREFIX = config.app_prefix

# setup the path for static files and code-templates(jinja).
# both on the local development and Docker(production)
# because in production-build, we all COPY entrypoint.py to another location. So we have to specify the
# corrent location for the related files. Please refer to the Dockfile for more details.
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir
config.static_template_folder = os.path.join(static_dir, "code_templates")
config.local_template_folder = os.path.join(
    os.path.abspath(os.path.dirname(__file__)), "code_templates"
)
print(f"==>set APP_PREFIX={config.app_prefix}")
print(f"==>set STATIC_FOLDER={config.static_folder}")

app = create_tb_app(config=config)

# 沿用 kubeflow 的 config 實作，把 app_prefix...等環境變數傳入
app.config["PREFIX"] = config.app_prefix
app.config["STATIC_DIR"] = static_dir

if __name__ == "__main__":
    app.run()
