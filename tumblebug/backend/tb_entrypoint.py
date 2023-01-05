from api.config import Config
from tumblebug_api import create_tb_app
import os
from flask import Response, current_app

# DataStudio inttegration usage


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

# DEBUG - intg with kubeflow. the serving is handled by serving.py 
app.config["PREFIX"] = PREFIX
app.config["STATIC_DIR"] = static_dir

# @app.route("/main/<path:path>")  # workaround  - https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/137
# @app.route("/login/<path:path>") # workaround - due to the routes defined from base_app. the catch_all not work for every path.
# @app.route("/", defaults={'path': ""})
# def catch_all(path):
#     """For SPA, we'll route all path to static website.
#     See: https://flask.palletsprojects.com/en/2.1.x/patterns/singlepageapplications/
#     """
#     current_app.logger.info('>> my custom catch-all() starts')
#     current_app.config["PREFIX"] = config.app_prefix
#     resp = app.send_static_file("index.html")
#     from api.kubeflow.crud_backend.csrf import set_cookie
#     set_cookie(resp)
#     current_app.logger.info('<< my custom catch-all() ends')
    
#     return resp



if __name__ == "__main__":
    app.run()
