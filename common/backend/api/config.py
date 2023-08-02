from .settings import (
    DEFAULT_API_PORT,
    DEPLOYMENT_MODE,
    DEPLOYMENT_TARGET,
    ENABLE_CORS,
    ENALBE_ANONYMOUS_USER,
    APP_PREFIX
)

import logging

class Env:
    Dev = "development"
    Prod = "production"


class Mode:
    Standalone = "standalone"
    Kubeflow = "kubeflow"


class Config:
    """Config for the API.
    The user should not manually create instances. Use Config.by_env() to create instance instead.
    """

    # == KF's config == 
    # TODO: merge into ours config or replace, i prefer to replace.
    ENV = "generic"
    DEBUG = True  # for Dev purpose
    STATIC_DIR = "./static/"
    JSONIFY_PRETTYPRINT_REGULAR = True
    LOG_LEVEL = logging.INFO
    PREFIX = "/"

    def __init__(
        self, mode: str, env: str, port: int, enable_anonymous_user: bool = False, enable_cors: bool = False,
        static_folder: str = None, app_prefix: str = '/'
    ):
        self.mode = mode if mode else Mode.Standalone
        self.env = env if env else Env.Dev
        self.port = int(port)
        self.enable_anonymous_user = enable_anonymous_user
        self.enable_cors = enable_cors
        self.static_folder = static_folder
        self.local_template_folder = "."
        self.static_template_folder = "."
        self.app_prefix = app_prefix
        self.api_version = "v1"

        

    def from_env():
        """constructs a config object from environment variables. see settings.py"""
        return Config(
            mode=DEPLOYMENT_MODE,
            env=DEPLOYMENT_TARGET,
            port=DEFAULT_API_PORT,
            enable_anonymous_user=ENALBE_ANONYMOUS_USER,
            enable_cors=ENABLE_CORS,
            app_prefix=APP_PREFIX
        )

    def __repr__(self) -> str:
        return f"""<{__name__},mode={self.mode}, env={self.env}, port={self.port}, enable_anonymous_use={self.enable_anonymous_user}, enable_cors={self.enable_cors}>"""
