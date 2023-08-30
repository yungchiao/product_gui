import datetime
import io
import json
import logging
import os
from automlab_api.code_gen import AmlCodeData, convert_model_names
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


@pytest.fixture
def valid_snippet(app):
    text="""
# ┌───────────────────────────────────────┐
# │ │
# │ This file is auto-generated. │
# │ Please do not modify. │
# │ │
# └───────────────────────────────────────┘
# time generated: 2023-08-09T10:01:33.167332
# project name: foooooobar

import pyspark.sql.types as T
import pydeequ
from pyspark.sql import SparkSession
import pandas as pd

from automlab import AutoMLab
from automlab import AUC, Recall, F1Score, Precision, ACC, MlModelName
from automlab import Application, BuildApproach
from automlab import ConfKey


# 設定
user_timeout = "4hr"
timeout_object = pd.to_timedelta(user_timeout)
mmlspark_version_string = "0.18.1"
mmlspark_repositories = "['https://mmlspark.azureedge.net/0.18.1-rc1', 'http://1.2.3.4/mmlspark']"
# LightGBM jars
AutoMLab.MMLSPARK_JARS_PKG = mmlspark_version_string
AutoMLab.MMLSPARK_JARS_REPOS = mmlspark_repositories

user_properties = {
ConfKey.APP_NAME: "foooooobar" ,
ConfKey.DATASET_TRAINING : "https://automlab.blob.core.windows.net/datasets/iris.csv" ,
ConfKey.DATASET_TEST: "https://automlab.blob.core.windows.net/datasets/iris.csv" ,
ConfKey.SPLIT_TRAINING_DATA_AS_TEST: True,
ConfKey.LABEL_COLUMN: "LLLL" ,
ConfKey.MODELS_TO_RUN: "['logistic_regression', 'random_forest']" ,
ConfKey.MAX_GENERATION: 2,
ConfKey.TRAINING_TIMEOUT: timeout_object,
ConfKey.MAX_CATEGORIES_THRESHOLD: 10,
ConfKey.FEATURE_COLUMNS: "[]",
ConfKey.EXCLUDED_FEATURE_COLUMNS: "[]",
ConfKey.ENABLE_SMOTE: False,
ConfKey.IS_AUTOVISUALIZATION: False,
}

# BuildApproach
build_approach_gen = BuildApproach.Generation(num_generations=2)

# Performance Thresholds
threshold_auc = 0.1
threshold_recall = 0.5
threshold_f1 = 0.3
threshold_precision = 0.4
threshold_acc = 0.2

build_approach_perf = BuildApproach.Performance(
conditions=[
AUC.greater_than( threshold_auc ),
Recall.greater_than( threshold_recall ),
F1Score.greater_than( threshold_f1 ),
Precision.greater_than( threshold_precision ),
ACC.greater_than( threshold_acc )
]
)

# 初始化 AutoMLab
app = AutoMLab( approach=build_approach_gen, configs=user_properties )

# 開始訓練
# app.build()

# ====== 等待 ======

# 取得最佳模型
# model = AutoMLab.best['fitted_model']

# 產生預測
# model.transform(pred_data_frame)

# ================= end of geneated code =================
"""
    yield text


@pytest.fixture
def valid_user_input_json(app):
    PROJECT_NAME = "FOOBAR"
    PRODUCT_NAME = "AML"
    LABLE_COLUMN = "my_label"
    NUM_GEN = 10
    ts = "2021-01-01T00:00:00.000Z"
    yield {
        "generated_timestamp": ts,
        "project_name": PROJECT_NAME,
        "training_data":
        "https://automlab.blob.core.windows.net/datasets/iris.csv",
        "test_data":
        "https://automlab.blob.core.windows.net/datasets/iris.csv",
        "is_random_split": True,
        "label_column": LABLE_COLUMN,
        "feature_columns": [],
        "excluded_feature_columns": ['customer_id'],
        "models_to_run": ["Logistic Regression", "Random Forest", "LightGBM", "GBT"],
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

def test_home_page_should_return_200(client):
    resp = client.get('/')
    assert resp.status_code == 200
    # assert response.data == b'Hello, World!'


# @pytest.mark.skip("not impl - wait for common feature implementation for DS")
def test_get_features_should_return_list(client):
    resp = client.post('/v1/user/login')
    assert resp.status_code == 200
    assert isinstance(resp.get_json()['features'], list)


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

def test_convert_model_names_should_return_valid_model_names(client, monkeypatch):
    # Arrange
    t = ['LightGBM']
    # Act
    model_names = convert_model_names(t)
    # Assert
    assert "lightgbm" in model_names

    t = ['Logistic Regression']
    # Act
    model_names = convert_model_names(t)
    # Assert
    assert "logistic_regression" in model_names


def test_valid_aml_input_should_generate_valid_source_code(
        client, monkeypatch, valid_user_input_json):
    # Arrange

    mock_json = valid_user_input_json

    mock_request_body = {
        'product': {
            'name': 'automlab',
            'version': 1
        },
        'action': 'code generation',
        'params': mock_json
    }

    # Act
    # generate the code snippet
    resp = client.post('/v1/automlab/code_snippet', json=mock_request_body)
    mock_json['models_to_run'] = convert_model_names(mock_request_body.get('params').get('models_to_run'))
    data_obj = AmlCodeData(mock_json)
    assert resp.get_json().get('result') == 'ok'
    snippet_id = resp.get_json().get('snippet_id')
    logger.info(f"code gen response={resp.get_json()}")
    assert snippet_id is not None

    resp2 = client.get('/v1/automlab/code_snippet/' + snippet_id )

    # Assert
    assert data_obj.get('generated_timestamp') is not None
    assert resp.status_code == 200
    assert data_obj.is_valid() == True, 'data_obj.is_valid() == True'
    result = resp.get_json()

    assert result['result'] == 'ok'
    file_name = result.get('snippet_id')
    snippet = result.get('code')
    logger.debug("\n" + snippet + "\n")
    assert snippet.find(f'ConfKey.MAX_GENERATION: 10') > 0
    assert snippet.find(f'threshold_auc = 0.91') > 0
    assert snippet.find(f'threshold_recall = 0.95') > 0
    assert snippet.find(f'threshold_f1 = 0.93') > 0
    assert snippet.find(f'threshold_precision = 0.94') > 0
    assert snippet.find(f'threshold_acc = 0.92') > 0
    assert file_name.startswith(f"AML-FOOBAR-")
    assert file_name.endswith(f".py")
    assert snippet.find("""['https://mmlspark.azureedge.net/0.18.1-rc1']""") > 0
    
    assert snippet.find("""['logistic_regression', 'random_forest', 'lightgbm', 'gradient_boosted_tree']""") > 0
    assert resp2.status_code == 200

    # check the snippet has been stored
    assert resp2.data.decode('utf-8') == snippet
    assert resp2.data.decode('utf-8').find(
        f'ConfKey.MAX_GENERATION: 10') > 0

def test_upload_valid_snippet_should_return_valid_json_object(client, monkeypatch, valid_snippet):
    # Arrange
    # create a mock text file to upload with
    # the content is the valid_snippet
    file_object = io.BytesIO(valid_snippet.encode('utf-8'))

    # Act
    # upload the file
    resp = client.post('/v1/automlab/code_snippet/upload', data={
        'file': (file_object, 'test.py')
    })

    # Assert

    assert resp.status_code == 200
    result = resp.get_json()
    param_map = result.get('params')
    assert param_map is not None
    assert param_map.get('DATASET_TRAINING') == "https://automlab.blob.core.windows.net/datasets/iris.csv"
    assert param_map.get('DATASET_TEST') == "https://automlab.blob.core.windows.net/datasets/iris.csv"
    assert param_map.get('SPLIT_TRAINING_DATA_AS_TEST') == True
    assert param_map.get('LABEL_COLUMN') == "LLLL"
    assert param_map.get('MODELS_TO_RUN') == "['logistic_regression', 'random_forest']"
    assert param_map.get('MAX_GENERATION') == 2
    assert param_map.get('TRAINING_TIMEOUT') is None
    # assert isinstance( param_map.get('TRAINING_TIMEOUT'), datetime.timedelta)
    assert param_map.get('MAX_CATEGORIES_THRESHOLD') == 10
    assert param_map.get('FEATURE_COLUMNS') == '[]'
    assert param_map.get('EXCLUDED_FEATURE_COLUMNS') == '[]'
    assert param_map.get('ENABLE_SMOTE') == False
    assert param_map.get('IS_AUTOVISUALIZATION') == False
    assert param_map.get('FAKE_PARAM') is None
    assert param_map.get("user_timeout") == "4hr"
    assert param_map.get("threshold_auc") == 0.1
    assert param_map.get("threshold_acc") == 0.2
    assert param_map.get("threshold_f1") == 0.3
    assert param_map.get("threshold_recall") == 0.5
    assert param_map.get("threshold_precision") == 0.4
    assert param_map.get("APP_NAME") == "foooooobar"
    assert param_map.get("mmlspark_version_string") == "0.18.1"
    assert param_map.get("mmlspark_repositories") == "['https://mmlspark.azureedge.net/0.18.1-rc1', 'http://1.2.3.4/mmlspark']"


def test_when_performance_threshold_specified_app_should_use_performance_approach(app, client, valid_user_input_json, monkeypatch):
    # Arrange
    valid_user_input_json['performance_threshold'] = {
        "auc": 0.1,
        "acc": 0.1,
        "f1": 0.1,
        "precision": 0.1,
        "recall": 0.1

    }

    # Act

    mock_request_body = {
        'product': {
            'name': 'automlab',
            'version': 1
        },
        'action': 'code generation',
        'params': valid_user_input_json
    }

    # Act
    # generate the code snippet
    resp = client.post('/v1/automlab/code_snippet', json=mock_request_body)

    # Assert

    assert resp.get_json().get('result') == 'ok'
    result = resp.get_json()

    assert result['code'].find('approach=build_approach_gen') < 0
    assert result['code'].find('approach=build_approach_perf') > 0

def test_when_performance_threshold_specified_app_should_use_performance_approach(app, client, valid_user_input_json, monkeypatch):
    # Arrange
    valid_user_input_json['performance_threshold'] = {
        "auc": 0,
        "acc": 0,
        "f1": 0,
        "precision": 0,
        "recall": 0

    }

    # Act

    mock_request_body = {
        'product': {
            'name': 'automlab',
            'version': 1
        },
        'action': 'code generation',
        'params': valid_user_input_json
    }

    # Act
    # generate the code snippet
    resp = client.post('/v1/automlab/code_snippet', json=mock_request_body)

    # Assert

    assert resp.get_json().get('result') == 'ok'
    result = resp.get_json()

    assert result['code'].find('approach=build_approach_gen') > 0
    assert result['code'].find('approach=build_approach_perf') < 0