import logging
from flask_cors import CORS

from .settings import APP_SECRET_KEY
from .config import Config, Env
from flask import Blueprint, Flask, current_app

logger = logging.getLogger(__name__)



def create_app(*, name: str, config: Config, k8s_app: bool = False) -> Flask:
    """Creates the base or k8s-enabled Flask application.
    Internally, I reuse Kubeflow's base app. All its default routines will activate.
    When you need to modify the app, please take a look at kubeflow package.
    """
    if config is None:
        raise Exception("When create_app, the Config object is None.")

    logger.info(f'serving static files at {config.static_folder}')

    # 如果支援 data studio(kubeflow) 的部署環境，就必須引用 kf_create_app 關聯到 k8s client 的
    # flask app 建構子方法，在單機運行的環境如果運行這個版本，會直接啟動失敗
    if k8s_app:
        logger.info("creating k8s app object...")
        from .kubeflow.crud_backend import create_app as kf_create_app
        from .authentication import bp as bp_authn
        from .user import bp_user_doc
        v1_main_bp = Blueprint("v1", __name__, url_prefix="/v1")
        user_bp = Blueprint("user", __name__, url_prefix="/user")
        user_bp.register_blueprint(bp_authn)
        user_bp.register_blueprint(bp_user_doc)
        v1_main_bp.register_blueprint(user_bp)
        _app = kf_create_app(__name__, config.static_folder, config)
        logger.info("creating k8s app object...done")
    else:
        logger.info("creating standalone app object...")
        _app = Flask(name, static_folder=config.static_folder, static_url_path="")
        from .standalone_auth import bp as bp_auth_standalone
        from .user import bp_user_doc
        v1_main_bp = Blueprint("v1", __name__, url_prefix="/v1")
        user_bp = Blueprint("user", __name__, url_prefix="/user")
        user_bp.register_blueprint(bp_auth_standalone)
        user_bp.register_blueprint(bp_user_doc)
        v1_main_bp.register_blueprint(user_bp)
        _app.config.from_object(config)
        @_app.route("/", defaults={"path": ""})
        @_app.route("/<path:path>")
        def catch_all(path):
            return _app.send_static_file("index.html")
        
        logger.info("creating standalone app object...done")
        

    
    _app.secret_key = APP_SECRET_KEY
    if APP_SECRET_KEY is None:
        logger.warning(
            "Secret key is not set. set a environment variable(APP_SECRET_KEY) with a solid value."
        )

    with _app.app_context():
        current_app.config["app_config"] = config
        _app.debug = config.env == Env.Dev
        _app.register_blueprint(v1_main_bp)
        CORS(_app)

    return _app
