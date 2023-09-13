

from api.clients import DocFileNameBuilder
from whale_api.code_gen import find_event_name_from_file_name


def test_find_event_name_from_zip_archive_should_return_event_name():
    """Test that find_event_name_from_zip_archive() returns the event name
    from the zip archive.
    """

    # Arrange
    builder = DocFileNameBuilder()
    expected = 'test_event'
    name = builder.build('WHL', expected, 'zip')

    # Act
    actual = find_event_name_from_file_name(name)

    # Assert
    assert actual == expected


def test_find_event_name_with_wrong_product_name_should_return_none():
    """Test that find_event_name_from_zip_archive() returns None
    when the product name is wrong.
    """

    # Arrange
    builder = DocFileNameBuilder()
    name = builder.build('WRONG', 'test_event', 'zip')

    # Act
    actual = find_event_name_from_file_name(name)

    # Assert
    assert actual is None