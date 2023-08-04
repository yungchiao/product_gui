import logging
import os

from api.config import Config
from flask import Flask
from beaver_api import create_beaver_app
from pathlib import Path

LOG_FORMAT = "%(asctime)s | %(name)s | %(levelname)s | %(message)s"
logging.basicConfig(format=LOG_FORMAT, level=logging.INFO)
config = Config.from_env()

# setup the path for static files and code-templates(jinja).
# both on the local development and Docker(production)
# because in production-build, we all COPY entrypoint.py to another location. So we have to specify the
# corrent location for the related files. Please refer to the Dockfile for more details.
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir
shared_folder = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                             "user_shared_uploads")
Path(shared_folder).mkdir(parents=True, exist_ok=True)
config.SHARED_UPLOADS_FOLDER = shared_folder

app = create_beaver_app(config=config)

if __name__ == "__main__":
    app.run()
