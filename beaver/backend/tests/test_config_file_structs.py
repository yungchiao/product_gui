import pytest
import os
from beaver_api import get_file_tree_map
import logging

logger = logging.getLogger(__name__)

def test_file_tree_construction(caplog):
    caplog.set_level(logging.DEBUG)
    target = "sample"
    o = get_file_tree_map(target, is_content_filled=True)
    # logger.debug(o)
    assert o.get("name") == target
    assert o.get("children")[0]["name"] == ".mcctl"
    assert o.get("children")[1]["name"] == "apps"
    assert o.get("content") is None
    assert len(o.get("children")) == 5
    assert len(o.get("children")[1].get("children")) == 4
    # print(o)

def test_file_tree_to_json():
    target = "sample"
    o = get_file_tree_map(target, is_content_filled=True)
    import json
    j = json.dumps(o)
    # print(f"output json = \n ${j}")
    assert j