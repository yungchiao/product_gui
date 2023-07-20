import os
import pytest
from api.config import Config
from automlab_api import create_app

@pytest.fixture
def app():
    # use the real 'static' folder
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "../static")
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    app = create_app(config=cfg)
    app.config.update({
        'TESTING': True,
        'static_folder': 'static',
    })
    # other setup tasks
    yield app
    # clean up tasks


@pytest.fixture
def client(app):
    return app.test_client()

def test_home_page_should_return_200(client):
    response = client.get('/')
    assert response.status_code == 200
    # assert response.data == b'Hello, World!'

def test_get_features_should_return_list(client):
    response = client.get('/features')
    assert response.status_code == 200
    assert isinstance(response.json, list)

def test_create_code_snippet_should_return_json_result(client):
    raise NotImplementedError

def test_get_code_snippet_should_return_json_result(client):
    raise NotImplementedError

