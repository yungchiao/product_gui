from http.client import BAD_REQUEST
import json
import logging
import pytest
from werkzeug import Response

from tumblebug_api import create_tb_app
from api.config import Config
import os
import logging

logger = logging.getLogger(__name__)


@pytest.fixture
def app(caplog):
    caplog.set_level(logging.DEBUG)
    cfg = Config.from_env()
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "../static")
    template_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                                "../code_templates")
    logger.info(f"static_dir={static_dir}")
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    cfg.static_template_folder = template_dir

    app = create_tb_app(config=cfg)
    logger.info(f"app={app.blueprints}")
    app.secret_key = "2879714c436c2bac218846dcbf68164af3429e4a131bb913aa489a0f7ec4ec7e"

    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
    })

    yield app


@pytest.fixture
def client(app):
    return app.test_client()

@pytest.fixture
def app_ctx(app):
    with app.app_context() as ctx:
        yield ctx

# @pytest.fixture
# def runner(app):
#     return app.test_cli_runner()


def test_create_snippet_with_valid_data_should_return_200(client):

    # Arrange

    user_data = {
        "product": {
            "name": "tumblebug",
            "version": "1"
        },
        "action": "code generation",
        "params": {
            "project": "my_tb",
            "label_table_full_table_name": "vp_bank_tmp",
            "label_table_target_id_column_names": "customer_id",
            "label_table_time_column_name": "yyyymm",
            "label_table_label_column_name": "label1",
            "label_table_sampling_rate": 0.1,
            "label_table_positive_sampling_rate": 0.5,
            "feature_table_use_databases": "database2",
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
            "key_table_full_table_name": "vp_bank_tmp",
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
            "profiling_output_profile_db": "database1",
            "profiling_output_profile_table_suffix": "my_profiling_test",
            "model_output_path": ""
        }
    }


    # Act
    resp = client.post('/v1/tumblebug/code_snippet', json=user_data)

    # Assert
    assert resp.status_code == 200
    result = resp.get_json()
    assert result['code'] is not None
    assert result['result'] == 'ok'
    assert result['snippet_id'] is not None
    assert len(result['snippet_id']) > 0

    # the snippet should be cached and can be retrieved
    resp2 = client.get(f"/v1/tumblebug/code_snippet/{result['snippet_id']}")
    assert resp2.status_code == 200


def test_get_snippet_by_random_id_should_return_error(client):

    # Arrange
    
    # Act
    resp = client.get("/v1/tumblebug/code_snippet/_____")

    # Assert
    resp.status_code != 200


def test_get_code_snippet_with_valid_id_should_return_code_body(client, app, app_ctx, monkeypatch):

    # Arrange
    CODE = """blahblah"""
    UID = "UIDUID"
    CACHE = []
    CACHE.append( (UID, CODE) )
    import flask
    from flask import current_app
    # Act
    with app_ctx:
        monkeypatch.setattr(current_app, "internal_code_cache", CACHE)
        resp = client.get(f"/v1/tumblebug/code_snippet/{UID}")

    # Assert
    assert resp.status_code == 200
    assert resp.text == CODE

