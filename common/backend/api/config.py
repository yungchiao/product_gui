from .settings import (
    DEFAULT_API_PORT,
    DEPLOYMENT_MODE,
    DEPLOYMENT_TARGET,
    ENALBE_ANONYMOUS_USER,
)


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

    def __init__(
        self, mode: str, env: str, port: int, enable_anonymous_user: bool = False
    ) -> None:
        self.mode = mode if mode else Mode.Standalone
        self.env = env if env else Env.Dev
        self.port = int(port)
        self.enable_anonymous_user = enable_anonymous_user

    def from_env():
        """constructs a config object from environment variables. see settings.py"""
        return Config(
            mode=DEPLOYMENT_MODE,
            env=DEPLOYMENT_TARGET,
            port=DEFAULT_API_PORT,
            enable_anonymous_user=ENALBE_ANONYMOUS_USER,
        )


    def __repr__(self) -> str:
        return f'<{__name__} mode={self.mode} env={self.env} port={self.port} enable_anonymous_use={self.enable_anonymous_user}>'
