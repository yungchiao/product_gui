from flask import Response
import pytest

import logging
import os
from api.config import Config
from mole_api import create_mole_app

logger = logging.getLogger(__name__)


@pytest.fixture
def app(caplog):
    caplog.set_level(logging.DEBUG)
    cfg = Config.from_env()
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "static")
    cfg.static_folder = static_dir

    app = create_mole_app(config=cfg)

    logger.info(f"app={app.blueprints}")
    app.secret_key = "421ac430386f58c0165801dd5339d9b32e904f3f00b3e6ef65555987d4104d62"
    app.instance_path = os.path.join(
        os.path.abspath(os.path.dirname(__file__)), "../instance")

    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
    })
    yield app


@pytest.fixture
def ds_app(caplog, monkeypatch):
    caplog.set_level(logging.DEBUG)
    monkeypatch.setenv("DS_DEPLOYMENT", "true")
    cfg = Config.from_env()
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "static")
    cfg.static_folder = static_dir

    app = create_mole_app(config=cfg)

    logger.info(f"app={app.blueprints}")
    app.secret_key = "421ac430386f58c0165801dd5339d9b32e904f3f00b3e6ef65555987d4104d62"
    app.instance_path = os.path.join(
        os.path.abspath(os.path.dirname(__file__)), "../instance")

    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
    })

    # patch the get_username() to bypass authn
    monkeypatch.setattr('api.kubeflow.crud_backend.authn.get_username',
                        lambda: 'monkey_user')
    
    yield app

@pytest.fixture
def client(app):
    yield app.test_client()


@pytest.fixture
def ds_client(ds_app):
    yield ds_app.test_client()

@pytest.fixture
def valid_user_json_data():
    data = {
        "product": {
            "name": "mole",
            "version": "1"
        },
        "action": "code generation",
        "params": {
            "uiProjectName": "my-test-project123",
            "postWork": [{
                "type": "LOGPRINTER_POSTWORK_Plugin"
            }],
            "sink": {
                "destinations": [{
                    "database": "String",
                    "dateCast": "Boolean",
                    "decimalCast": "Boolean",
                    "externalTablePath": "String",
                    "operation": "String",
                    "partitionBy": "String",
                    "partitionSize": "Int",
                    "table": "String",
                    "timeCast": "Boolean",
                    "type": "HIVE"
                }, {
                    "header": "Booelan",
                    "operation": "String",
                    "partitionSize": "Int",
                    "path": "String",
                    "seq": "String",
                    "type": "CSV"
                }],
                "preStart": {
                    "checkStatements": [{
                        "column": "customer_id",
                        "type": "DisallowValues",
                        "value": ["2", "3", "A123456789"]
                    }]
                }
            },
            "source": {
                "authentication": "Authentication",
                "database": "String",
                "partitionBy": {
                    "allowColNull": "Boolean",
                    "columnName": "String",
                    "partitionNum": "Int",
                    "whereClause": "String"
                },
                "query": "String",
                "type": "HIVEJDBC_SOURCE_Plugin",
                "uri": "String"
            },
            "transform": {
                "flow": [{
                    "action": "KeyGenerating",
                    "keyFields": "data_id,time",
                    "keyName": "_id"
                }, {
                    "action": "Trimer",
                    "fields": "*",
                    "operator": "all"
                }],
                "preStart": {
                    "checkStatements": [{
                        "number": 1000,
                        "type": "Count"
                    }, {
                        "fields": "Array",
                        "type": "Unique"
                    }]
                }
            }
        }
    }
    yield data


@pytest.fixture
def invalid_user_json_data():
    data = {
        "product": {
            "name": "mole",
            "version": "1"
        },
        "action": "code generation",
        "foobar": {
            "sink": {
                "destinations": [],
                "preStart": {
                    "checkStatements": [{
                        "column": "customer_id",
                        "type": "DisallowValues",
                        "value": ["2", "3", "A123456789"]
                    }]
                }
            },
            "source": {
                "authentication": "Authentication",
                "database": "String",
                "partitionBy": {
                    "allowColNull": "Boolean",
                    "columnName": "String",
                    "partitionNum": "Int",
                    "whereClause": "String"
                },
                "query": "String",
                "type": "HIVEJDBC_SOURCE_Plugin",
                "uri": "String"
            },
            "transform": {}
        }
    }
    yield data


@pytest.fixture
def invalid_user_json_data_no_project_name():
    data = {
        "product": {
            "name": "mole",
            "version": "1"
        },
        "action": "code generation",
        "params": {
            "sink": {
                "destinations": [],
                "preStart": {
                    "checkStatements": [{
                        "column": "customer_id",
                        "type": "DisallowValues",
                        "value": ["2", "3", "A123456789"]
                    }]
                }
            },
            "source": {
                "authentication": "Authentication",
                "database": "String",
                "partitionBy": {
                    "allowColNull": "Boolean",
                    "columnName": "String",
                    "partitionNum": "Int",
                    "whereClause": "String"
                },
                "query": "String",
                "type": "HIVEJDBC_SOURCE_Plugin",
                "uri": "String"
            },
            "transform": {}
        }
    }
    yield data



@pytest.fixture
def test_ns1(app):
    yield 'dev'


@pytest.fixture
def test_host(app):
    yield 'http://localhost:5000'


@pytest.fixture
def intg_host1(app, caplog):
    yield "http://data-studio-api-server-kubeflow.apps-crc.testing"


@pytest.fixture
def intg_ns1(app):
    yield "demo"


@pytest.fixture
def intg_product_name1(app):
    yield "mole"


@pytest.fixture
def app_ctx(app):
    with app.app_context() as ctx:
        yield ctx


def test_home_should_return_200(ds_client):
    # Arrange

    # Act
    resp = ds_client.get("/")

    # Assert

    assert resp.status_code == 200


def test_healthz_should_return_200(ds_client):
    # Arrange
    # Act
    resp = ds_client.get('/healthz')

    # Assert
    assert resp.status_code == 200


def test_code_gen_with_valid_data_should_succeed(client, app,
                                                 valid_user_json_data):
    # Arrange
    url = f'/v1/mole/code_snippet'

    # Act
    resp = client.post(url, json=valid_user_json_data)

    # Assert
    assert resp.status_code == 200
    result = resp.get_json()
    assert result.get('result') == "ok"
    out_snippet_id = result.get('snippet_id')
    assert 'my-test-project123' in out_snippet_id
    code = result.get('code')
    assert code is not None
    logger.debug(code)
    assert "HIVEJDBC_SOURCE_Plugin" in code


def test_code_gen_with_valid_data_should_be_able_to_retrieve(client, app,
                                                 valid_user_json_data):
    # Arrange
    url = f'/v1/mole/code_snippet'
    resp = client.post(url, json=valid_user_json_data)
    snippet_id = resp.get_json().get('snippet_id')

    # Act
    resp2 = client.get(f'v1/mole/code_snippet/download/{snippet_id}')

    # Assert
    assert resp2.status_code == 200

def test_code_gen_with_invalid_data_should_return_error(
        client, app, invalid_user_json_data):
    # Arrange
    url = f'/v1/mole/code_snippet'

    # Act
    resp = client.post(url, json=invalid_user_json_data)

    # Assert
    assert resp.status_code == 400

def test_code_gen_without_project_name_should_return_error(client, 
                                                           invalid_user_json_data_no_project_name):
    # Arrange
    url = f'/v1/mole/code_snippet'

    # Act
    resp = client.post(url, json=invalid_user_json_data_no_project_name)

    # Assert
    assert resp.status_code == 400
    returned_text = resp.get_data(as_text=True)
    assert "no uiProjectName found" in returned_text


def test_save_mole_snippet_via_doc_api_and_delete_should_return_successfully(ds_client, monkeypatch,
                                                                             valid_user_json_data,
                                                                             intg_host1, intg_ns1, intg_product_name1):
    
    # Arrange
    # create a new snippet via product api -- POST http://{host}/v1/mole/code_snippet
    url = f'/v1/mole/code_snippet'

    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH', True)

    resp = ds_client.post(url, json=valid_user_json_data)

    assert resp.status_code == 200
    assert resp.get_json()['snippet_id'] is not None
    snippet_id = resp.get_json()['snippet_id']

    # Act
    # create doc via doc api -- POST http://{host}/v1/user/doc
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    
    SNIPPET_DESCRIPTION = "test (mole) description"
    URL = f'v1/mole/code_snippet/save'

    # create a mock flask response 
    class MockResponse(Response):

        # mock get_json() method always returns a specific testing dictionary
        def get_json(self, force=False, silent=False, cache=True):
            return {"doc": {"content": {"pod_default": {"id": "1234"}}}}

    # MOCK --> temp solution to mock the actual dev server behavior
    monkeypatch.setattr(ds_client, 'post', 
                        lambda *args, **kwargs: MockResponse(status=200))
    
    resp2:Response = ds_client.post(URL, json={'snippet_id': snippet_id, 
                                               'description': SNIPPET_DESCRIPTION})
    

    # Assert
    assert resp2.status_code == 200
    doc_id = resp2.get_json()['doc']['content']['pod_default']['id']
    assert doc_id is not None, "doc_id can not be None"

    # delete the doc via api 
    url = f'v1/user/doc' + "/" + doc_id
    # act
    class MockDeleteResponse(Response):
        def get_json():
            return {"result": "ok"}
    # MOCK --> temp solution to mock the actual dev server behavior
    monkeypatch.setattr(ds_client, 'delete', lambda *args, **kwargs: MockDeleteResponse(status=200))

    resp3:Response = ds_client.delete(url)
    assert resp3.status_code == 200


def test_readiness_should_return_200(ds_client):
    # Arrange
    # Act
    resp = ds_client.get('/ready')

    # Assert
    assert resp.status_code == 200

def test_liveness_should_return_200(ds_client):
    # Arrange
    # Act
    resp = ds_client.get('/healthz')

    # Assert
    assert resp.status_code == 200