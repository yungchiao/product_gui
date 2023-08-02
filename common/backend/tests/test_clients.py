import time
import pytest

from api.clients import DocFileNameBuilder, create_client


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


def test_docApiClient_ensure_options_without_required_option_should_raise_exception2(
):
    # Arrange
    c = create_client()
    c.host = "http://localhost:8080"
    # c.product_name = "test_prodcut"
    c.namespace = "foobar_ns"

    # Act
    with pytest.raises(Exception) as excinfo:
        c.ensure_options()

    # Assert
    assert "product_name is not set" in str(excinfo.value)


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