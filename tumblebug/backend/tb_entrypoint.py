from api.config import Config
from tumblebug_api import create_tb_app
import os

config = Config.from_env()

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

app = create_tb_app(config=config)

@app.route("/", defaults={'path': ""})
@app.route("/main/<path:path>")  # workaround  - https://gitlab.com/cathay-lab-ui-team/product-gui/-/issues/137
@app.route("/login/<path:path>") # workaround - due to the routes defined from base_app. the catch_all not work for every path.
def catch_all(path):
    """For SPA, we'll route all path to static website.
    See: https://flask.palletsprojects.com/en/2.1.x/patterns/singlepageapplications/
    """
    return app.send_static_file("index.html")


if __name__ == "__main__":
    app.run()
