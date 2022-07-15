import pytest
from werkzeug import Response

from api.base_app import create_app
from api.config import Config
from api import API
from api.user import AnonymousUser, Permission

@pytest.fixture
def app():
    cfg = Config.from_env()
    cfg.enable_anonymous_user = False
    app = create_app(name="TEST_APP_FOR_K8S", config=cfg)
    app.secret_key = '5b75c2c532c6e3f11aa0711d00175162e1a401297ed27693a7e125a6c60a19d7'
    
    yield app


@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def runner(app):
    return app.test_cli_runner()


def test_anonymous_request_should_raise_unauthorize_error(client):
    
    response:Response = client.post("/user/authenticate")
    assert response.status_code == 401