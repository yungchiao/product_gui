from http.client import BAD_REQUEST
import logging
import pytest
from werkzeug import Response

from tumblebug_api import create_tb_app
from api.config import Config


# @pytest.fixture
# def app(caplog):
#     caplog.set_level(logging.INFO)
#     cfg = Config.from_env()
#     app = create_tb_app(config=cfg)
#     app.secret_key = "2879714c436c2bac218846dcbf68164af3429e4a131bb913aa489a0f7ec4ec7e"

#     yield app


# @pytest.fixture
# def client(app):
#     return app.test_client()


# @pytest.fixture
# def runner(app):
#     return app.test_cli_runner()


# def test_incorrect_request_body_should_return_bad_request(client):

#     _ = client.post("/user/authenticate")
#     resp_code_snippet: Response = client.post(
#         "/v1/tumblebug/code_snippet",
#         data={"dummy": "foobar", "user_params": "something"},
#     )
#     assert resp_code_snippet.status_code == BAD_REQUEST


# def test_correct_request_body_should_return_params(client):
#     _ = client.post("/user/authenticate")

#     resp_code_snippet: Response = client.post(
#         "/v1/tumblebug/code_snippet",
#         data={"dummy": "foobar", "user_params": "something"},
#     )
#     assert resp_code_snippet.status_code == BAD_REQUEST
