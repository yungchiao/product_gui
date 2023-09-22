import datetime
import io
import json
import logging
import os
from flask import Response
import pytest
from api.config import Config

from automlab_api import create_app

from api.datastudio import DataStudioUserDoc

logger = logging.getLogger(__name__)

@pytest.fixture
def app(caplog, monkeypatch):
    caplog.set_level(logging.DEBUG)
    # use the real 'static' folder
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "../static")
    template_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                                "../code_templates")
    logger.info(f"static_dir={static_dir}")
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    cfg.static_template_folder = template_dir
    app = create_app(config=cfg)
    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
    })
    # other setup tasks
    yield app
    # clean up tasks


@pytest.fixture
def ds_app(caplog, monkeypatch):
    caplog.set_level(logging.DEBUG)
    monkeypatch.setenv("DS_DEPLOYMENT", "true")
    # use the real 'static' folder
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "../static")
    template_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                                "../code_templates")
    logger.info(f"static_dir={static_dir}")
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    cfg.static_template_folder = template_dir
    app = create_app(config=cfg)
    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
        'ENV': 'development',
    })

    # patch the get_username() to bypass authn
    monkeypatch.setattr('api.kubeflow.crud_backend.authn.get_username', lambda: 'monkey_user')

    # other setup tasks
    yield app
    # clean up tasks


@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def ds_client(ds_app):
    return ds_app.test_client()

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
    yield "automlab"


@pytest.fixture
def valid_user_request_json(app):
    PROJECT_NAME = "FOOBAR"
    PRODUCT_NAME = "AML"
    EXT_NAME = "py"
    NUM_GEN = 10
    LABLE_COLUMN = "my_label"
    ts = "2021-01-01T00:00:00.000Z"
    mock_json = {
        "generated_timestamp": ts,
        "project_name": PROJECT_NAME,
        "training_data":
        "https://automlab.blob.core.windows.net/datasets/iris.csv",
        "test_data":
        "https://automlab.blob.core.windows.net/datasets/iris.csv",
        "is_random_split": True,
        "label_column": LABLE_COLUMN,
        "feature_columns": [],
        "excluded_feature_columns": [],
        "models_to_run": ["logistic_regression", "random_forest"],
        "mmlspark_version_string": "0.18.1",
        "mmlspark_repos": ["https://mmlspark.azureedge.net/0.18.1-rc1"],
        "num_generations": NUM_GEN,
        "timeout": '4hr',
        "performance_threshold": {
            "auc": 0.91,
            "acc": 0.92,
            "f1": 0.93,
            "precision": 0.94,
            "recall": 0.95
        },
        "num_max_categories": 10,
        "enable_smote": False,
        "enable_autovisualization": False
    }

    mock_request_body = {
        'product': {
            'name': 'automlab',
            'version': 1
        },
        'action': 'code generation',
        'params': mock_json
    }
    yield mock_request_body


def test_doc_list_depending_on_wrong_doc_api_host_should_fail(client, monkeypatch, test_ns1, test_host):
    # Arrange
    URL = '/v1/user/doc/list'
    monkeypatch.setenv("DOC_API_HOST", "http://example.com:80")
    monkeypatch.setenv("DOC_API_NAMESPACE", "ns1")
    # Act
    with pytest.raises(Exception) as excinfo:
        resp = client.get(URL)
    
    assert "404" in str(excinfo.value)
   
def test_doc_list_depending_on_actual_doc_api_host_should_succeed(ds_client, 
                                                                  monkeypatch, intg_ns1, intg_host1):
    # Arrange
    URL = '/v1/user/doc/list'
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    # Act
    # this API should inherit from common API.
    resp = ds_client.get(URL)
    # logger.info(resp.data)
    
    assert resp.status_code == 200
    assert len(resp.get_json()['data']) >= 0, 'should be a list'
   


def test_when_deployed_onto_ds_should_return_doc_feature(ds_client, monkeypatch):
    # Arrange
    URL = '/v1/user/login'
    # patch settings.DISABLE_AUTH to bypass authn
    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH', True)
    # FIXME: patch the auth to skip.
    # Act
    resp = ds_client.post(URL)
    logger.info(f"resp={resp.get_json()}")
    # Assert
    assert 'user_doc' in resp.get_json()['features']


def test_when_not_deployed_onto_ds_should_not_return_doc_feature(client, monkeypatch):
    # Arrange
    URL = '/v1/user/login'
    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH', True)

    # Act
    resp = client.post(URL)
    # logger.info(f"resp={resp.get_json()}")
    # Assert
    assert 'user_doc' not in resp.get_json()['features']

def test_save_automlab_snippet_via_doc_api_and_delete_should_return_successfully(ds_client, 
    monkeypatch, 
    intg_host1,
    intg_ns1, 
    intg_product_name1,
    valid_user_request_json):
    # Arrange
    # create a new snippet via product api -- POST http://{host}/v1/automlab/code_snippet
    URL = '/v1/automlab/code_snippet'
    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH', True)

    # patch the env vars to point to the real dev doc api
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    
    SNIPPET_DESCRIPTION = "test description"

    # Act
    # first, we create a fresh snippet
    resp = ds_client.post(URL, json=valid_user_request_json)
    snippet_id = resp.get_json()['snippet_id']

    # secondly, call the save api to save the snippet
    URL = f'v1/automlab/code_snippet/save'
    resp2:Response = ds_client.post(URL, json={'snippet_id': snippet_id, 
                                               'description': SNIPPET_DESCRIPTION})
    

    # Assert
    assert resp.status_code == 200
    assert resp.get_json()['result'] == 'ok'
    assert resp.get_json()['snippet_id'] is not None
    assert resp2.status_code == 200
    assert resp2.get_json()['result'] == 'ok'
    assert resp2.get_json()['doc']['id'] is not None
    assert resp2.get_json()['doc']['description'] is not None

    # TODO: add delete action to remove both config-map and pod-default just created
    doc_id = resp2.get_json()['doc']['content']['pod_default']['id']
    cfg_id = resp2.get_json()['doc']['content']['config_map']['id']
    file_name = resp2.get_json()['doc']['content']['config_map']['file_name']
    assert file_name == snippet_id
    assert doc_id is not None, "doc_id can not be None"
    logger.info("doc id to be deleted is: %s", doc_id)
    url = f'v1/user/doc' + "/" + doc_id
    # act
    resp3:Response = ds_client.delete(url)
    assert resp3.status_code == 200

def test_get_automlab_snippet_content_should_return_text(ds_client, monkeypatch, intg_host1,
    intg_ns1, 
    intg_product_name1):
    # Arrange
    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH', True)
    # patch the env vars to point to the real dev doc api
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)

    # get the list of snippets via dev server
    URL = '/v1/user/doc/list'
    PRODUCT_NAME = "AML"
    resp = ds_client.get(URL)
    # Act
    # get the first doc
    # logger.info(resp.get_json())
    docs = resp.get_json()['data']
    doc = None
    for d in docs:
        if d['content']['config_map']['file_name'].startswith(PRODUCT_NAME):
            d = doc
            break
    
    if doc is None:
        pytest.skip("Not AutoMLab doc created for testing. How about creating one?")

    # get the doc detils via dev server 
    URL = f'/v1/user/doc/{doc["content"]["pod_default"]["id"]}'
    resp2 = ds_client.get(URL)


    # Assert
    # the `data` from resp2.get_json() should be a string
    doc_content = resp2.get_json()['data']
    logger.info('doc_content=\n%s', doc_content)
    assert isinstance(doc_content['content']['config_map']['file'], str)

    assert'from automlab import AutoMLab' in doc_content['content']['config_map']['file']


def test_readiness_should_return_200(ds_client):
    # Arrange
    URL = '/ready'
    # Act
    resp = ds_client.get(URL)
    # Assert
    assert resp.status_code == 200

def test_liveness_should_return_200(ds_client):
    # Arrange
    URL = '/healthz'
    # Act
    resp = ds_client.get(URL)
    # Assert
    assert resp.status_code == 200
