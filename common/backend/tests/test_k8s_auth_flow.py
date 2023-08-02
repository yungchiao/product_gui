import logging
import pytest
from werkzeug import Response

logger = logging.getLogger(__name__)

def test_anonymous_request_with_k8s_client_should_raise_unauthorize_error(k8s_client):
    # Arrange
    # Act: request the k8s_client from the fixture.
    response:Response = k8s_client.post("/user/login")

    # Assert
    assert response.status_code == 401 # Unauthorized

def test_request_without_auth_should_return_ok(k8s_client):
    # Arrange
    # Act
    response = k8s_client.get("/healthz/readiness")

    # Assert
    assert response.status_code == 200

def test_request_without_valid_kubeflow_header_should_return_401(k8s_client):
    # Arrange
    # Act
    response = k8s_client.get("/") # Getting home page still needs auth.
    logger.info(f'response: {response}')
    # Assert
    assert response.status_code == 401

def test_request_with_valid_kubeflow_header_should_return_200(k8s_client):
    # Arrange
    # Act
    response:Response = k8s_client.get('/', headers={'kubeflow-userid': 'test-user'})
    data = response.get_data(True) # should be the content of index.html
    
    # Assert
    assert response.status == "200 OK"
    assert data.startswith('<html lang="en">')