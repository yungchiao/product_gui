import functools
import json

from flask import request
from werkzeug.exceptions import BadRequest


class RequestBody:
    """a common data model to store the details of client request."""

    def __init__(self):
        self.product:dict = { 'name': '', 'version': ''}
        self.action:str = ''
        self.params:dict = {}

    def __repr__(self) -> str:
        return json.dump(self)

def ensure_request_content(methods=["POST"]):
    """An annotation to ensure the incoming request body has correct schema.
    The system will return bad-request if not valid."""

    def validator(func):
        @functools.wraps(func)
        def wrapper_request_function(*args, **kwargs):
            if request.method not in methods:
                raise BadRequest('method not accept')

            if not request.content_type:
                raise BadRequest("content type not accepatable.")

            if not request.mimetype == 'application/json':
                raise BadRequest("mime type must be application/json")

            # TODO: we may use https://json-schema.org/ to validate the schema of json data.
            data = request.get_json()

            if "product" not in data:
                raise BadRequest("product field not found")

            if "action" not in data:
                raise BadRequest("action field not found")
                
            if "params" not in data:
                raise BadRequest("params field not found")
                
            return func(*args, **kwargs)
        return wrapper_request_function
    
    return validator