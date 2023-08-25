import logging
from unittest.mock import Mock, PropertyMock, patch
import pytest
from werkzeug import Response

from api.clients import DocClient, create_client

logger = logging.getLogger(__name__)

@pytest.fixture
def doc_api_client(app) -> DocClient:
    """Return a brand new DocApiClient instance every time.
    NOTE: To cache this instance is not a good practice to me. Please do not do it."""
    doc_api_client = create_client({
        'host': 'http://localhost:8080',
        'product_name': 'test_product',
        'namespace': 'test_namespace',
    })

    yield doc_api_client

def test_request_auth_anonymous_should_pass(client):
    
    response:Response = client.post("v1/user/anonymous_login")
    o = response.get_json()
    
    # assert o['is_authenticated'] == False
    assert 'user_id' not in o
    assert o.get('result') == 'ok'

    assert response.status_code == 200


def test_docApiClient_info_should_return_successfully(doc_api_client):
    # Arrange
    with patch(f'api.clients.DocApiClient.endpoints', new_callable=PropertyMock) as mock_endpoints:
        mock_endpoints.return_value = {'healthz': 'https://www.google.com'}
        # Act
        response = doc_api_client.get_healthz()

    # Assert
    assert response is True


def test_docApiClient_info_should_raise_error(doc_api_client):
    # Arrange
    with patch(f'api.clients.DocApiClient.endpoints', new_callable=PropertyMock) as mock_endpoints:
        mock_endpoints.return_value = {'info': 'http://foobar'}
        # Act
        # Assert
        with pytest.raises(Exception) as excinfo:
            doc_api_client.get_info()



def test_list_user_data_with_random_url_should_raise_exception(doc_api_client):
    """DocApiClient must be used to finish the request"""
    
    # Arrange
    with patch(f'api.clients.DocApiClient.endpoints', new_callable=PropertyMock) as mock_endpoints:
        mock_endpoints.return_value = {'list': 'http://foobar'}
        # Act
        with pytest.raises(Exception) as excinfo:
            # Assert
            doc_api_client.list()


def test_list_user_data_should_be_made_by_make_list_result(doc_api_client):
    # Arrange
    # mock a requests.Response object
    mock_resp = Mock(spec=Response)
    mock_resp.status_code = 200
    mock_resp.ok = True
    mock_resp.json.return_value = {
        'result': 'ok',
        'items': [
            {
                'id': '1',
                'name': 'test',
            },
            {
                'id': '2',
                'name': 'test2'
            }
        ]
    }


    assert len(mock_resp.json().get('items')) == 2
    # Act
    doc_collection = doc_api_client.make_list_result(mock_resp)

    # Assert
    assert len( doc_collection ) == 2
    assert doc_collection[0].content['id'] == '1'
    # assert len( doc_collection[1].id ) > 1  # should be a short uid which has length 

def test_list_user_data_but_server_return_error_should_raise_exception(doc_api_client):
    # Arrange
    # make a mock response object whihc status code is 500
    mock_resp = Mock(spec=Response)
    mock_resp.status_code = 500
    mock_resp.ok = False
    mock_resp.json.return_value = None

    # Act
    # call `make_list_result` of the doc_api_client and pass the mock response object above.

    with pytest.raises(Exception) as excinfo:
        doc_api_client.make_list_result(mock_resp)

        # Assert
        assert '500' in str(excinfo.value)


def test_docApiClient_get_file_return_file_from_valid_params(doc_api_client, monkeypatch):
    """DocApiClient must be used to finish the request"""

    # Arrange
    # pass namespace(username) to the client object
    # mock a requests.Response object
    from requests import Response as RSP
    import requests
    mock_resp = Mock(spec=RSP)
    mock_resp.status_code = 200
    mock_resp.ok = True
    
    # mock response, returning a file object
    FAKE_BYTES = [b'helloworld', b'line2', b'line3']
    # monkeypatch.setattr(mock_resp, 'iter_content', lambda chunk_size: [b'helloworld'])
    monkeypatch.setattr(mock_resp, 'content', FAKE_BYTES)
    # internally we use Requests, so patch it to return the mock response
    monkeypatch.setattr(requests, 'get', lambda url, **kwargs: mock_resp)

    mock_resp.headers = {
        'Content-Disposition': 'attachment; filename="test.txt"'
    }


    # Act
    # call `get_doc` method of the doc_api_client
    doc = doc_api_client.get_doc({'filename': 'test.txt'})

    # Assert
    assert doc is not None
    # line = mock_resp.iter_content(1)
    # assert line == [b'helloworld']
    # print(type(doc.content))
    assert doc.content[0] == b'helloworld'
    assert doc.content[1] == b'line2'


def test_docApiClient_create_doc_successfully_should_return_true(doc_api_client, monkeypatch):
    # Arrange
    # monkeypatch Requests.post method to return a OK response.
    import requests
    monkeypatch.setattr(requests, 'post', lambda url, **kwargs: Mock(spec=Response, status_code=200, ok=True))

    # Act
    # call `create` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    result = doc_api_client.create(doc)
    # Assert
    assert result is True


def test_docApiClient_create_doc_failed_should_raise_exception(doc_api_client, monkeypatch):
    # Arrange
    # monkeypatch Requests.post method to return a OK response.
    import requests
    monkeypatch.setattr(requests, 'post', lambda url, **kwargs: Mock(spec=Response, status_code=500, ok=False))

    # Act
    # call `create` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    with pytest.raises(Exception) as excinfo:
        doc_api_client.create(doc)
        # Assert
        assert '500' in str(excinfo.value)

def test_docApiClient_create_doc_with_file_object_should_succeed(doc_api_client, monkeypatch):
    # Arrange
    # monkeypatch Requests.post method to return a OK response.
    import requests
    monkeypatch.setattr(requests, 'post', lambda url, **kwargs: Mock(spec=Response, status_code=200, ok=True))

    # Act
    # call `create` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    result = doc_api_client.create(doc)
    # Assert
    assert result is True


def test_docApiClient_update_doc_successfully_should_return_true(doc_api_client, monkeypatch):

    # Arrange
    # monkeypatch Requests.post method to return a OK response.
    import requests
    monkeypatch.setattr(requests, 'post', lambda url, **kwargs: Mock(spec=Response, status_code=200, ok=True))

    # Act
    # call `update` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    result = doc_api_client.update(doc)

    # Assert
    assert result is True

    

def test_docApiClient_update_doc_failed_should_raise_exception(doc_api_client, monkeypatch):
    import requests
    monkeypatch.setattr(requests, 'post', lambda url, **kwargs: Mock(spec=Response, status_code=500, ok=False))

    # Act
    # call `update` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    with pytest.raises(Exception) as excinfo:
        # Assert
        doc_api_client.update(doc)

    

def test_docApiClient_delete_doc_successfully_should_return_true(doc_api_client, monkeypatch):
    # Arrange
    # monkeypatch Requests.delete method to return a OK response.
    import requests
    monkeypatch.setattr(requests, 'delete', lambda url, **kwargs: Mock(spec=Response, status_code=200, ok=True))

    # Act
    # call `delete` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    result = doc_api_client.delete(doc)

    # Assert
    assert result is True


def test_docApiClient_delete_doc_failed_should_raise_exception(doc_api_client, monkeypatch):
    # Arrange
    # monkeypatch Requests.delete method to return a Error response.
    import requests
    monkeypatch.setattr(requests, 'delete', lambda url, **kwargs: Mock(spec=Response, status_code=500, ok=False))

    # Act
    # call `delete` method of the doc_api_client
    from api.clients import Doc as D
    doc = D({'filename': 'test.txt', 'content': b'helloworld'})
    with pytest.raises(Exception) as excinfo:
        # Assert
        doc_api_client.delete(doc)
        assert '500' in str(excinfo.value)
        
