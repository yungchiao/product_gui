import time
import pytest
import logging
from api.clients import DocFileNameBuilder, create_client
from api.datastudio import create_description

logger = logging.getLogger(__name__)

def test_default_client_should_be_created_by_factory_method():
    c = create_client({'foo': 'bar'})
    assert c is not None


def test_docApiClient_ensure_options_without_required_option_should_raise_exception(
):
    # Arrange
    c = create_client()
    c.host = "http://localhost:8080"
    c.product_name = "test_prodcut"
    # c.namespace = "foobar_ns"

    # Act
    with pytest.raises(Exception) as excinfo:
        c.ensure_options()

    # Assert
    assert "namespace is not set" in str(excinfo.value)


def test_docApiClient_ensure_options_without_product_name_should_be_ok(
):
    # Arrange
    c = create_client()
    c.host = "http://localhost:8080"
    # c.product_name = "test_prodcut"
    c.namespace = "foobar_ns"

    # Act
    c.ensure_options()

    # Assert
    assert c is not None


def test_docApiClient_ensure_options_without_required_option_should_raise_exception3(
):
    # Arrange
    c = create_client()
    # c.host = "http://localhost:8080"
    c.product_name = "test_prodcut"
    c.namespace = "foobar_ns"

    # Act
    with pytest.raises(Exception) as excinfo:
        c.ensure_options()

    # Assert
    assert "host is not set" in str(excinfo.value)


def test_docApiClient_ensure_options_with_required_options_should_return_successfully(
):
    # Arrange
    c = create_client()
    c.host = "http://localhost:8080"
    c.product_name = "test_prodcut"
    c.namespace = "foobar_ns"

    # Act
    c.ensure_options()

    # Assert
    assert c is not None


def test_file_name_build_should_build_file_name_correctly():
    # Arrange
    builder = DocFileNameBuilder()
    # Act
    file_name = builder.build("AML", "foobar", "py" )
    time.sleep(1)
    file_name2 = builder.build("AML", "foobar", "py" )

    # Assert
    assert file_name != file_name2, "timestamp should be different"
    assert file_name.startswith("AML-foobar-")
    assert file_name.endswith(".py")


def test_doc_object_should_have_default_uid():
    # Arrange
    from api.clients import Doc
    # Act
    doc = Doc("foo", 'bar')
    # Assert
    assert doc.id is not None

def test_doc_object_uid_should_not_collide():
    # Arrange
    from api.clients import Doc
    # Act
    doc = Doc( content="foo", description='bar')
    doc2 = Doc( content="foo", description='bar')
    # Assert
    assert doc.id != doc2.id

def test_doc_object_uid_can_sort(caplog):
    caplog.set_level(logging.INFO)
    # Arrange
    from api.clients import Doc
    # Act
    doc = Doc("foo", 'bar')
    # sleep 0.1 s
    time.sleep(0.1)
    doc2 = Doc("foo", 'bar')

    doc3 = Doc('foo', 'bar')
    # Assert
    logging.info("doc.ordered_id: %s, doc2.ordered_id: %s", doc.ordered_id, doc2.ordered_id)
    assert doc.ordered_id < doc2.ordered_id and doc2.ordered_id < doc3.ordered_id


def test_description_of_doc_should_follow_pattern():
    # Arrange
    notes = 'foobar foobar'
    project_name = 'AML'
    time = "2020-07-20T10_00_00"
    # Act
    value = create_description(project_name, notes, time)
    # Assert
    assert value == 'AML-foobar foobar-2020-07-20T10_00_00'

def test_description_of_doc_without_specific_timestamp_should_use_now_as_default():
    # Arrange
    notes = 'foobar foobar'
    product_name = 'AML'
    # Act
    value = create_description(product_name, notes)
    # create timestamp in ISO8601 format
    now = DocFileNameBuilder().timestamp()
    # Assert
    assert value == "AML-foobar foobar-{}".format(now)

def test_description_of_doc_must_have_project_name():
    # Arrange
    notes = 'foobar foobar'
    product_name = None
    # Act
    with pytest.raises(Exception) as excinfo:
        create_description(product_name, notes)
    # Assert
    assert "product_name is required" in str(excinfo.value)

def test_description_of_doc_must_have_description_text():
    # Arrange
    notes = None
    project_name = 'AML'
    # Act
    with pytest.raises(Exception) as excinfo:
        create_description(project_name, notes)
    # Assert
    assert "description is required" in str(excinfo.value)