import io
import json
from beaver_api import create_beaver_app
import pytest

import logging
import os
from api.config import Config

logger = logging.getLogger(__name__)


@pytest.fixture
def app(caplog, monkeypatch):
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
    app = create_beaver_app(config=cfg)
    app.config.update({
        'TESTING': True,
        # 'static_folder': 'static',
    })
    # other setup tasks
    yield app
    # clean up tasks

@pytest.fixture
def client(app, monkeypatch):
    monkeypatch.setattr("beaver_api.K8S_DOMAIN_NAME", "test_domain")
    monkeypatch.setattr("beaver_api.K8S_NAMESPACE", "test_ns")
    monkeypatch.setattr("beaver_api.K8S_K8S_REFERENCE_IMAGE_STREAM", "test_ref_image_stream")
    monkeypatch.setattr("beaver_api.K8S_IMAGE_PULL_SECRETS", "S1,S2")
    yield app.test_client()

@pytest.fixture
def valid_service_params(app):
    raw = """
{"domain": "foobar", "namespace":"barbar", "referenceImageStream": "mstream.com:2222",
"imagePullSecrets": "secret1,secret2"}
"""
    return json.loads(raw)


@pytest.mark.skip("not implemented")
def test_home_should_return_200(client):
    # Arrange
    # Act
    # Assert
    assert client.get('/').status_code == 200



def test_get_beaver_keywords_should_return_correct_result(client):
    # Arrange
    url = f"/v1/beaver/keywords"

    # Act
    resp = client.get(url)

    # Assert
    assert resp.status_code == 200

def test_get_k8s_status_should_return_false(client):
    """for now it should return false, because we don't have this feature enabled yet"""
    # Arrange
    url = f"/v1/beaver/k8s_status"

    # Act
    resp = client.get(url)

    # Assert
    assert resp.status_code == 200
    assert resp.get_json() == {"connected": False}

def test_init_cluster_config_should_return_main_config_bag(client, monkeypatch):
    # Arrange
    url = f"/v1/beaver/init_cluster_config"

    # Act
    resp = client.post(url)

    # Assert
    assert resp.status_code == 200
    assert resp.get_json() == { "domain": "test_domain", 
                 "namespace": "test_ns", 
                 "referenceImageStream": "test_ref_image_stream",
                  "imagePullSecrets": "S1,S2" }
    
from werkzeug.test import TestResponse

def test_init_service_configs_with_valid_params_should_return_complete_service_config_tree(client, monkeypatch, valid_service_params):
    # Arrange
    url = f"/v1/beaver/init_service_configs"
    
    # Act
    resp:TestResponse = client.post(url, json=valid_service_params)

    # Assert
    assert resp.status_code == 200
    content = resp.get_json(force=True)
    assert content is not None
    assert 'name' in content
    assert 'children' in content


def test_image_pull_secrets_number_should_be_the_same_as_default(client, monkeypatch, valid_service_params):
    # Arrange
    url = f"/v1/beaver/init_service_configs"
    monkeypatch.setattr("beaver_api.K8S_IMAGE_PULL_SECRETS", "ONLY_ONE")

    
    # Act
    # Assert
    # expect a ValueError to be raised
    with pytest.raises(ValueError) as verror:
        resp:TestResponse = client.post(url, json=valid_service_params)
