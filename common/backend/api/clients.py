
from api.clients import Doc


class Doc:
    """
    This data model represents the user's document. This model should able to store various types of documents.
    For our product, documents can be code snippets, config files, etc.

    The class should have an identifier-like property, so that the client can identify the document.
    
    """
    def __init__(self, id, content):
        self._content = content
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

    

class DocClient:
    """
    To perform CRUD operations on user's document. 

    This class abstracts the general CRUD operations on user's document. It expose the following methods:
        - create
        - update
        - list
        - delete

    e.g. The user creates code snippets. The code snippets are stored somewhere that only the client will know.
    e.g.2 The user creates some config files. The client can store them and delete them.

    In real world, the client might interact with a remote API or a local file system, or a database.
    The class is meant to be used by the backend API of all our products. You should not invole any product-specific
    logic in this class.

    """

    
    def create(self, doc: Doc):
        """
        Create a new document.
        """
        pass

    def delete(self, doc: Doc):
        """
        Delete a document.
        """
        pass


    def list(self, doc: Doc):
        """
        List all documents.
        """
        pass

    def update(self, doc: Doc):
        """
        Update a document.
        """
        pass



class DocApiClient(DocClient):
    """
    Implementation of DocClient that interacts with a remote API.
    This class should call Restful API to perform CRUD operations on user's document.
    """

    def __init__(self, endpoint, product_name, namespace ) -> None:
        """
        TODO: unsure the endpoint, product_name, namespace are required or not.
        """
        super().__init__()
        self._endpoint = endpoint
        self._product_name = product_name
        self._namespace = namespace

    def create(self, doc: Doc):
        return super().create(doc)
    
    def update(self, doc: Doc):
        return super().update(doc)
    
    def list(self, doc: Doc):
        return super().list(doc)
    
    def delete(self, doc: Doc):
        return super().delete(doc)
    


