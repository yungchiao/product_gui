import logging
import pytest
from werkzeug import Response

from tumblebug_api import create_tb_app
from api.config import Config




@pytest.fixture
def app(caplog):
    caplog.set_level(logging.INFO)
    cfg = Config.from_env()
    app = create_tb_app(config=cfg)
    app.secret_key = '2879714c436c2bac218846dcbf68164af3429e4a131bb913aa489a0f7ec4ec7e'
    
    yield app


@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def runner(app):
    return app.test_cli_runner()



def test_code_snippet_should_return_proper_result(client):
    
    _ = client.post("/user/authenticate")
    resp_code_snippet:Response = client.post('/v1/tumblebug/code_snippet', data={'dummy': 'foobar', 'user_params':'something'})
    assert resp_code_snippet.status_code == 200
    assert resp_code_snippet.get_json()['snippet_id'] is not None
    assert resp_code_snippet.get_json()['result'] == 'ok'
    assert resp_code_snippet.get_json()['code'] is not None
    
    

