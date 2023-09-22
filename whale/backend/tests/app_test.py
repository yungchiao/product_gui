import io
import json
import zipfile
import pytest

import logging
import os
from api.config import Config
from whale_api import create_whale_app

logger = logging.getLogger(__name__)


@pytest.fixture
def app(caplog):
    caplog.set_level(logging.DEBUG)
    # use the real 'static' folder
    static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                              "../static")
    template_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)),
                                "../code_templates")

    #     static_dir = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    cfg.static_template_folder = os.path.join(static_dir, "config_templates")

    logger.info(f"static_dir={static_dir}")
    app = create_whale_app(config=cfg)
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
    cfg = Config.from_env()
    cfg.static_folder = static_dir
    cfg.static_template_folder = os.path.join(static_dir, "config_templates")

    app = create_whale_app(config=cfg)

    logger.info(f"app={app.blueprints}")
    app.secret_key = "whale421ac430386f58c0165801dd5339d9b32e904f3f00b3e6ef65555987d4104d62"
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
def valid_whale_config_text(app):
    text = """{
    "event_name":"fooo",
    "sources": [
        {
            "name": "source1",
            "source_type": "kafka",
            "source_info": {
                "kafka_connect_info": {
                    "main_options": {
                        "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                        "topic": "jerry_json",
                        "startingOffsets": "earliest"
                    },
                    "extra_options": {
                        "maxOffsetsPerTrigger": 1000
                    }
                },
                "kafka_source_format": {
                    "data_type": "json",
                    "data_format": "",
                    "replacement_rules": {
                        "enable": true,
                        "rules": [
                            [],
                            []
                        ]
                    }
                }
            },
            "checker": {
                "event_time_delay": {
                    "enable": true,
                    "//_default_handle": "是否開啟自動刪除遲到資料機制, true or false",
                    "default_handle": false,
                    "//_colname": "event time 欄位名稱",
                    "colname": "event_time",
                    "//_type": "event time 欄位型態, 'string' or 'unixtime'",
                    "type": "string",
                    "//_format": "如果 type 是 'string' 則需填 format, 'unixtime'則不需填, format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
                    "format": "yyyy-MM-dd HH:mm:ss",
                    "//_threshold": "event time 和 ingestion time 差距應在幾秒內, 為 int type",
                    "threshold": 60
                },
                "//_json_parse_all_null": "當 source 來源為 json, parse 後檢查是否所有欄位值皆為 null, 並將所有欄位為 null 的該筆資料寫出至指定的 kafka topic 中",
                "json_parse_all_null": {
                    "//_enable": "是否啟用 json_parse_all_null, true or false",
                    "enable": true,
                    "//_main_options": "格式有誤資料寫出 kafka 必填參數, 'kafka.bootstrap.servers', 'checkpointLocation', 'topic', 可參考一下自行替換值",
                    "main_options": {
                        "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                        "//_checkpointLocation": "error data 需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
                        "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/json_error",
                        "//_topic": "需指定寫入的 kafka topic",
                        "topic": "json_error"
                    },
                    "//_extra_options": "格式有誤資料寫出 kafka 額外要加入的參數",
                    "extra_options": {},
                    "//_stop_process": "如遇到錯誤格式資料時是否中斷 process, true or false",
                    "stop_process": true
                }
            },
            "extra_features": {
                "//_add_start_time": "新增一欄位: 當下開始處理時間",
                "add_start_time": {
                    "//_enable": "是否啟用 add_start_time, true or false",
                    "enable": true,
                    "//_format": "format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
                    "format": "yyyy-MM-dd HH:mm:ss",
                    "//_colname": "欄位名稱",
                    "colname": "start_time"
                },
                "//_hash_tag": "使用特定欄位值合併再一起進行 MD5 hash",
                "hash_tag": {
                    "//_enable": "是否啟用 hash_tag, true or false",
                    "enable": true,
                    "//_use_columns": "使用哪些欄位做 md5 hash, 需使用全部欄位則填空 list [], 可參考以下做修改",
                    "use_columns": [
                        "a",
                        "b"
                    ],
                    "//_colname": "命名此欄位名稱",
                    "colname": "hash_col"
                }
            }
        }
    ],
    "sinks": [
        {
            "name": "sink1",
            "sink_type": "kafka",
            "sink_info": {
                "//_data_type": "寫入格式, 'json' or 'csv' ",
                "data_type": "json",
                "//_output_mode": "資料寫入模式, 'append','update','complete' ",
                "output_mode": "append",
                "//_main_options": "主要 output option, 當 destination 為kafka時, 'kafka.bootstrap.servers','checkpointLocation','topic'為必填 ",
                "main_options": {
                    "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                    "//_checkpointLocation": "sink 端需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
                    "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_json_dest1",
                    "//_topic": "寫入的 kafka topic",
                    "topic": "kafka_json_dest1"
                },
                "//_extra_options": "寫入 kafka 額外要加入的參數",
                "extra_options": {},
                "//_batch_period": "整個 streaming process trigger 頻率, 0 = ASAP, 1 = 1 秒, 2 = 2 秒, 以此類推, 此值型態為 int",
                "batch_period": 0
            }
        }
    ]
}
"""
    return text

@pytest.fixture
def invalid_whale_config_text(app):
    """fake data that has a missing field: event_name"""
    text = """{
    "sources": [
        {
            "name": "source1",
            "source_type": "kafka",
            "source_info": {
                "kafka_connect_info": {
                    "main_options": {
                        "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                        "topic": "jerry_json",
                        "startingOffsets": "earliest"
                    },
                    "extra_options": {
                        "maxOffsetsPerTrigger": 1000
                    }
                },
                "kafka_source_format": {
                    "data_type": "json",
                    "data_format": "",
                    "replacement_rules": {
                        "enable": true,
                        "rules": [
                            [],
                            []
                        ]
                    }
                }
            },
            "checker": {
                "event_time_delay": {
                    "enable": true,
                    "//_default_handle": "是否開啟自動刪除遲到資料機制, true or false",
                    "default_handle": false,
                    "//_colname": "event time 欄位名稱",
                    "colname": "event_time",
                    "//_type": "event time 欄位型態, 'string' or 'unixtime'",
                    "type": "string",
                    "//_format": "如果 type 是 'string' 則需填 format, 'unixtime'則不需填, format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
                    "format": "yyyy-MM-dd HH:mm:ss",
                    "//_threshold": "event time 和 ingestion time 差距應在幾秒內, 為 int type",
                    "threshold": 60
                },
                "//_json_parse_all_null": "當 source 來源為 json, parse 後檢查是否所有欄位值皆為 null, 並將所有欄位為 null 的該筆資料寫出至指定的 kafka topic 中",
                "json_parse_all_null": {
                    "//_enable": "是否啟用 json_parse_all_null, true or false",
                    "enable": true,
                    "//_main_options": "格式有誤資料寫出 kafka 必填參數, 'kafka.bootstrap.servers', 'checkpointLocation', 'topic', 可參考一下自行替換值",
                    "main_options": {
                        "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                        "//_checkpointLocation": "error data 需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
                        "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/json_error",
                        "//_topic": "需指定寫入的 kafka topic",
                        "topic": "json_error"
                    },
                    "//_extra_options": "格式有誤資料寫出 kafka 額外要加入的參數",
                    "extra_options": {},
                    "//_stop_process": "如遇到錯誤格式資料時是否中斷 process, true or false",
                    "stop_process": true
                }
            },
            "extra_features": {
                "//_add_start_time": "新增一欄位: 當下開始處理時間",
                "add_start_time": {
                    "//_enable": "是否啟用 add_start_time, true or false",
                    "enable": true,
                    "//_format": "format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
                    "format": "yyyy-MM-dd HH:mm:ss",
                    "//_colname": "欄位名稱",
                    "colname": "start_time"
                },
                "//_hash_tag": "使用特定欄位值合併再一起進行 MD5 hash",
                "hash_tag": {
                    "//_enable": "是否啟用 hash_tag, true or false",
                    "enable": true,
                    "//_use_columns": "使用哪些欄位做 md5 hash, 需使用全部欄位則填空 list [], 可參考以下做修改",
                    "use_columns": [
                        "a",
                        "b"
                    ],
                    "//_colname": "命名此欄位名稱",
                    "colname": "hash_col"
                }
            }
        }
    ],
    "sinks": [
        {
            "name": "sink1",
            "sink_type": "kafka",
            "sink_info": {
                "//_data_type": "寫入格式, 'json' or 'csv' ",
                "data_type": "json",
                "//_output_mode": "資料寫入模式, 'append','update','complete' ",
                "output_mode": "append",
                "//_main_options": "主要 output option, 當 destination 為kafka時, 'kafka.bootstrap.servers','checkpointLocation','topic'為必填 ",
                "main_options": {
                    "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                    "//_checkpointLocation": "sink 端需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
                    "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_json_dest1",
                    "//_topic": "寫入的 kafka topic",
                    "topic": "kafka_json_dest1"
                },
                "//_extra_options": "寫入 kafka 額外要加入的參數",
                "extra_options": {},
                "//_batch_period": "整個 streaming process trigger 頻率, 0 = ASAP, 1 = 1 秒, 2 = 2 秒, 以此類推, 此值型態為 int",
                "batch_period": 0
            }
        }
    ]
}
"""
    return text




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
    yield "whale"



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

def test_get_template_with_invalid_args_should_return_error(client, app):
    # Arrange
    # Act
    resp = client.get('/v1/whale/template')

    # Assert
    assert resp.status_code == 200
    assert resp.json['result'] == 'failed'


def test_get_template_with_valid_args_should_return_template_content(client):
    # Arrange
    url = f'/v1/whale/template?config_type=source&impl_type=kafka_cdc_json'
    # Act
    resp = client.get(url)
    # Assert
    assert resp.status_code == 200
    result = resp.get_json()
    assert result.get('result') == 'ok'
    logger.info(result.get('content'))
    assert result.get('content').get('checker') is not None
    assert result.get('content').get('source_info').get(
        'kafka_connect_info').get('main_options').get('topic') == 'jerry_json'

def test_generate_code_with_valid_args_should_return_proper_python_code(client, valid_whale_config_text):
    # Arrange
    url = f'/v1/whale/generate_code'
    
    data = json.loads(valid_whale_config_text)
    # Act
    resp = client.post(url, json=data)
    # Assert
    assert resp.status_code == 200
    result = resp.get_json()
    assert result.get('result') == 'ok'
    code_snippet = result.get('content')
    assert code_snippet is not None
    logger.debug(code_snippet)
    assert 'ConfigMerger("whale_configs").run("fooo")' in code_snippet
    assert 'source1' in code_snippet
    assert 'sink1' in code_snippet


def test_generate_whale_config_pkg_with_valid_params_should_return_valid_zip_file(client, valid_whale_config_text):
    # Arrange
    data = json.loads(valid_whale_config_text)
    NAME = "fooo"

    # Act
    resp = client.post('/v1/whale/generate', json=data)


    # Assert
    assert resp.status_code == 200
    assert resp.headers['Content-Type'] == 'application/zip'
    assert resp.is_json is False
    
    # assert resp is a valid zip file
    zip_file = zipfile.ZipFile(io.BytesIO(resp.data))
    assert zip_file.testzip() is None
    
    # assert resp.headers['Content-Disposition'] == f'attachment; filename={NAME}.zip'
    assert NAME in resp.headers['Content-Disposition']


def test_generate_code_with_invalid_args_should_return_400(client, invalid_whale_config_text):
    # Arrange
    url = f'/v1/whale/generate_code'
    data = json.loads(invalid_whale_config_text)
    # Act
    resp = client.post(url, json=data)
    # Assert
    assert resp.status_code == 400


def test_healthz_probe_should_return_200(ds_client):
    # Arrange
    # Act
    response = ds_client.get("/healthz")
    # Assert
    assert response.status_code == 200

def test_ready_probe_should_return_200(ds_client):
    # Arrange
    # Act
    response = ds_client.get("/ready")
    # Assert
    assert response.status_code == 200
