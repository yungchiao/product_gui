
from abc import ABC, abstractmethod
import datetime
import uuid

import requests


class Doc:
    """
    This data model represents the user's document. This model should able to store various types of documents.
    For our product, documents can be code snippets, config files, etc.

    The class should have an identifier-like property, so that the client can identify the document.
    
    """
    def __init__(self, content: any, id=None):
        self._content = content
        if id is None:
            id = uuid.uuid4().hex[:6]
        self._id = id
    
    @property
    def content(self):
        return self._content
    
    @content.setter
    def content(self, new_content):
        self._content = new_content

    @property
    def id(self):
        return self._id
    
    @id.setter
    def id(self, new_id):
        self._id = new_id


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
    def build(self, product_name: str, name: str, file_extension: str = None) -> str:
        """Build a file name from user input name and file extension"""
        
        # if file_extension is None, return without extension
        if file_extension is None:
            return f'{product_name}-{name}-{self.timestamp()}'
        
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
        _id = uuid.uuid4().hex[:6]
        return Doc(id=_id, content=raw)
    

class PodDefaultDoc(Doc):
    """
    Represents a K8S pod-default content.
    """
    pass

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
    def list(self):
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



class DocApiClient(DocClient):
    """
    Purpose
    ====

    Implementation of DocClient that interacts with a remote API.
    This class will call Restful API to perform CRUD operations on user's document. But these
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
        self.host:str = None
        self.product_name:str = None
        self.namespace:str = None
        self._endpoints:dict = None

    def ensure_options(self):
        """ensure required options are set"""
        if self.host is None:
            raise Exception("host is not set")
        if self.product_name is None:
            raise Exception("product_name is not set")
        if self.namespace is None:
            raise Exception("namespace is not set")

    def generate_endpoints(self, force: bool = False):
        if not force and self._endpoints is not None:
            return self._endpoints
        
        self.ensure_options()
        self._endpoints = {}
        self._endpoints['info'] = f"{self.host}/info"
        self._endpoints['doc'] = f"{self.host}/doc"
        self._endpoints['list'] = f"{self.host}/doc/list"
        return self._endpoints
    
    @property
    def endpoints(self):
        return self._endpoints

    def create(self, doc: Doc):
        self.generate_endpoints()
        # doc.content is a file
        # doc.id is the file name
        # use POST to upload the file
        resp = requests.post(self.endpoints['doc'], data=doc.content)
        if not resp.ok:
            resp.raise_for_status()

        return resp.ok

    
    def update(self, doc: Doc):
        self.generate_endpoints()
        if doc.id is None:
            raise Exception("doc.id is not set")
        
        resp = requests.post(f"{self.endpoints['doc']}/{doc.id}", data=doc.content)
        if not resp.ok:
            resp.raise_for_status()
        return resp.ok
    
    def list(self) -> DocCollection:
        """list all documents from the server by user's namespace"""
        self.generate_endpoints()
        resp = requests.get(self.endpoints['list'])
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
        return DocCollection(items)
    
    def delete(self, doc: Doc):
        if doc is None:
            raise Exception("doc is not set")
        
        if doc.id is None:
            raise Exception("doc.id is not set")
        
        self.generate_endpoints()
        resp = requests.delete(f"{self.endpoints['doc']}/{doc.id}")
        if not resp.ok:
            resp.raise_for_status()
        return resp.ok
    
        
    
    def get_info(self) -> any:
        """GET /info from the server"""
        self.generate_endpoints()
        resp = requests.get(self.endpoints['info'])
        if not resp.ok:
            resp.reaise_for_status()

        return resp.ok
    
    def get_doc(self, params: dict) -> Doc:
        """Gets a document by params.
        via GET /doc?params"""

        self.generate_endpoints()
        resp = requests.get(self.endpoints['doc'], params=params)
        if not resp.ok:
            resp.raise_for_status()
        doc = Doc(content=resp.content)
        return doc


def create_client(options:dict = None) -> DocClient:
    """The factory method to get a DocClient instance. You should get a client object by this method.
    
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
    
    return client