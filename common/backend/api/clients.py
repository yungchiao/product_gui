from abc import ABC, abstractmethod
from collections import UserDict
import datetime
import uuid

import requests

from api.utils import PushID

__push_id = PushID()


def get_uid() -> str:
    """Gets an ordered uid for Doc object"""
    return __push_id.next_id()

def get_random_uid() -> str:
    """Gets a random uid(unordered) for Doc object"""
    return str(uuid.uuid4())[:8]


class Doc():
    """
    This data model represents the user's document. This model should able to store various types of documents.
    For our product, documents can be code snippets, config files, etc.

    The document model should have an identifier-like property, so that the client can identify the document.
    
    """

    def __init__(self, content: any, id: any = None, description: any = None, is_text: bool = True):
        self.content = content
        if id is None:
            self.id = self.ordered_id = get_uid()
        else:
            self.id = id
            self.ordered_id = get_uid()
        self.description = description
        self.is_text = is_text



class DocFileNameBuilder:
    """Create a file name for all code-generator outputs.
    The spec of the name is: {product_name}-{name}-{timestamp}.{file_extension}
    The timestamp is ISO8601 format but replace `:` with `_` to make it a valid file name.
    
    Valid example:
    ----
    
    - AML-foobar-2020-07-20T10_00_00.py
    - TB-my_fancy_project-2020-07-20T10_00_00.yaml
    - WHL-foooobar-2023-07-04T02_01_42

    Invalid Examples:
    ----
    
    - foobar202007.py
    - foo.txt
    - bar

    Args:
        product_name (str): The name of the product.
        name (str): The name of the file.
        file_extension (str|None): The file extension of the file.
        
    
    """

    def build(self,
              product_name: str,
              name: str,
              file_extension: str = None) -> str:
        """Build a file name from user input name and file extension"""

        # if file_extension is None, return without extension
        if file_extension is None:
            return f'{product_name}-{name}-{self.timestamp()}'

        # if the file_extension starts with any number of '.' or spaces , remove them
        file_extension = file_extension.lstrip().lstrip('.')

        return f'{product_name}-{name}-{self.timestamp()}.{file_extension}'

    def timestamp(self) -> str:
        """Return a timestamp in ISO8601 format"""
        return datetime.datetime.now().strftime("%Y-%m-%dT%H_%M_%S")


class DocCollection:
    """
    Represents a collection of Doc objects.

    """

    def __init__(self, docs: list) -> None:
        # save the raw data
        self._raw = docs
        # iterate the docs and convert to Doc
        self._docs = [self._convert(doc) for doc in docs]

    @property
    def docs(self):
        return self._docs

    def _convert(self, raw: any) -> Doc:
        """convert raw data to Doc object"""
        # create a short uuid
        return Doc(content=raw)

    # override __len__ method to return number of docs
    def __len__(self):
        return len(self._docs)


class DocClient(ABC):
    """
    An abstract class that defines the interface of a DocClient.
    
    To perform CRUD operations on user's document. 

    This class abstracts the general CRUD operations on user's document. It expose the following methods:
        - create
        - update
        - list
        - delete
        - get one doc
        - get healthz(k8s service standard)

    e.g. The user creates code snippets. The code snippets are stored somewhere that only the client will know.
    e.g.2 The user creates some config files. The client can store them and delete them.

    In real world, the client might interact with a remote API or a local file system, or a database.
    The class is meant to be used by the backend API of all our products. You should not invole any product-specific
    logic in this class.

    """

    @abstractmethod
    def create(self, doc: Doc):
        """
        Create a new document.
        """
        pass

    @abstractmethod
    def delete(self, doc: Doc):
        """
        Delete a document.
        """
        pass

    @abstractmethod
    def list(self, **kwargs):
        """
        List all documents.
        """
        pass

    @abstractmethod
    def update(self, doc: Doc):
        """
        Update a document.
        """
        pass

    @abstractmethod
    def get_doc(self, params: dict):
        """
        Gets a document by params.
        """
        pass

    @abstractmethod
    def get_healthz(self) -> bool:
        """Gets the health status of the client."""
        pass


class DocApiClient(DocClient):
    """
    Purpose
    ====

    Implementation of DocClient that interacts with a remote API.
    This class will call RESTful API to perform CRUD operations on user's document. But these
    operations are encapsulated in the class, so the user doesn't need to know the details.

    The user should handle Doc objects only.

    Business Flow Underneeth
    ----
    ConfigMap and PodDefault are bundled to the user data. 
    In detail, one user's code snippet created by the GUI is saved info a config-map AND a pod-default.
    

    Implementations Considerations
    ----
    I was searching a popular way to implement RESTful client. It turned out that OpenAI can generate the client.
    Like K8s client for python, it's actually done by that. However, looking at the API we're building
    so far, it's really simple. So I decided to implement it by myself, using Requests.
    

    """

    def __init__(self) -> None:

        super().__init__()
        self._endpoints: dict = None
        self.host: str = None
        self.product_name: str = None
        self.namespace: str = None
        self.timeout = 3

    def ensure_options(self):
        """ensure required options are set"""
        if self.host is None:
            raise Exception("host is not set")
        if self.namespace is None:
            raise Exception("namespace is not set")

    def generate_endpoints(self, force: bool = False) -> dict:
        if not force and self._endpoints is not None:
            return self._endpoints

        self.ensure_options()
        self._endpoints = {}
        self._endpoints['doc'] = f"{self.host}/namespace/{self.namespace}/configmap"
        self._endpoints['list'] = f"{self.host}/namespace/{self.namespace}/configmaps"
        self._endpoints['healthz'] = f"{self.host}/healthz"
        self._endpoints['poddefault_doc'] = f"{self.host}/namespace/{self.namespace}/poddefault"
        self._endpoints['poddefault_list'] = f"{self.host}/namespace/{self.namespace}/poddefaults"
        self._endpoints['config_map'] = f"{self.host}/namespace/{self.namespace}/configmap"
        return self._endpoints

    @property
    def endpoints(self):
        return self._endpoints

    def create(self, doc: Doc) -> any:
        """To be overridden by subclasses. This is a generic solution."""
        self.generate_endpoints()

        URL = self.endpoints['doc']
        # mock impl. see DataStudioDocClient for real impl.
        resp = requests.post(URL, data=doc.content, timeout=self.timeout)
        if not resp.ok:
            resp.raise_for_status()

        return resp.ok

    def update(self, doc: Doc):
        self.generate_endpoints()
        if doc.id is None:
            raise Exception("doc.id is not set")

        resp = requests.post(f"{self.endpoints['doc']}/{doc.id}",
                             data=doc.content,
                             timeout=self.timeout)
        if not resp.ok:
            resp.raise_for_status()
        return resp.ok

    def list(self, **kwargs) -> list:
        """list all documents from the server by user's namespace"""
        self.generate_endpoints()
        resp = requests.get(self.endpoints['list'], params=kwargs, timeout=self.timeout)
        if not resp.ok:
            resp.raise_for_status()
        return self.make_list_result(resp)

    def make_list_result(self, resp: requests.Response):
        """make domain object from the response of list operation.
        """

        if not resp.ok:
            resp.raise_for_status()

        # per API doc, gets the list of item from `items` field
        data = resp.json()
        items = data.get('items')
        if len(items) > 0 :
            return DocCollection(items).docs
        else:
            return []

    def delete(self, doc: Doc):
        if doc is None:
            raise Exception("doc is not set")

        if doc.id is None:
            raise Exception("doc.id is not set")

        self.generate_endpoints()
        resp = requests.delete(f"{self.endpoints['doc']}/{doc.id}", timeout=self.timeout)
        if not resp.ok:
            resp.raise_for_status()
        return resp.ok

    def get_healthz(self) -> bool:
        """GET /info from the server"""
        self.generate_endpoints()
        resp = requests.get(self.endpoints['healthz'], timeout=self.timeout)
        if not resp.ok:
            resp.reaise_for_status()

        return resp.ok

    def get_doc(self, params: [dict, str]) -> Doc:
        """Gets a document by params.
        via GET /doc?params"""

        self.generate_endpoints()
        resp = requests.get(self.endpoints['doc'],
                            params=params,
                            timeout=self.timeout)
        if not resp.ok:
            resp.raise_for_status()
        doc = Doc(content=resp.content)
        return doc


def create_client(options: dict = None) -> DocClient:
    """The factory method gets you a DocClient instance.
    
    Args:
        options (any): the options to create a DocClient instance
    
    Returns:
        DocClient: a DocClient instance

    """

    client = DocApiClient()

    if options is not None:
        client.host = options.get('host')
        client.product_name = options.get('product_name')
        client.namespace = options.get('namespace')
        client.timeout = options.get('timeout', 3)

    return client