import logging
import os
from unittest import mock

import pytest

from api.clients import Doc, DocApiClient, DocFileNameBuilder, create_client
from api.datastudio import DataStudioUserDoc, DocContent
from api.datastudio import DataStudioDocClient



@pytest.fixture
def intg_host1(app, caplog):
    yield "http://data-studio-api-server-kubeflow.apps-crc.testing"


@pytest.fixture
def intg_ns1(app):
    yield "demo"


@pytest.fixture
def intg_product_name1(app):
    yield "aml"


@pytest.fixture
def valid_doc_client(monkeypatch, intg_host1, intg_ns1, intg_product_name1):
    # monkeypatch.setenv("DOC_API_HOST", intg_host1)
    # monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    # monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    client = create_client({
        "host": intg_host1,
        "product_name": intg_product_name1,
        "namespace": intg_ns1
    })
    client.timeout = 5
    yield client

@pytest.fixture
def valid_ds_doc_client(monkeypatch, intg_host1, intg_ns1, intg_product_name1, caplog):
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    from api.datastudio import create_client as create_client_ds
    client = create_client_ds({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": os.getenv("DOC_API_NAMESPACE")
    })
    client.timeout = 2
    yield client


def test_get_valid_client_by_env_vars_should_return_concret_client(
        monkeypatch, intg_host1, intg_ns1, intg_product_name1):

    # Arrange
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    client = create_client({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": os.getenv("DOC_API_NAMESPACE")
    })

    # Act
    client.ensure_options()

    # Assert
    assert isinstance(client, DocApiClient)


def test_valid_client_get_healthz_should_return_successfully(
        valid_ds_doc_client: DocApiClient, monkeypatch):
    # Arrange

    # call the actual dev API

    # Act
    ok = valid_ds_doc_client.get_healthz()

    # Assert
    assert ok is True


def test_valid_client_get_list_of_doc_should_return_successfully(
        valid_ds_doc_client: DocApiClient, monkeypatch):
    # Arrange
    
    # Action
    docs = valid_ds_doc_client.list()

    # Assert
    assert len(docs) != 0


def test_valid_client_get_one_doc_from_list_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch):
    # Arrange
    # get the list first

    docs = valid_ds_doc_client.list()
    # get the first doc
    first = docs[0]

    # Act
    # Assert
    assert isinstance(first, Doc)
    assert isinstance(first, DataStudioUserDoc)
    content:DocContent = first.content
    assert content is not None
    assert content.config_map.id is not None
    assert content.pod_default is not None
    


def test_valid_client_get_one_doc_details_from_list_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch):
    # Arrange
    # get the list first

    docs = valid_ds_doc_client.list()
    # get the first doc
    first = docs[0]

    # Act

    details = valid_ds_doc_client.get_doc(first.content.pod_default.id)
    # Assert
    assert isinstance(details, Doc)
    assert isinstance(details, DataStudioUserDoc)
    content:DocContent = details.content
    assert content is not None
    assert content.config_map.id is not None
    assert content.pod_default is not None
    # assert the byte data of config_map(file content)
    assert content.config_map.file is not None


def test_valid_client_create_doc_from_local_text_file_and_delete_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch, intg_host1, intg_ns1, intg_product_name1):
    # Arrange
    # create a DataStudioUserDoc for testing, using DataStudioUserDoc.from_dict()
    temp_file_name = DocFileNameBuilder().build(intg_product_name1, intg_ns1, "py")
    doc = DataStudioUserDoc.from_dict({
        'namespace': intg_ns1,
        'product_name': intg_product_name1,
        'file_name': temp_file_name,
        'file': b'helloworld',
        'description': 'test doc',
        'labels': {},
        'mountPath': "/home/jovyan/automlab/"+temp_file_name,
    })

    # call client  to create a doc from the DataStudioUserDoc object.
    resp = valid_ds_doc_client.create(doc)

    # Assert
    assert resp is not None
    assert resp.id is not None
    assert resp.description  == doc.description
    assert resp.id == doc.id
    assert resp.content.config_map.file_name == doc.content.config_map.file_name


    # call client to delete the doc that just created
    resp3 = valid_ds_doc_client.delete(doc)

    assert resp3 is True, 'should delete successfully'


    # call client to get the doc that just deleted, should return None

    resp4 = valid_ds_doc_client.get_doc(doc.id)

    assert resp4 is None, "should return none(not found)"
    