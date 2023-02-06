import pytest
import os
from beaver_api import get_file_tree_map
import logging

logger = logging.getLogger(__name__)

def test_file_tree_construction(caplog):
    target = "sample"
    o = get_file_tree_map(target, is_content_filled=True)
    # logger.debug(o)
    assert o.get("name") == target
    assert o.get("children")[0]["name"] == "apps"
    assert o.get("content") is None
    assert o.get("children")[2]["content"] is not None
    assert o.get("children")[2]["content"] != "FILE_CONTENT"
    logger.debug(o.get("children")[2]["content"][:200] + "...(skipped)\n")
    # print(o.get("children")[3]["content"])

    """ SAMPLE data
    sample/['apps', 'services']/['logs', 'cluster-config.yaml']
    sample/apps/['grafana', 'beaver-role', 'hadoop', 'prometheus']/[]
    sample/apps/grafana/['overlays', 'base']/[]
    sample/apps/grafana/overlays/[]/['kustomization.yaml']
    sample/apps/grafana/base/[]/['grafana-service.yaml', 'grafana-deployment.yaml', 'kustomization.yaml', 'grafana-route.yaml', 'grafana-provision-dashboard-configmap.yaml']
    sample/apps/beaver-role/['overlays', 'base']/[]
    """
    assert len(o.get("children")) == 3
    assert len(o.get("children")[1].get("children")) == 6
    # print(o)

def test_file_tree_to_json():
    target = "sample"
    o = get_file_tree_map(target, is_content_filled=True)
    import json
    j = json.dumps(o)
    # print(f"output json = \n ${j}")
    assert j