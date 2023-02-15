import os
from flask import Blueprint, Flask, current_app, g, session, request
import json
import subprocess
import logging
import secrets
import yaml
from werkzeug.utils import secure_filename
from pathlib import Path
import zipfile
import time


# server 是否連線特定的 k8s cluster 
FAKE_SLEEP_TIME = int( os.getenv("FAKE_SLEEP_TIME", 0) )
K8S_ENALBED = os.getenv("K8S_ENALBED", "false").lower() == "true"
K8S_DOMAIN_NAME = os.getenv("K8S_DOMAIN_NAME")
K8S_NAMESPACE = os.getenv("K8S_NAMESPACE")
K8S_K8S_REFERENCE_IMAGE_STREAM = os.getenv("K8S_REFERENCE_IMAGE_STREAM")
WORKSPACE_DIRNAME = "workspaces"
MAIN_CLUSTER_CONF_NAME = "cluster-config.yaml"
LOG_FORMAT = "%(asctime)s | %(name)s | %(levelname)s | %(message)s"

logging.basicConfig(format=LOG_FORMAT, level=logging.getLevelName(os.getenv("LOG_LEVEL", "INFO")))
logger = logging.getLogger(__name__)
beaver_bp = Blueprint("beaver", __name__, url_prefix="beaver")

def get_ignore_file():
    """gets a list of files or directory names which should be ignored when walk through config files."""
    with open( os.path.join( os.path.dirname(__file__), './ignore.txt') , "r") as file:
        return file.read().splitlines()
    
IGNORED_SYSTEM_FILES = get_ignore_file()

def get_custom_keywords():
    """gets a list of keywords in Beaver domain."""
    with open(os.path.join( os.path.dirname(__file__), './beaver_keywords.txt'), "r") as file:
        return file.read().splitlines()


@beaver_bp.route("/keywords", methods=["GET"])
def beaver_keywords():
    return { "keywords":  get_custom_keywords() } , 200

@beaver_bp.route("/init_cluster_config", methods=["POST"])
def init_cluster_config():
    if K8S_ENALBED is True:
        main_conf = get_or_create_beaver_process()
        if main_conf is None:
            return {"result":"failed", "reason":"can not connect k8s"}
        logger.debug("a new cluster-config.yaml(template) created.")
        logger.debug("-" * 20)
        logger.debug(main_conf[:100])
        logger.debug("-" * 20)
        return create_main_cluster_config(main_config=main_conf)
    else:
        time.sleep(FAKE_SLEEP_TIME)
        return create_main_cluster_config()


@beaver_bp.route("/init_service_configs", methods=["POST"])
def init_service_configs_by_json():
    """用 JSON 帶參數去建構完整的 cluster config set.
    (目前只支援三個參數)
    """
    if K8S_ENALBED is False:
        time.sleep(FAKE_SLEEP_TIME)
        return get_default_service_configs(**request.get_json())
    
    cluster_config: dict = request.get_json()
    is_hadoop_enabled = cluster_config["is_hadoop_enabled"]
    is_prometheus_enabled = cluster_config["is_prometheus_enabled"]
    is_grafana_enabled = cluster_config["is_grafana_enabled"]
    domain_name = cluster_config["domain"]
    namespace = cluster_config["namespace"]
    ref_img_repo = cluster_config["referenceImageStream"]
    logger.debug(f"is_hadoop_enabled={is_hadoop_enabled}, is_prometheus_enabled={is_prometheus_enabled}, is_grafana_enabled={is_grafana_enabled}")
    logger.debug(f"domain_name={domain_name}, namespace={namespace}, ref_img_repo={ref_img_repo}")
    with open("sample/cluster-config.yaml", "r") as template:
        conf = yaml.safe_load( template.read() )
        conf["HADOOP"]["enable"] = is_hadoop_enabled
        conf["PROMETHEUS"]["enable"] = is_prometheus_enabled
        conf["GRAFANA"]["enable"]= is_grafana_enabled
        conf["domain_name"] = domain_name
        conf["namespace"] = namespace
        conf["referenceImageStream"] = ref_img_repo
        yaml_doc = yaml.dump(conf, default_flow_style=False)
        return create_service_configs(yaml_text=yaml_doc)
    


@beaver_bp.route("/init_custom_service_configs", methods=["POST"])
def init_service_configs_by_yaml():
    """用一個 cluster-config.yaml 為樣板的 yaml 來創造 config set.
    這個方式最具彈性"""
    if K8S_ENALBED is False:
        time.sleep(FAKE_SLEEP_TIME)
        return get_default_service_configs()
    
    cluster_config = request.get_data(cache=False, as_text=True)
    doc = yaml.safe_load(cluster_config)
    logger.debug(doc)
    is_hadoop_enabled = doc["HADOOP"]["enable"]
    is_promethues_enabled = doc.get("PROMETHEUS")["enable"]
    is_grafana_enabled = doc.get("GRAFANA")["enable"]
    logger.debug(f"is_hadoop_enabled={is_hadoop_enabled}, is_promethues_enabled={is_promethues_enabled}, is_grafana_enabled={is_grafana_enabled}")
    return create_service_configs(yaml_text=cluster_config)

@beaver_bp.route("/k8s_status", methods=["GET"])
def get_k8s_status():
    if K8S_ENALBED is False:
        time.sleep(FAKE_SLEEP_TIME)
        logger.info("k8s is disabled, return fake k8s status.")
        return { "connected": False }
    
    session["is_k8s_connected"] = get_k8s_connected()
    return {"connected": session["is_k8s_connected"]}
    
@beaver_bp.route("/upload", methods=["POST"])
def upload_config_set():
    """uploads a zip archive to the server and return the complete file tree in JSON to the client.
    """
    file = None

    if "file" in request.files:
        file = request.files['file']
        if file.filename == "":
            return {"result": "error", "reason": "no file selected"}
    
    if file is None:
        return {"result": "error", "reason": "no file uploaded"}
    
    fn = secure_filename(file.filename)
    if fn == "":
        return {"result": "error", "reason": "file name is not valid"}

    tmp_dir = f"./{WORKSPACE_DIRNAME}/ws_{secrets.token_hex()[:4]}"
    Path(tmp_dir).mkdir(parents=True, exist_ok=True)
    
    logger.debug(f"writing zip data to {tmp_dir}")
    
    dest = os.path.abspath( f"{tmp_dir}/{secure_filename(file.filename)}" )
    file.save( dest )
    file.close()

    zip_namelist = []
    with zipfile.ZipFile( dest, "r") as zf:
        zip_namelist = zf.namelist()
        # logger.debug(f"zf name list => {zip_namelist}")
        zf.extractall(f"{tmp_dir}")

    os.remove(dest)
    map = get_file_tree_map( tmp_dir, is_content_filled=True)

    return json.dumps(map), 200 

@beaver_bp.route("/set_kubeconfig", methods=["POST"])
def set_kubeconfig():
    """sets kubeconfig file from the client side.
    you'll have to call k8s_status if the kubeconfig is changed"""
    config_raw = request.get_json()["config"]
    conf_file = f"{os.path.expanduser('~')}/.kube/config_tmp_{secrets.token_hex()[:4]}"
    with open(conf_file, "w") as f:
        f.write(config_raw)
        logger.info(f"write kubeconfig to {conf_file}")
        os.environ["KUBECONFIG"] = conf_file
        return {"result": "ok"}, 200
    

def get_or_create_beaver_process():
    get_k8s_status()
    if not session["is_k8s_connected"] or session["is_k8s_connected"] is None:
        logger.info("k8s not connected.")
        return None
    
    try:
        tmp_dir = f"ws_{secrets.token_hex()[:4]}"
        # command = f"mkdir -p ./{WORKSPACE_DIRNAME}/{tmp_dir}"
        # subprocess.run(command, check=True, shell=True, capture_output=True)
        tmp_ws_dir = f"./{WORKSPACE_DIRNAME}/{tmp_dir}"
        Path(tmp_ws_dir).mkdir(parents=True, exist_ok=True)
        abs_tmp_ws_dir = os.path.abspath(tmp_ws_dir)
        logger.info(f"mcctl workspace created...OK. ws={abs_tmp_ws_dir}")

        logger.debug("test running mcctl...")
        subprocess.run(f"mcctl --help", shell=True, capture_output=True)

        command = f"cd {Path(tmp_ws_dir).absolute()} && mcctl init -d k8s"
        logger.debug(f"running command = {command}")
        # subprocess.check_output(command)
        # process = subprocess.run(command, check=False, shell=True,stderr=subprocess.STDOUT, stdout=subprocess.STDOUT, capture_output=False, text=True)
        process = subprocess.run(command, check=True, shell=True,stderr=subprocess.PIPE, stdout=subprocess.PIPE, capture_output=False, text=True)
        logger.info("process details: ")
        logger.info(process)
        logger.info("stderr: \n")
        logger.info(process.stderr)
        logger.info("stdout: \n")
        logger.info(process.stdout)
        logger.info("mcctl workspace init...OK")

        # session["mcctl_ws"] = os.path.abspath(f"./{WORKSPACE_DIRNAME}/{tmp_dir}")
        session["mcctl_ws"] = abs_tmp_ws_dir

        if not Path(f"{abs_tmp_ws_dir}/{MAIN_CLUSTER_CONF_NAME}").exists():
            raise ValueError("main config file not found")
        with open(f"{session['mcctl_ws']}/{MAIN_CLUSTER_CONF_NAME}", "r") as config_file:
            return config_file.read()

    except subprocess.CalledProcessError as error:
        logger.info(error.stderr)
        logger.info(error.stdout)

        err_stderr = error.stderr
        err_stdout = error.stdout 

        if "You might have permission issues on using docker service." in err_stdout or \
        "You might have permission issues on using docker service." in err_stderr:
            logger.error("docker service is not running or you have no permissions.")
        
        logger.error("unable to run mcctl")
        raise
    except Exception:
        logger.error("when process the config files, something bad happened.")
        raise


def create_main_cluster_config(**kwargs):
    return dict({ "domain": K8S_DOMAIN_NAME, 
                 "namespace": K8S_NAMESPACE, 
                 "referenceImageStream": K8S_K8S_REFERENCE_IMAGE_STREAM },
                 **kwargs)

def get_default_service_configs(**kwargs):
    map = get_file_tree_map(path="sample", is_content_filled=True)
    for item in map["children"]:
        if item["name"] == "cluster-config.yaml":
            content = item["content"]
            data = yaml.safe_load(content)
            if "namespace" not in kwargs or "domain" not in kwargs or "referenceImageStream" not in kwargs:
                return "namespace, domain, referenceImageStream is required", 400
            data["namespace"] = kwargs.get("namespace")
            data["domain_name"] = kwargs.get("domain")
            data["referenceImageStream"] = kwargs.get("referenceImageStream")
            item["content"] = yaml.dump(data, default_flow_style=False)
            logger.info(f"cluster-config.yaml updated with {kwargs}")
            break
           
    return json.dumps(map), 200

def create_service_configs(yaml_text, *args, **kwargs):
    if "mcctl_ws" not in session:
        get_or_create_beaver_process()
    
    ws = session["mcctl_ws"]
    config_path = f"{ws}/{MAIN_CLUSTER_CONF_NAME}"
    logger.debug(f"updating {MAIN_CLUSTER_CONF_NAME} at {config_path}")
    with open( config_path, "w" )  as main_conf:
        main_conf.write(yaml_text)
        logger.debug(f"update {MAIN_CLUSTER_CONF_NAME} with incoming data...ok")
    
    try:
        command = f"cd {ws} && mcctl configure"
        logging.info(f"configuring with mcctl ... command => {command}")
        subprocess.run(command, capture_output=True, check=True, shell=True)
        logging.info("configuring with mcctl ... ok")
    except subprocess.CalledProcessError as error:
        logger.error(error)
        logger.info(error.stderr)
        logger.info(error.stdout)
        return {"result": "failed", "reason": "mcctl configure can not finish due to config error"}

    try:
        map = get_file_tree_map(path=os.path.relpath(ws), is_content_filled=True)
        return json.dumps(map), 200
    except:
        raise


def get_k8s_connected():
    """
    Try to connect remote cluster if env vars have valid credentials and path.

    """
    OC_LOGIN_CREDENTIALS = os.getenv("OC_LOGIN_CREDENTIALS")
    OC_LOGIN_ENDPOINT = os.getenv("OC_LOGIN_ENDPOINT")
    logger.debug(f"LOGIN={OC_LOGIN_CREDENTIALS} and ENDPOINT={OC_LOGIN_ENDPOINT}")
    if not (OC_LOGIN_CREDENTIALS and OC_LOGIN_ENDPOINT):
        logger.info(f"Can not find oc credentials or endpoint.")
        return False
    
    try:
        logger.info("found credentials and endpoint. Do oc loggning...")
        command  = f"oc login --insecure-skip-tls-verify=true -u kubeadmin -p {OC_LOGIN_CREDENTIALS} {OC_LOGIN_ENDPOINT}"
        subprocess.run( command , check=True, shell=True, capture_output=True) 
        logger.info("oc login... ok.")
        return True
    except subprocess.CalledProcessError as error:
        logging.error(error)
        return False

    return False


def get_file_tree_map(path, record={}, is_content_filled=False):
    """generates nested map of target directory content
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
        if not current and os.path.basename(dirpath) not in IGNORED_SYSTEM_FILES:
            record["name"] = dirpath
            record["full_path"] = dirpath
            if len(dirnames) > 0:
                record["children"] = []
            else:
                record["content"] = "FILE_CONTENT"
            pathMap[dirpath] = record
            current = record
        else:
            if os.path.basename(dirpath) not in IGNORED_SYSTEM_FILES:
                current = pathMap[dirpath]

        if "children" in current:
            for dirname in dirnames:
                if dirname in IGNORED_SYSTEM_FILES:
                    continue
                d = { "name": dirname, "children": [], "full_path": os.path.join(dirpath, dirname)}
                current.get("children").append(d)
                pathMap[d["full_path"]] = d
            for filename in filenames:
                if filename in IGNORED_SYSTEM_FILES:
                    continue
                f = { "name": filename, "content": "FILE_CONTENT", "full_path": os.path.join(dirpath, filename)}
                current.get("children").append( f)
                pathMap[f["full_path"]] = f
                if is_content_filled:
                    # print(f"reading file={f.get('full_path')}")
                    with open(f.get("full_path"), 'r') as fs:
                        f["content"] = fs.read()

    return record
        

