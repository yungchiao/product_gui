import datetime
import io
import json
import logging
import os
from flask import Response
import pytest
from api.config import Config

from tumblebug_api import create_tb_app as create_app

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
    monkeypatch.setattr('api.kubeflow.crud_backend.authn.get_username',
                        lambda: 'monkey_user')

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
    yield "tumblebug"


@pytest.fixture
def valid_tumblebug_params(monkeypatch):
    j = {
        "product": {
            "name": "tumblebug",
            "version": "1"
        },
        "action": "code generation",
        "params": {
            "project": "goodtb",
            "label_table_full_table_name": "vp_bank.table1",
            "label_table_target_id_column_names": "customer_id",
            "label_table_time_column_name": "yyyymm",
            "label_table_label_column_name": "label",
            "label_table_sampling_rate": 0.1,
            "label_table_positive_sampling_rate": 0.5,
            "feature_table_use_databases": "db1,db2",
            "feature_table_include_tables": "",
            "feature_table_exclude_tables": "",
            "feature_table_max_num_dataframes_per_selection": 7,
            "feature_table_column_filter_date_type_null_rate": 0.9,
            "feature_table_column_filter_time_type_null_rate": 0.9,
            "feature_table_column_filter_numerical_type_null_rate": 0.9,
            "feature_table_column_filter_boolean_type_null_rate": 0.9,
            "feature_table_column_filter_categorical_type_null_rate": 0.9,
            "feature_table_column_filter_categorical_type_distinct_count": 50,
            "feature_table_column_filter_categorical_type_distinct_rate": 0.5,
            "algorithm_min_su": 0.01,
            "key_table_full_table_name": "vp_bank.table1",
            "spark_env_resource_dynamical_allocation": True,
            "spark_env_num_cpu_core_for_driver": 2,
            "spark_env_num_ram_for_driver": "16g",
            "spark_env_num_cpu_core_for_executor": 5,
            "spark_env_num_ram_for_executor": "40g",
            "spark_env_num_executors": 6,
            "spark_env_master_url": "yarn",
            "profiling_use_profile_table": True,
            "profiling_reference_profile_tables": "",
            "profiling_table_prefix": "tb_profiling",
            "profiling_collect_new_profiles": True,
            "profiling_output_profile_db": "outputdb",
            "profiling_output_profile_table_suffix": "my_profiling_test",
            "model_output_path": ""
        }
    }
    yield j


def test_healthz_should_return_200(client):
    # Arrange
    # Act
    response: Response = client.get("/healthz")
    # Assert
    assert response.status_code == 200


def test_healthz_of_ds_intg_client_should_return_200(ds_client):
    # Arrange
    # Act
    response: Response = ds_client.get("/healthz")
    # Assert
    assert response.status_code == 200


def test_create_tb_doc_and_delete_should_succeed(ds_client,
                                                 valid_tumblebug_params,
                                                 monkeypatch, intg_host1,
                                                 intg_ns1, intg_product_name1):
    # Arrange
    monkeypatch.setattr('api.kubeflow.crud_backend.settings.DISABLE_AUTH',
                        True)
    # Act
    # fire code generation request
    response: Response = ds_client.post("v1/tumblebug/code_snippet",
                                        json=valid_tumblebug_params)
    assert response.status_code == 200
    # get the snippet id
    snippet_id = response.get_json()['snippet_id']
    snippet_content = response.get_json()['code']

    assert snippet_id is not None
    assert snippet_content is not None

    # patch the env vars to point to the real dev doc api
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)

    SNIPPET_DESCRIPTION = "test description(TB)"

    # secondly, call the save api to save the snippet
    URL = f'/v1/tumblebug/code_snippet/save'
    resp2: Response = ds_client.post(URL,
                                     json={
                                         'snippet_id': snippet_id,
                                         'description': SNIPPET_DESCRIPTION
                                     })

    # Assert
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


def test_ready_probe_should_return_200(ds_client):
    # Arrange
    # Act
    response: Response = ds_client.get("/ready")
    # Assert
    assert response.status_code == 200

def test_healthz_probe_should_return_200(ds_client):
    # Arrange
    # Act
    response: Response = ds_client.get("/healthz")
    # Assert
    assert response.status_code == 200
    