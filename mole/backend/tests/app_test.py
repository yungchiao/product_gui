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
def client(app):
    yield app.test_client()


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
def app_ctx(app):
    with app.app_context() as ctx:
        yield ctx


@pytest.mark.skip("yet impl due to common lib not ready")
def test_home_should_return_200(client):
    # Arrange

    # Act
    resp = client.get("/")

    # Assert

    assert resp.status_code == 200


@pytest.mark.skip("yet impl due to common lib not ready")
def test_healthz_should_return_200(client):
    # Arrange
    # Act
    resp = client.get('/healthz')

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