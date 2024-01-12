import os
from typing import Union, Callable
import jsons
import requests
from flask import Blueprint, Flask, current_app, request, session

from api.clients import Doc, DocApiClient, DocFileNameBuilder, get_random_uid
import logging

logger = logging.getLogger(__name__)

# 表達 lab 產品的名稱 在 pod default 的紀錄中
DEFAULT_LABEL_FOR_PRODUCT_NAME = "lab_prod_name"
DEFAULT_LABEL_FOR_DOC_VERSION = "lab_doc_version"
DOC_VERSION = "0.9"


class ConfigMapOfFile():
    """Represents a config map of a concrete file"""

    def __init__(self,
                 id: str = None,
                 namespace: str = None,
                 file_name: str = None,
                 file: any = None) -> None:
        self.id = id
        self.namespace = namespace
        self.file_name = file_name
        self.file = file


class PodDefaultObject():
    """Using pod-default of K8S to store the config-map for the user file"""

    def __init__(self,
                 id: str = None,
                 description: str = None,
                 updated_date: str = None,
                 mountPath: str = None,
                 labels: dict = None) -> None:
        self.id = id
        self.description = description
        self.updated_date = updated_date
        self.labels = labels # e.g. { 'one': '1', 'two': '2' } the values must be string
        self.mountPath = mountPath  # e.g. "/home/jovyan/tumblebug/"


class DocContent():
    """the Kubeflow compitable resource to store a user doc"""
    def __init__(self, *, config_map:any = None, pod_default:any = None) -> None:
        self.config_map = config_map
        self.pod_default = pod_default


class DataStudioUserDoc(Doc):
    """
    Represents a K8S pod-default content of DataStudio.

    Internally, this doc contains a pod-default and a config-map.
    Args:
        content (DocContent): the content of the doc
        description (str): the description of the doc

    See:
        - DocContent
    """

    def __init__(self, content: DocContent, description: any = None):
        super().__init__(content, description)
        assert isinstance(content, DocContent)
        content.description = description

    # a class method to create a DataStudioUserDoc from a dict
    @staticmethod
    def from_dict(d: dict) -> 'DataStudioUserDoc':
        """In terms of being used by other module, this is a handy method 
        to create a DataStudioUserDoc without knowing the internal structure of the doc.

        the user should pass the value:
        - namespace (required)
        - file_name (required)
        - description (required)
        - file(bytes) (required)
        - product_name (optional)
        - labels(optional)
        - updated_date(optional) -- auto-generated if not provided

        """
        # create a DataStudioUserDoc
        POD_DEFAULT_ID = d.get('pod_default_id', get_random_uid())
        CONFIG_MAP_ID = d.get('config_map_id', get_random_uid())
                               
        pod_default = PodDefaultObject(id=POD_DEFAULT_ID)
        

        # create inner content
        config_map = ConfigMapOfFile(id=CONFIG_MAP_ID,
                                    namespace=d.get('namespace'),
                                    file_name=d.get('file_name'),
                                    file=d.get('file'))
        pod_default.description = d.get('description')
        pod_default.updated_date = d.get('updated_date',
                                         DocFileNameBuilder().timestamp())
        pod_default.labels = d.get('labels', {}) if d.get('labels', {}) else {}
        pod_default.mountPath = d.get('mountPath')
        logger.info(f'label={pod_default.labels}')
        assert pod_default.mountPath , 'mountPath is required'
        assert isinstance( pod_default.labels , dict), 'labels is not a dict'

        content = DocContent(config_map=config_map, pod_default=pod_default)
        doc = DataStudioUserDoc(content=content)
        doc.description = pod_default.description
        doc.is_text = d.get('is_text', True)
        return doc

    # override the repr super function
    def __repr__(self) -> str:
        return f"DataStudioUserDoc<id={self.id}>"


class DataStudioDocClient(DocApiClient):

    # override create()
    def create(self, doc: Doc) -> Doc:
        """
        Data Studio 0.9 workflow to create a doc:

        1. calls ConfigMap API to create a new config map from doc.content.config_map
          1.1 if ConfigMap API returns successfully. calls PodDefault API to create a new pod-default from doc.content
          1.2 if ConfigMap API returns error, stop to return error.
        2. if PodDefault API returns successfully, return the doc.
        3. if PodDefault API returns error, delete the config map and return error.

        if any error raised, be sure the log the error message.

        """
        logging.info(f"start to create a doc...${doc}")
        assert isinstance(doc,
                          DataStudioUserDoc), "accept only DataStudioUserDoc"

        URL_config_map = self.generate_endpoints().get(
            'config_map') + f"/{doc.content.config_map.id}"
        # log the actual URL being used to create a doc

        logger.info(f"creating doc... URL={URL_config_map}")
        file_name = doc.content.config_map.file_name
        file_obj = doc.content.config_map.file
        assert file_name
        assert file_obj
        logger.info(
            f"creating doc details... id={doc.content.config_map.id} filename={file_name}")
        
        if doc.is_text:
            response = requests.post(URL_config_map,
                                    files={'file': (file_name, file_obj)},
                                    timeout=self.timeout)
        else:
            response = requests.post(URL_config_map,
                                     files={'binary_file': (file_name, file_obj, 'application/octet-stream')},
                                     timeout=self.timeout)

        returned_uid = response.json().get('metadata').get('uid')
        # doc.config_map_uid = returned_uid

        logger.info(f"done creating a config map. response: {response}")

        if not response.ok:
            response.raise_for_status()
            return None

        logger.info(
            f"creating pod default for the config map doc.id={ doc.id }, config_map_id= {doc.content.config_map.id}, k8s.config_map.id={returned_uid}"
        )
        assert doc.content.pod_default.id, 'pod default id can not be None.'
        url_create_pod_default = self.generate_endpoints().get(
            'poddefault_doc') + "/" + doc.content.pod_default.id

        # creates the json body for request body
        # the pattern is:
        # {
        #     "config_map": "THE_CONFIG_MAP_ID",
        #     "filename": "FILE_NAME.EXT",
        #     "desc": "description for the pod default", 
        #     "labels": {},
        #     "mountPath": "/home/jovyan/tumblebug/"
        # }
        json_body = {
            "config_map": doc.content.config_map.id,
            "filename": file_name,
            "desc": doc.content.pod_default.description,
            "labels": doc.content.pod_default.labels,
            "mountPath": doc.content.pod_default.mountPath
        }

        
        logger.info(f"creating pod default... URL={url_create_pod_default}")
        response2 = requests.post(url_create_pod_default,
                                  json=json_body,
                                  timeout=self.timeout)
        logger.info(f"done creating a pod default. response: {response2}")

        if response2.ok:
            return doc
        else:
            logger.info(f"error creating a pod default. response: {response2}")
            response2.raise_for_status()
            # delete config map
            # requests.delete(URL_config_map, timeout=self.timeout)
            return None

    def delete(self, doc: Doc) -> bool:
        """Deletes user doc.

        Flow:

        use Http Delete method.

        use url pattern below:
        `https://{host}/namespace/{demo}/poddefault/{pod_default_id}`
        `https://{host}/namespace/{demo}/configmap/{config_map_id}`

        Delete both resources.

        """
        assert isinstance(doc,
                          DataStudioUserDoc), "accept only DataStudioUserDoc"

        url = self.generate_endpoints().get('poddefault_doc') + "/" + doc.content.pod_default.id
        logger.info(f"deleting doc... url={url}")
        response = requests.delete(url, timeout=self.timeout)
        if response.ok:
            logger.info(f"done deleting pod default. response={response}")
            url = self.generate_endpoints().get('config_map') + "/" + doc.content.config_map.id
            logger.info(f"deleting config map... url={url}")
            response2 = requests.delete(url, timeout=self.timeout)
            if response2.ok:
                logger.info(f"done deleting config map. response={response2}")
                return True
            else:
                logger.info(f"error deleting config map. response={response2}")
                response2.raise_for_status()
                return False
        else:
            logger.info(f"error deleting pod default. response={response}")
            response.raise_for_status()
            return False
        
    def get_doc(self, doc_id: str) -> Union[DataStudioUserDoc, None]:
        """gets the pod default and config map from pod default id(doc_id)

        use requests.
        use http get to get the pod default.
        the url pattern is:
        `https://{host}/namespace/{namespace}/poddefault/{pod_default_id}`

        the return value should be a JSON object with the following format:
        {
        "apiVersion": "kubeflow.org/v1alpha1",
        "kind": "PodDefault",
        "metadata": {
            "creationTimestamp": "2023-08-24T08:11:50Z",
            "generation": 1,
            "labels": {
            "one": "1",
            "two": "2"
            },
            "managedFields": [
            {
                "apiVersion": "kubeflow.org/v1alpha1",
                "fieldsType": "FieldsV1",
                "fieldsV1": {
                "f:metadata": {
                    "f:labels": {
                    ".": {},
                    "f:one": {},
                    "f:two": {}
                    }
                },
                "f:spec": {
                    ".": {},
                    "f:desc": {},
                    "f:selector": {
                    ".": {},
                    "f:matchLabels": {
                        ".": {},
                        "f:foooooo": {}
                    }
                    },
                    "f:volumeMounts": {},
                    "f:volumes": {}
                }
                },
                "manager": "OpenAPI-Generator",
                "operation": "Update",
                "time": "2023-08-24T08:11:50Z"
            }
            ],
            "name": "foooooo",
            "namespace": "demo",
            "resourceVersion": "3559078",
            "uid": "effcaba0-482c-4a33-88b0-6a1f3eb624a4"
        },
        "spec": {
            "desc": "my desc",
            "selector": {
            "matchLabels": {
                "foooooo": "true"
            }
            },
            "volumeMounts": [
            {
                "mountPath": "/tmp/var/myfile.py",
                "name": "foooooo",
                "readOnly": true,
                "subPath": "myfile.py"
            }
            ],
            "volumes": [
            {
                "configMap": {
                "name": "140fb890"
                },
                "name": "foooooo"
            }
            ]
        }
        }
        """
        
        # impl with requests
        url = self.generate_endpoints().get('poddefault_doc') + "/" + doc_id
        logger.info(f"getting doc... url={url}")
        response = requests.get(url, timeout=self.timeout)
        if response.ok:
            logger.info(f"done getting doc. response={response}")
            # return response.json()
            # use from_dict to create DataStudioUserDoc
            # the pod_default_id and config_map_id must preserve
            item = response.json()
            logger.debug(f"item={item}")
            doc = DataStudioUserDoc.from_dict({
                'pod_default_id': item.get('metadata').get('name'),
                'config_map_id': item.get('spec').get('volumes')[0].get('configMap').get('name'),
                'namespace': item.get('metadata').get('namespace'),
                'file_name': item.get('spec').get('volumeMounts')[0].get('subPath'),
                'description': item.get('spec').get('desc'),
                'updated_date': item.get('metadata').get('creationTimestamp'),
                'labels': item.get('metadata').get('labels'),
                'mountPath': item.get('spec').get('volumeMounts')[0].get('mountPath')
            })

            assert doc.content.config_map.id, 'config map id should not be null'
            assert doc.content.pod_default.id, 'pod default id should not be null'

            # use http get to fetch config map details by config_map_id
            url = self.generate_endpoints().get('config_map') + "/" + doc.content.config_map.id
            logger.info(f"getting config map... url={url}")
            response = requests.get(url, timeout=self.timeout)
            if response.ok:
                logger.info(f"done getting config map. response={response}")
                config_map_details = response.json()
                # set the file content by key(file_name)

                if config_map_details.get('data') is not None:
                    doc.content.config_map.file = config_map_details.get('data').get(doc.content.config_map.file_name)
                    doc.is_text = True
                else:
                    doc.content.config_map.file = config_map_details.get('binary_data').get(doc.content.config_map.file_name)
                    doc.is_text = False

                if doc.content.config_map.file is None:
                    logger.info(f"file content should not be None. file_name={doc.content.config_map.file_name}")
                    response.raise_for_status()
                    return None


            return doc

        elif response.status_code == 404:
            logger.info(f"doc not found by {doc_id}")
            return None
        else:
            logger.info(f"error getting doc. response={response}")
            response.raise_for_status()
            return None
        
    
    def list(self, **kwargs) -> list:
        """
        use the lib, `requests`. 

        use http get to get the list of pod default.
        url pattern is:
        https://{host}/namespace/{namespace}/poddefaults

        the service should return a JSON object with the following format:
        {
            "apiVersion": "v1",
            "items": [...] // a list of pod default objects
        }

        We should return the items.

        Per: https://lab-prjt-mgmt.cfhlab.studio/issues/4290
        
        Now we can pass query for the list, e.g.:
        To find doc by labels, use self.list(labels=LABEL_NAME=LABEL_VALUE)
        The url under the hood is: `http://data-studio-api-server-kubeflow.apps-crc.testing/namespace/demo/poddefaults?labelSelector=lab-prod-name%3DAUTOMLAB&limit=2`

        """
        url = self.generate_endpoints(True).get('poddefault_list') # ensure the namespace is up to date.
        logger.info(f"listing docs(pod-defaults)... url={url}")
        merged_params = {"labelSelector": f"{DEFAULT_LABEL_FOR_PRODUCT_NAME}={os.getenv('DOC_API_PRODUCT_NAME')}"}
        if kwargs:
            merged_params.update(kwargs)
        response = requests.get(url, params=merged_params, timeout=self.timeout)
        if response.ok:
            logger.info(f"done listing docs. response={response}")
            if not pod_default_list_has_user_docs(response.json()):
                return []

            items = response.json().get('items')
            # use from_dict to create DataStudioUserDoc
            # the pod_default_id and config_map_id must preserve
            docs = []
            for item in items:
                
                if not is_pod_default_object_like_user_doc(item):
                    continue

                docs.append(DataStudioUserDoc.from_dict({
                    'pod_default_id': item.get('metadata').get('name'),
                    'config_map_id': item.get('spec').get('volumes')[0].get('configMap').get('name'),
                    'namespace': item.get('metadata').get('namespace'),
                    'file_name': item.get('spec').get('volumeMounts')[0].get('subPath'),
                    'description': item.get('spec').get('desc'),
                    'updated_date': item.get('metadata').get("creationTimestamp"),
                    'labels': item.get('metadata').get('labels', {}),
                    'mountPath': item.get('spec').get('volumeMounts')[0].get('mountPath')
                }))
            return docs
        
        else:
            logger.info(f"error listing docs. response={response}")
            response.raise_for_status()
            return None


def create_client(options: dict) -> DocApiClient:
    """Creates a DataStudio DocApiClient object."""
    client = DataStudioDocClient()
    logger.info(f"creates data studio api client")

    if options is not None:
        client.host = options.get('host')
        client.product_name = options.get('product_name')
        client.namespace = options.get('namespace')
        client.timeout = options.get('timeout', 3)

    return client


def create_description(product_name, description, timestamp=None) -> str:
    if timestamp is None:
        timestamp = DocFileNameBuilder().timestamp()

    if product_name is None:
        raise Exception("product_name is required")
    
    if description is None:
        raise Exception("description is required")
    
    return f'{product_name}-{description}-{timestamp}'


def save_doc_by_request(req: request, default_mount_path:str, get_content_func: Callable[[any], any], labels:dict=None ) -> object:
    """The common routine to save a user doc via Flask request.
    Generally, the request contains a json object with this pattern:

    ```
    incoming params in json:
    {
        "snippet_id": "the id of the code snippet",
        "description": "the description of the code snippet"
    }
    ```

    This routine will try to fetch the code snippet from the internal cod e cache(by the `get_content_func`),
    and save the code snippet via the DocClient.

    example of `get_content_func`:
    ```
    def get_content_func(snippet_id):
        return _internal_cache[snippet_id]
    ```

    This routine returns:
    ```
    {
        "result": "ok",
        "reason": ""
    }
    ```

    Or
    ```
    {
        "result": "failed/error",
        "reason": "invalid params"
    }
    ```
    """
    if req is None:
        raise Exception("request is required")
    
    if default_mount_path is None:
        raise Exception("mount_path is required")
    
    if get_content_func is None:
        raise Exception("get_content_func is required")
    
    
    params = req.get_json(True)

    if 'snippet_id' not in params:
        logger.info("No snippet_id found in the request body.")
        return {"result": "error", "reason": "no snippet_id found."}
    
    if 'description' not in params:
        logger.warn("No description found in the request body.")
        
    snippet_id = params.get('snippet_id')
    snippet_content = get_content_func(snippet_id)

    if snippet_content is None:
        logger.info(f"Code body not found with id={snippet_id}")
        return "File not found", 400
    
    # determine if snippet_content is plain-text or bytes:
    if isinstance(snippet_content, bytes):
        file_obj = snippet_content
    else:
        # wrap snippet_content to bytes
        file_obj = bytes(snippet_content, 'utf-8')


    mount_path = default_mount_path.rstrip("/") +  "/" + str(snippet_id).lstrip('/') 
    logger.info(f"mount_path={mount_path}")

    # create Doc object 
    doc = DataStudioUserDoc.from_dict({
        'namespace': get_selected_namespace_or_default(),
        'product_name': os.getenv("DOC_API_PRODUCT_NAME"),
        'file_name': snippet_id,
        'file': file_obj,
        'file_content': snippet_content,
        'description':create_description(os.getenv("DOC_API_PRODUCT_NAME"), params.get('description', 'undefined')),
        'labels': labels if labels else get_default_product_labels(),
        'mountPath': mount_path,
        'is_text': isinstance(snippet_content, str) 
    })

    # use DataStudioDocClient
    doc_client = create_client({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": get_selected_namespace_or_default(),
        "timeout": 5
    })

    result = doc_client.create(doc)

    if result:
        return {"result": "ok", "reason": "", "doc": jsons.dump(doc)}, 200
    else:
        return {"result": "error", "reason": "failed to save the snippet."}, 400


def is_pod_default_object_like_user_doc( item ) -> bool:
    """item is a dictionary-like objec.

    - for every item, if `metadata` can not be found, return False
    - for every item, if `metadata` is an empty dict, return False
    - for every item, if `metadata` has no `name` field, return False
    - for every item, if item.get('spec').get('volumes')[0].get('configMap').get('name') is None, return False
    - for every item, if item.get('spec').get('volumeMounts')[0].get('subPath') is None, return False
    - for every item, if item.get('spec').get('desc') is None, return False
    - for every item, if item.get('metadata').get('creationTimestamp') is None, return False
    - for every item, if item.get('spec').get('volumeMounts')[0].get('mountPath') is None, return False

    """
    if 'metadata' not in item:
            return False
        
    if not item.get('metadata'):
        return False
    
    if 'name' not in item.get('metadata'):
        return False
    
    if 'spec' not in item:
        return False

    if len(item.get('spec').get('volumes')) == 0:
        return False
    
    try:
        if item.get('spec').get('volumes')[0].get('configMap').get('name') is None:
            return False
        
        if item.get('spec').get('volumeMounts')[0].get('subPath') is None:
            return False
        
        if item.get('spec').get('desc') is None:
            return False
        
        if item.get('metadata').get('creationTimestamp') is None:
            return False
        
        if item.get('spec').get('volumeMounts')[0].get('mountPath') is None:
            return False

    except Exception as e:
        logger.debug(f"error checking the item: {e}")
        return False
    
    return True

def pod_default_list_has_user_docs( json_obj ) -> bool:
    """looks into the json object from the remote response of pod-default. see if there is any use doc has been created.
    
    The flow:

    - if `api_version` can not be found at the root level, return False
    - if `items` can not be found at the root level, return False
    - if `items` is an empty list, return False
    - iterate every `item` in `items`, 
        validate the item by `is_pod_default_object_like_user_doc`
        once found a valid item, return True
    - if no valid item found, return False

    """
    if 'apiVersion' not in json_obj:
        return False
    
    if 'items' not in json_obj:
        return False
    
    if len(json_obj.get('items')) == 0:
        return False
    
    for item in json_obj.get('items'):
        if is_pod_default_object_like_user_doc(item):
            return True
        
    return False

def config_map_list_has_user_doc( json_obj ) -> bool:
    """looks into the json object from config-map api. see if there is any user doc has been created"""
    return True

def get_default_product_labels() -> dict:
    """returns the default product labels"""
    return { DEFAULT_LABEL_FOR_PRODUCT_NAME: os.getenv("DOC_API_PRODUCT_NAME"), 
             DEFAULT_LABEL_FOR_DOC_VERSION: DOC_VERSION }

def get_selected_namespace_or_default() -> str:
    """returns the selected namespace or default(from env)"""
    DEAFULT = os.getenv("DOC_API_NAMESPACE")
    try:
        if 'selected_namespace' in session: 
            return session.get('selected_namespace')
        else:
            return DEAFULT
    except Exception as e:
        logger.warning(f"error getting the selected namespace: {e}")
        return DEAFULT