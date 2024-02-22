import logging
from pathlib import Path
import json

from flask import Blueprint, Flask, request, current_app, send_file
from werkzeug import Response
from api.clients import DocFileNameBuilder
from api.datastudio import save_doc_by_request

DEFAULT_JINJA_TEMPLATE = "whale_1.0.jinja"
# per whale_1.0.jinja
CUSTOM_CODE_BLOCK_START = "# === your dataframe logic === 編寫串流商業邏輯"
CUSTOM_CODE_BLOCK_END = "# === your dataframe logic end ==="
DEFAULT_MOUNT_PATH = "/home/jovyan/whale/"

whale_bp = Blueprint("whale_code_gen", __name__)

logger = logging.getLogger(__name__)


def get_template_folder_location():
    """get the template folder from the config
    """
    if not current_app:
        return None
    return current_app.config['app_config'].static_template_folder


def get_template_location(config_type: str, impl_type: str):
    """gets the file location from template folder based on the config_type and impl_type"""
    tmp_dir = get_template_folder_location()
    template_path = None
    if config_type == "source":
        if impl_type == "kafka_csv":
            template_path = f"{tmp_dir}/source/kafka/kafka_csv_source.json.template"
        elif impl_type == "kafka_json":
            template_path = f"{tmp_dir}/source/kafka/kafka_json_source.json.template"
        elif impl_type == "kafka_cdc_json":
            template_path = f"{tmp_dir}/source/kafka/kafka_cdc_json_source.json.template"
        elif impl_type == "hive":
            template_path = f"{tmp_dir}/source/hive/hive_source.json.template"
    elif config_type == "sink":
        if impl_type == "kafka_csv":
            template_path = f"{tmp_dir}/sink/kafka/kafka_csv_sink.json.template"
        elif impl_type == "kafka_json":
            template_path = f"{tmp_dir}/sink/kafka/kafka_json_sink.json.template"
        elif impl_type == "es":
            template_path = f"{tmp_dir}/sink/es/es_sink.json.template"
        elif impl_type == "mongo":
            template_path = f"{tmp_dir}/sink/mongo/mongo_sink.json.template"

    if not template_path:
        raise Exception(
            f"template not found for {config_type} and {impl_type}")

    return template_path


def get_path_by_config(conf: dict, event_name: str = "") -> str:
    """look into the object's property, which can be `source_type` or `sink_type`.
    Based on the rules as following, create the path and replace $NAME$ with `conf.name` if provided, if not use `event_name`
    - GIVEN `source_type` is 'kafka'
      AND `source_info.kafka_source_format.data_type` is 'csv'
      THEN return `source/kafka/$NAME$_csv_source.json`
    
    - GIVEN `source_type` is 'kafka'
      AND `source_info.kafka_source_format.data_type` is 'json'
      THEN return `source/kafka/$NAME$_json_source.json`
    
    - GIVEN `source_type` is 'hive'
      THEN return `source/hive/$NAME$_hive_source.json`
    
    - GIVEN `sink_type` is 'kafka'
      AND `sink_info.data_type` is 'csv'
      THEN return `sink/kafka/$NAME$_csv_sink.json`
    
    - GIVEN `sink_type` is 'kafka'
      AND `sink_info.data_type` is 'json'
      THEN return `sink/kafka/$NAME$_json_sink.json`
    
    - GIVEN `sink_type` is 'es'
      THEN return `sink/es/$NAME$_es_sink.json`
    
    - GIVEN `sink_type` is 'mongo'
      THEN return `sink/mongo/$NAM$_mongo_sink.json`

    if no match, raise an Exception
    """
    event_name = conf.get('name', event_name)
    if "source_type" in conf:
        if conf["source_type"] == "kafka":
            if conf["source_info"]["kafka_source_format"][
                    "data_type"] == "csv":
                return f"source/kafka/{event_name}_csv_source.json"
            elif conf["source_info"]["kafka_source_format"][
                    "data_type"] == "json":
                return f"source/kafka/{event_name}_json_source.json"
            elif conf["source_info"]["kafka_source_format"][
                    "data_type"] == "cdc_json":
                return f"source/kafka/{event_name}_cdc_json_source.json"
            else:
                raise Exception(
                    f"unknown data_type {conf['source_info']['kafka_source_format']['data_type']}"
                )
        elif conf["source_type"] == "hive":
            return f"source/hive/{event_name}_hive_source.json"
        else:
            raise Exception(f"unknown source_type {conf['source_type']}")
    elif "sink_type" in conf:
        if conf["sink_type"] == "kafka":
            if conf["sink_info"]["data_type"] == "csv":
                return f"sink/kafka/{event_name}_csv_sink.json"
            elif conf["sink_info"]["data_type"] == "json":
                return f"sink/kafka/{event_name}_json_sink.json"
            else:
                raise Exception(
                    f"unknown data_type {conf['sink_info']['data_type']}")
        elif conf["sink_type"] == "es":
            return f"sink/es/{event_name}_es_sink.json"
        elif conf["sink_type"] == "mongo":
            return f"sink/mongo/{event_name}_mongo_sink.json"
        else:
            raise Exception(f"unknown sink_type {conf['sink_type']}")
    else:
        raise Exception(f"unknown config type {conf}")


@whale_bp.route("/template", methods=["GET"])
def get_config_template():
    """
    according to the request parameters: config_type and impl_type, return the template content
    """
    try:
        loc = get_template_location(request.args.get("config_type"),
                                    request.args.get("impl_type"))
        with open(loc, "r") as f:
            content = json.load(f)
            # create a `name`` field if not exists
            if "name" not in content:
                content["name"] = ""
            return {"result": "ok", "content": content}, 200

    except Exception as err:
        logger.error(err)
        return {
            'result': 'failed',
            'reason': 'invalid config_type or impl_type '
        }, 200


@whale_bp.route("/generate", methods=["POST"])
def generate():
    """Generates a zip file containing the configuration files and a sample entrypoint python file for the event.
    The zip file is returned as a download.

    a sample client code to call the API.
    ```javascript
    const data = FAKE_DATA;
    axios.post("http://localhost:5000/generate", data)
    .then(res => {
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.download = `whale.zip`;
        document.body.appendChild(link); // Required for this to work in FireFox
        link.click();
        })

    """

    # gets the event name from the request body
    event_name = request.json.get("event_name")
    # gets the sources from the request body
    sources = request.json.get("sources")
    # gets the sinks from the request body
    sinks = request.json.get("sinks")
    # gets the code body from the request body
    code = request.json.get("code", None)
    # gets the master url of spark driver
    master_spark_url = request.json.get("master_spark_url", "local")
    logger.debug(f"master url of spark driver: {master_spark_url}")

    # guard these values
    if not event_name:
        return {"result": "failed", "reason": "event_name is required"}, 400
    if not sources:
        return {"result": "failed", "reason": "sources is required"}, 400
    if not sinks:
        return {"result": "failed", "reason": "sinks is required"}, 400

    logger.info("generating package for event %s", event_name)
    path_archive = create_package(event_name, sources, sinks, code, master_spark_url=master_spark_url)
    logger.info("package created at %s", path_archive)

    return send_file(path_or_file=path_archive,
                     mimetype="application/zip",
                     as_attachment=True,
                     download_name=path_archive)


def create_main_program_file(**kwargs):
    """use Jinja2 to render the whale_1.0.jinja file with data"""
    from jinja2 import Template, Environment
    dir = get_template_folder_location()
    if not dir:
        dir = "./config_templates"
    with open(f"{dir}/{DEFAULT_JINJA_TEMPLATE}", "r") as f:
        env = Environment(lstrip_blocks=True, trim_blocks=True)
        template = env.get_template(Template(f.read()))
        return template.render(kwargs)


@whale_bp.route("/generate_code", methods=["POST"])
def create_code_snippet():
    """
    Gets 3 parameters from the request body: event_name, sources, sinks.
    """
    try:
        return {
            "result": "ok",
            "content": render_code_snippet(**request.json)
        }, 200
    except Exception as err:
        logger.error(err)
        return {"result": "failed", "reason": f"{err}"}, 400


def get_file_name_by_config(conf):
    # call get_path_by_config to get the path of the source
    # slice the file name without extension from the path and append to the kafka_source_names list
    return get_path_by_config(conf).split("/")[-1].split(".")[0]


def render_code_snippet(event_name, sources, sinks, master_spark_url='local') -> str:
    """render the code snippet based on the sources and sinks"""

    # raise an exception if event_name or sources or sinks is not provided
    if not event_name:
        raise Exception("event_name is required")
    if not sources:
        raise Exception("sources is required")
    if not sinks:
        raise Exception("sinks is required")
    """create a meta object to store:
        1. Boolean value, indicating the user has a Kafka source
            - determine by checking if item in `sources` has source_type `kafka`
        3. Boolean value, indicating the user has a Hive source
        4. Boolean value, indicating the user has a Kafka sink
            - determine by checking if item in `sinks` has sink_type `kafka`
        5. Boolean value, indicating the user has a Hive sink
        6. Boolean value, indicating the user has a ES sink
        7. Boolean value, indicating the user has a Mongo sink
    """
    meta = {
        "has_kafka_source": False,
        "has_hive_source": False,
        "has_kafka_sink": False,
        "has_hive_sink": False,
        "has_es_sink": False,
        "has_mongo_sink": False,
        "kafka_source_names": [],
        "hive_source_names": [],
        "kafka_sink_names": [],
        "hive_sink_names": [],
        "es_sink_names": [],
        "mongo_sink_names": [],
    }

    for item in sources:
        if item["source_type"] == "kafka":
            meta["has_kafka_source"] = True
            meta["kafka_source_names"].append(get_file_name_by_config(item))
        if item["source_type"] == "hive":
            meta["has_hive_source"] = True
            meta["hive_source_names"].append(get_file_name_by_config(item))

    for item in sinks:
        if item["sink_type"] == "kafka":
            meta["has_kafka_sink"] = True
            meta["kafka_sink_names"].append(get_file_name_by_config(item))
        if item["sink_type"] == "hive":
            meta["has_hive_sink"] = True
            meta["hive_sink_names"].append(get_file_name_by_config(item))
        if item["sink_type"] == "es":
            meta["has_es_sink"] = True
            meta["es_sink_names"].append(get_file_name_by_config(item))
        if item["sink_type"] == "mongo":
            meta["has_mongo_sink"] = True
            meta["mongo_sink_names"].append(get_file_name_by_config(item))

    return create_main_program_file(event_name=event_name,
                                    sinks=sinks,
                                    sources=sources,
                                    meta=meta,
                                    master_spark_url=master_spark_url)

def create_package(event_name, sources, sinks, custom_code=None, master_spark_url="local"):
    """Generates a file structure in local file system, containing 3 folders:
    1. a folder named `whale`, as a root directory
    2. a folder under `whale`, named `whale_configs`
    3. a python file rendered by jinja2, named `main.py` or write user custom code into `main.py`
    4. a folder under `whale_configs`, named `event_name` 
    5. iterate `source`: for each item , create a JSON file under `whale_configs/event_name/source`
    6. iterate `sink`: for each item, create a JSON file under `whale_configs/event_name/sink`
    7. archive the folder `whale` into a zip file, named `event_name.zip`

    
    Args:
        event_name (str): the name of the event
        sources (list): a list of source configs
        sinks (list): a list of sink configs
        custom_code (str, optional): the custom code writing into the main.py. Defaults to None. If None, the default code will be used.
    
    Returns:
        str: the path of the zip file


    """
    logger.debug("start to generate a folder structure of whale")

    # create a uid
    import secrets
    uid = secrets.token_hex()[:4]
    root_dir = "workspaces/ws_" + uid
    Path(root_dir).mkdir(parents=True, exist_ok=True)

    # create temp directory for the workspace, named `event_name`, using tempfile
    # using context manager, add a `with` statement
    import tempfile
    with tempfile.TemporaryDirectory(dir=root_dir) as tmpdirname:
        # create a subfolder, `whale_configs`
        whale_configs_path = Path(tmpdirname) / "whale_configs"
        # create a python file, named `main.py` , rendered by jinja2
        # or write user custom code into `main.py`
        main_program = Path(tmpdirname) / "main.py"
        with open(main_program, "w") as f:
            logger.info(
                f"creating main.py, has custom code={custom_code is not None or custom_code != ''}"
            )
            # check if custom_cid is None or empty string
            if custom_code is None or custom_code == '':
                f.write(
                    render_code_snippet(event_name=event_name,
                                        sinks=sinks,
                                        sources=sources,
                                        master_spark_url=master_spark_url))
            else:
                f.write(custom_code)
        # create a subfolder, `event_name`
        event_path = Path(whale_configs_path) / event_name
        for item in sources:
            # for each item in sources, create a subfolder(if not exists), named `item.impl_type`,
            # and create a new file, named `item.source_type`, under the subfolder.
            source_file = event_path / get_path_by_config(item, event_name)
            source_file.parent.mkdir(parents=True, exist_ok=True)
            # writes `item` as JSON string into source_file
            with open(source_file, "w") as f:
                f.write(json.dumps(item))
                logger.info(
                    f"successfully create event-source at {source_file}")

        # for each item in `sinks`, create a new file, named `item.name`
        for item in sinks:
            # for each item in sinks, create a subfolder(if not exists), named `item.impl_type`,
            # and create a new file, named `item.sink_type`, under the subfolder.
            # item has a property, `sink_type`, which can be used as the folder name
            # item has another properties, `data_type` and `name`, which can be used as the filename
            sink_file = event_path / get_path_by_config(item, event_name)
            sink_file.parent.mkdir(parents=True, exist_ok=True)
            # writes `item.content` as JSON string into sink_file
            with open(sink_file, "w") as f:
                f.write(json.dumps(item))
                logger.info(f"successfully create event-sink at {sink_file}")

        import shutil
        # create a zip archive from `tmpdirname`
        logger.info("creating archive...")

        dfn = DocFileNameBuilder()
        out_name = dfn.build(product_name="WHL",
                             name=event_name,
                             file_extension=None)
        logger.info(f"creating archive...done {out_name}")
        return shutil.make_archive(f"workspaces/{out_name}", "zip", tmpdirname)


def read_package(archive):
    """unzip the archive created by `create_package`. 
    NOTE: this function is heavily dependent on the structure of the archive which is created by `create_package`

    1. unzip the archive into a temp folder
    2. read the `main.py` file, and store the content into a variable
    3. read the `event_name` folder, and store the content into a variable
    4. return the 2 variables

    Args:
        archive (str): the path of the archive
    
    Returns:
        str: the content of the `main.py` file
        list<JSON object>: a list of source configs
        list<JSON object>: a list of sink configs

    """
    logger.debug("start to read a package")
    import tempfile
    with tempfile.TemporaryDirectory() as tmpdirname:
        # unzip the archive into a temp folder
        import shutil
        shutil.unpack_archive(archive, tmpdirname)
        logger.info(f"tempfile path = ${tmpdirname}")
        assert (Path(tmpdirname) /
                "main.py").exists(), f"main.py does not exist in {tmpdirname}"
        # read the `main.py` file, and store the content into a variable
        with open(Path(tmpdirname) / "main.py", "r") as f:
            main_program = f.read()

        # declare the `event_name` as the root folder name under `whale_configs`
        # finds the eventName via filename. E.g. WHL-chamber__2023-09-07T09_14_15.zip => should return `chamber`
        event_id = find_event_name_from_file_name(archive.split('/')[-1])
        if event_id is None:
            raise Exception(f"event_name not found in {archive}")
        
        master_url = find_master_url_from_text(main_program)
        if master_url is None:
            raise Exception(f"master_spark_url not found in {main_program}")
        
        event_name = Path(tmpdirname) / "whale_configs" / Path(event_id)
        logger.info(f"extracting event_name={event_name} from {archive}...")

        assert event_name.exists(), f"event_name {event_name} does not exist"

        sources = []
        sinks = []
        for item in event_name.iterdir():
            if item.is_dir():  # should be `source` or `sink`
                for subitem in item.iterdir():
                    if subitem.is_dir():  # should be `kafka` or `hdfs`
                        for conf_file in subitem.iterdir():
                            if conf_file.is_file():
                                with open(conf_file, "r") as f:
                                    content = json.load(f)
                                    if "source_type" in content:
                                        sources.append(content)
                                        logger.debug(f"found source config")
                                    elif "sink_type" in content:
                                        sinks.append(content)
                                        logger.debug(f"found sink config")

        return event_name.name, main_program, sources, sinks, master_url

def find_event_name_from_file_name(filename:str) -> str:
    """Finds the eventName from fileName. 
    
    e.g. 
    Given `WHL-chamber-2023-09-07T09_14_15.zip` then return `chamber`
    Given `whl-cars-2023-09-07T09_14_15.zip` then return `cars`

    implement this routine via regular expression:
    """
    import re
    m = re.search(r'WHL-(.*)-\d{4}-\d{2}-\d{2}T\d{2}_\d{2}_\d{2}.zip', filename)
    if m:
        return m.group(1)
    else:
        return None
    
def find_master_url_from_text(doc: str) -> str:
    """extract url from incoming doc.
    
    e.g. 
    GIVEN `.master("local")` 
    THEN return `local`

    GIVEN `.master("http://example.com:8080")` 
    THEN return `http://example.com:8080`

    
    GIVEN `.master("foo.b/main")` 
    THEN return `foo.b/main`

    """
    import re
    m = re.search(r'\.master\("(.*)"\)', doc)
    if m:
        return m.group(1)
    else:
        return None
    

def extract_custom_code_from_text(doc: str):
    """extract a block of text from the incoming doc, which is surrounded by `CUSTOM_CODE_BLOCK_START` and `CUSTOM_CODE_BLOCK_END` 

    create doctest:
    >>> doc = \"\"\"
    ... # === your dataframe logic === 編寫串流商業邏輯
    ... FOOBAR FOOBAR
    ... # === your dataframe logic end ===
    ... \"\"\"
    >>> extract_custom_code_from_text(doc)
    'FOOBAR FOOBAR'
    """
    return doc.split(CUSTOM_CODE_BLOCK_START)[1].split(
        CUSTOM_CODE_BLOCK_END)[0].strip()


def create_custom_code_block(custom_code: str) -> str:
    """create a block of text, which is surrounded by `CUSTOM_CODE_BLOCK_START` and `CUSTOM_CODE_BLOCK_END` 
    """
    return f"""
{CUSTOM_CODE_BLOCK_START}
{custom_code}
{CUSTOM_CODE_BLOCK_END}
"""


@whale_bp.route("/upload", methods=["POST"])
def upload_conf_archive():
    """get the uploaded zip file from the request,
    and save it to the `workspaces` folder
    """
    import os
    from flask import request
    from werkzeug.utils import secure_filename
    if request.method == "POST":
        # check if the post request has the file part
        if "file" not in request.files:
            logger.info("no file found in upload request")
            return "No file part"
        file = request.files["file"]
        # if user does not select file, browser also
        # submit an empty part without filename
        if file.filename == "":
            logger.info("no file found in upload request")
            return "No selected file"
        if file:
            filename = secure_filename(file.filename)
            import secrets
            uid = secrets.token_hex(8)[:4]
            saved_file = os.path.join("workspaces", uid, filename)
            os.makedirs(os.path.dirname(saved_file), exist_ok=True)
            logger.debug(f"save uploaded file to {saved_file}")
            file.save(saved_file)
            # read the archive
            try:
                event_name, main_program, sources, sinks, master_url = read_package(
                    saved_file)
                logger.info(
                    f"read archive {saved_file} successfully, event_name={event_name}, #sources={len(sources)}, #sinks={len(sinks)}, master_url={master_url}"
                )
            except AssertionError as e:
                logger.error(e)
                return {
                    'result':
                    'failed',
                    'reason':
                    'file name is not valid. Should be WHL-EventName-2023-09-06T07_50_34.zip'
                }
            except Exception as e:
                logger.error(e)
                raise
            return {
                'result': 'ok',
                'event_name': event_name,
                'code': main_program,
                'sources': sources,
                'sinks': sinks,
                'master_url': master_url
            }

@whale_bp.route("/code_snippet/save", methods=["POST"])
def generate_and_save_whale_archive():

    # gets the event name from the request body
    event_name = request.json.get("event_name")
    # gets the sources from the request body
    sources = request.json.get("sources")
    # gets the sinks from the request body
    sinks = request.json.get("sinks")
    # gets the code body from the request body
    code = request.json.get("code", None)
    # (optional) gets the description from the request body
    desc = request.json.get('description', '')
    # (optional) gets the master url of spark driver
    master_spark_url = request.json.get('master_spark_url', 'local')

    # guard these values
    if not event_name:
        return {"result": "failed", "reason": "event_name is required"}, 400
    if not sources:
        return {"result": "failed", "reason": "sources is required"}, 400
    if not sinks:
        return {"result": "failed", "reason": "sinks is required"}, 400

    logger.info("generating package for event %s", event_name)
    path_archive = create_package(event_name, sources, sinks, code, master_spark_url=master_spark_url)
    logger.info("package created at %s", path_archive)

    # read the file from path_archive
    with open(path_archive, "rb") as f:
        data = f.read()
        
        def get_data(id):
            return data
                    
        # modify request.params[snippet_id] to event_name
        dfn = DocFileNameBuilder()
        out_name = dfn.build(product_name="WHL",
                             name=event_name,
                             file_extension="zip")
        # explicitly set the snippet_id
        request.json.update({'snippet_id': out_name})
        resp = save_doc_by_request(request, DEFAULT_MOUNT_PATH, get_data )

    return resp
    


if __name__ == "__main__":

    source1 = """{
    "name": "source1",
    "source_type": "kafka",
    "source_info": {
        "kafka_connect_info": {
            "main_options": {
                "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                "topic": "jerry_json",
                "startingOffsets": "earliest"
            },
            "extra_options": {
                "maxOffsetsPerTrigger": 1000
            }
        },
        "kafka_source_format": {
            "data_type": "json",
            "data_format": "",
            "replacement_rules": {
                "enable": true,
                "rules": [
                    [
                    ],
                    [
                    ]
                ]
            }
        }
    },
    "checker": {
        "event_time_delay": {
            "enable": true,
            "//_default_handle": "是否開啟自動刪除遲到資料機制, true or false",
            "default_handle": false,
            "//_colname": "event time 欄位名稱",
            "colname": "event_time",
            "//_type": "event time 欄位型態, 'string' or 'unixtime'",
            "type": "string",
            "//_format": "如果 type 是 'string' 則需填 format, 'unixtime'則不需填, format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
            "format": "yyyy-MM-dd HH:mm:ss",
            "//_threshold": "event time 和 ingestion time 差距應在幾秒內, 為 int type",
            "threshold": 60
        },
        "//_json_parse_all_null": "當 source 來源為 json, parse 後檢查是否所有欄位值皆為 null, 並將所有欄位為 null 的該筆資料寫出至指定的 kafka topic 中",
        "json_parse_all_null": {
            "//_enable": "是否啟用 json_parse_all_null, true or false",
            "enable": true,
            "//_main_options": "格式有誤資料寫出 kafka 必填參數, 'kafka.bootstrap.servers', 'checkpointLocation', 'topic', 可參考一下自行替換值",
            "main_options": {
                "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
                "//_checkpointLocation": "error data 需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
                "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/json_error",
                "//_topic": "需指定寫入的 kafka topic",
                "topic": "json_error"
            },
            "//_extra_options": "格式有誤資料寫出 kafka 額外要加入的參數",
            "extra_options": {},
            "//_stop_process": "如遇到錯誤格式資料時是否中斷 process, true or false",
            "stop_process": true
        }
    },
    "extra_features": {
        "//_add_start_time": "新增一欄位: 當下開始處理時間",
        "add_start_time": {
            "//_enable": "是否啟用 add_start_time, true or false",
            "enable": true,
            "//_format": "format 形式為 java date format: https://docs.oracle.com/javase/7/docs/api/java/text/SimpleDateFormat.html",
            "format": "yyyy-MM-dd HH:mm:ss",
            "//_colname": "欄位名稱",
            "colname": "start_time"
        },
        "//_hash_tag": "使用特定欄位值合併再一起進行 MD5 hash",
        "hash_tag": {
            "//_enable": "是否啟用 hash_tag, true or false",
            "enable": true,
            "//_use_columns": "使用哪些欄位做 md5 hash, 需使用全部欄位則填空 list [], 可參考以下做修改",
            "use_columns": [
                "a",
                "b"
            ],
            "//_colname": "命名此欄位名稱",
            "colname": "hash_col"
        }
    }
}"""

    sink1 = """
    {
    "name":"sink1",
    "sink_type": "kafka",
    "sink_info": {
        "//_data_type": "寫入格式, 'json' or 'csv' ",
        "data_type": "json",
        "//_output_mode": "資料寫入模式, 'append','update','complete' ",
        "output_mode": "append",
        "//_main_options": "主要 output option, 當 destination 為kafka時, 'kafka.bootstrap.servers','checkpointLocation','topic'為必填 ",
        "main_options": {
            "kafka.bootstrap.servers": "zzz-test-root-broker-1:9092",
            "//_checkpointLocation": "sink 端需指定 checkpoint 路徑, 為 hdfs 路徑, 可參考以下做修改",
            "checkpointLocation": "hdfs://zzz-test-root-hdfs-namenode:9000/user/jerry/kafka_json_dest1",
            "//_topic": "寫入的 kafka topic",
            "topic": "kafka_json_dest1"
        },
        "//_extra_options": "寫入 kafka 額外要加入的參數",
        "extra_options": {},
        "//_batch_period": "整個 streaming process trigger 頻率, 0 = ASAP, 1 = 1 秒, 2 = 2 秒, 以此類推, 此值型態為 int",
        "batch_period": 0
    }
}
    """

    archive = create_package("foobar", [json.loads(source1)],
                             [json.loads(sink1)], custom_code=None, master_spark_url="local")

    # show the path of the archive
    print(archive)

    event_name, mainpy, sources, sinks = read_package(Path(archive))
    # inspect mainpy
    print(mainpy)
    # inspect sources
    print("-" * 20)
    print(sources)
    print("-" * 20)
    # inspect sinks
    print(sinks)
    print("-" * 20)
    import doctest
    doctest.testmod()
