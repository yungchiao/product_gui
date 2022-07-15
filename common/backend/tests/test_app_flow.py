import logging
import pytest
from werkzeug import Response

from api.base_app import create_app
from api.config import Config
from api import API
from api.user import AnonymousUser, Permission

@pytest.fixture
def app(caplog):
    caplog.set_level(logging.INFO)
    cfg = Config.from_env()
    app = create_app(name="TEST_APP", config=cfg)
    app.secret_key = 'be077f59651c31caee7c5223c8216ea38eb6afcce052c1c75a19ac6a51c0fbd6'
    
    yield app


@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def runner(app):
    return app.test_cli_runner()


def test_request_auth_anonymous_should_pass(client):
    
    response:Response = client.post("v1/user/anonymous_login")
    o = response.get_json()
    
    # assert o['is_authenticated'] == False
    assert 'user_id' not in o
    assert o.get('result') == 'ok'

    assert response.status_code == 200

def test_authz_anonymous_user_should_has_login_permission_but_no_profile_permission(client):
    user = AnonymousUser()
    API.get().authz().authorize(user)
    assert Permission.LOGIN in user.get_authorized_map()
    assert Permission.LOGOUT in user.get_authorized_map()
    assert Permission.PROFILE not in user.get_authorized_map()

def test_logout_anonymous_user_should_return_ok(client):
    rsp = client.post('v1/user/anonymous_login')
    assert rsp.status_code == 200
    rsp = client.post('v1/user/logout') 
    assert rsp.get_json()['result'] == 'ok'
    assert rsp.status_code == 200