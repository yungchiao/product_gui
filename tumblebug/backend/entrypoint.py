from api.config import Config
from tumblebug_api import create_tb_app
import os

config = Config.from_env()
static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
config.static_folder = static_dir
app = create_tb_app(config=config)


@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def catch_all(path):
    """For SPA, we'll route all path to static website. 
    See: https://flask.palletsprojects.com/en/2.1.x/patterns/singlepageapplications/
    """
    return app.send_static_file("index.html")

if __name__ == "__main__":
    app.run()

