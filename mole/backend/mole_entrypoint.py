from api.config import Config
from mole_api import create_mole_app
import os

config = Config.from_env()

# setup the path for static files and code-templates(jinja).
# both on the local development and Docker(production)
# because in production-build, we all COPY entrypoint.py to another location. So we have to specify the
# corrent location for the related files. Please refer to the Dockfile for more details.
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir

app = create_mole_app(config=config)
app.instance_path = os.path.join( os.path.abspath(os.path.dirname(__file__)), "instance")

@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def catch_all(path):
    """For SPA, we'll route all path to static website.
    See: https://flask.palletsprojects.com/en/2.1.x/patterns/singlepageapplications/
    """
    return app.send_static_file("index.html")


if __name__ == "__main__":
    app.run()

