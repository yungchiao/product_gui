from api.config import Config
from tumblebug_api import create_tb_app
import os
from flask import Response, current_app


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
    # return app.send_static_file("index.html")
    return serve_index(path)


def serve_index(path="/"):
    # Serve the index file in all other cases
    app.logger.info("Serving index.html for path: %s", path)

    no_cache = "no-cache, no-store, must-revalidate, max-age=0"
    resp = Response(get_prefixed_index_html(), mimetype="text/html",
                    headers={"Cache-Control": no_cache})

    from tumblebug_api import csrf
    csrf.set_cookie(resp)

    return resp



def get_prefixed_index_html():
    """
    The backend should modify the <base> element of the index.html file to
    align with the configured prefix the backend is listening
    """
    current_app.config["PREFIX"] = "/tb/"
    prefix = os.path.join("/", current_app.config["PREFIX"], "")
    # static_dir = current_app.config["STATIC_DIR"]

    current_app.logger.info("Setting the <base> to reflect the prefix: %s", prefix)
    import re
    with open(os.path.join(static_dir, "index.html"), "r") as f:
        index_html = f.read()
        index_prefixed = re.sub(
            r"\<base href=\".*\".*\>", '<base href="%s">' % prefix, index_html,
        )

        return index_prefixed



if __name__ == "__main__":
    app.run()
