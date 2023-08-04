import json
import logging
import os
from automlab_api.code_gen import AmlCodeData
import pytest
from api.config import Config
from automlab_api import create_app

logger = logging.getLogger(__name__)


@pytest.fixture
def app(caplog):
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
def client(app):
    return app.test_client()


def test_home_page_should_return_200(client):
    resp = client.get('/')
    assert resp.status_code == 200
    # assert response.data == b'Hello, World!'


@pytest.mark.skip("not impl - wait for common feature implementation for DS")
def test_get_features_should_return_list(client):
    # resp = client.get('/features')
    # assert resp.status_code == 200
    # assert isinstance(resp.json, list)
    pass


def test_create_code_snippet_with_empty_data_should_return_error(client):
    # Arrange
    user_data = {}

    # Act
    resp = client.post('/v1/automlab/code_snippet', json=user_data)

    # Assert
    assert resp.status_code == 200
    assert resp.json['result'] == 'error'
    assert 'code' not in resp.get_json()


def test_get_code_snippet_by_random_id_should_return_400(client):
    SNIPPET_ID = 'snippet_id_that_does_not_exist'
    resp = client.get('/v1/automlab/code_snippet/' + SNIPPET_ID)
    assert resp.status_code == 400


def test_call_api_with_wrong_version_should_return_404(client, monkeypatch):

    # Arrange
    # Act
    resp = client.get('/vxxxx/automlab/code_snippet', json={})
    # Assert
    assert resp.status_code == 404


def test_valid_aml_input_should_generate_valid_source_code(
        client, monkeypatch):
    # Arrange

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
            "auc": 0.9,
            "acc": 0.9,
            "f1": 0.9,
            "precision": 0.9,
            "recall": 0.9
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

    # Act

    resp = client.post('/v1/automlab/code_snippet', json=mock_request_body)
    data_obj = AmlCodeData(mock_json)

    resp2 = client.get('/v1/automlab/code_snippet/' +
                       resp.json.get('snippet_id'))

    # Assert
    assert data_obj.get('generated_timestamp') is not None
    assert resp.status_code == 200
    assert data_obj.is_valid() == True, 'data_obj.is_valid() == True'
    result = resp.get_json()

    assert result['result'] == 'ok'
    file_name = result.get('snippet_id')
    snippet = result.get('code')
    logger.debug("\n" + snippet + "\n")
    assert snippet.find(f'ConfKey.MAX_GENERATION: {NUM_GEN}') > 0
    assert file_name.startswith(f"{PRODUCT_NAME}-{PROJECT_NAME}-")
    assert file_name.endswith(f".{EXT_NAME}")
    assert resp2.status_code == 200

    # check the snippet has been stored
    assert resp2.data.decode('utf-8') == snippet
    assert resp2.data.decode('utf-8').find(
        f'ConfKey.MAX_GENERATION: {NUM_GEN}') > 0
