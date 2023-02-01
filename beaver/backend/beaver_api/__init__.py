import os
from flask import Blueprint, Flask
import json

beaver_bp = Blueprint("beaver", __name__, url_prefix="beaver")

# server 是否連線特定的 k8s cluster 
K8S_ENALBED = os.getenv("K8S_ENALBED", "false").lower() == "true"
K8S_DOMAIN_NAME = os.getenv("K8S_DOMAIN_NAME")
K8S_NAMESPACE = os.getenv("K8S_NAMESPACE")
K8S_K8S_REFERENCE_IMAGE_STREAM = os.getenv("K8S_REFERENCE_IMAGE_STREAM")


@beaver_bp.route("/init_cluster_config", methods=["POST"])
def init_cluster_config():
    if K8S_ENALBED is False:
        return create_main_cluster_config()
    
    get_or_create_beaver_process()
    return create_main_cluster_config()
    # return { "domain": 'example.com', "namespace":'example_namespace', "referenceImageStream": 'xxx.com.'  }


@beaver_bp.route("/service_configs", methods=["POST"])
def service_config():
    if K8S_ENALBED is False:
        return get_default_service_configs()
    return create_service_configs(None)

@beaver_bp.route("/k8s_status")
def get_k8s_status():
    if K8S_ENALBED is False:
        return { "connected": False }
    return {"connected": get_k8s_connected() }

def get_or_create_beaver_process():
    pass


def create_main_cluster_config(**kwargs):
    return { "domain": K8S_DOMAIN_NAME, "namespace": K8S_NAMESPACE, "referenceImageStream": K8S_K8S_REFERENCE_IMAGE_STREAM }

def get_default_service_configs():
    map = get_file_tree_map(path="sample", is_content_filled=True)
    return json.dumps(map), 200

def create_service_configs(**kwargs):
    return { "file_tree": [], "file_contents": [] }


def get_k8s_connected():
    return False


def get_file_tree_map(path, record={}, is_content_filled=False):
    """
    {
        name:"{path}",
        children: [
            { 
                name: "foo",
                children: [ ... ]

            },
            {
                name: "bar",
                content: "FILE_CONENT" <-- its a file
            }
        ], <-- if exists, its directory
    }
    """
    
    current = None
    pathMap = {}
    for dirpath, dirnames, filenames in os.walk(path, True):
        if not current:
            record["name"] = dirpath
            record["full_path"] = dirpath
            if len(dirnames) > 0:
                record["children"] = []
            else:
                record["content"] = "FILE_CONTENT"
            pathMap[dirpath] = record
            current = record
        else:
            current = pathMap[dirpath]

        # print(f"{dirpath} | {dirnames} | {filenames}")
        # print(pathMap)

        if "children" in current:
            for dirname in dirnames:
                d = { "name": dirname, "children": [], "full_path": os.path.join(dirpath, dirname)}
                current.get("children").append(d)
                pathMap[d["full_path"]] = d
            for filename in filenames:
                f = { "name": filename, "content": "FILE_CONTENT", "full_path": os.path.join(dirpath, filename)}
                current.get("children").append( f)
                pathMap[f["full_path"]] = f
                if is_content_filled:
                    with open(f.get("full_path"), 'r') as fs:
                        f["content"] = fs.read()

    return record
        

