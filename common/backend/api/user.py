
from enum import Enum
import os
import jsons
from flask_login import AnonymousUserMixin, UserMixin
from typing import Dict, List, Set
from flask import Blueprint, current_app, request, session

from api.datastudio import DEFAULT_LABEL_FOR_PRODUCT_NAME, DataStudioUserDoc, create_description, get_default_product_labels, get_selected_namespace_or_default
from api.clients import DocApiClient

import logging

logger = logging.getLogger(__name__)

# initialize a new Blueprint object for user's document services
bp_user_doc = Blueprint('user_doc', __name__,)



def get_client() -> 'DocApiClient':
    """factory method to get a client object to interact with
    remote services.
    The factory looks into the environment variables:
        - DOC_API_HOST
        - DOC_API_PRODUCT_NAME
        - DOC_API_NAMESPACE
        - DOC_API_TIMEOUT

    """
    from api.datastudio import create_client
    
    client = create_client({
        "host": os.getenv("DOC_API_HOST"),
        DEFAULT_LABEL_FOR_PRODUCT_NAME: os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": get_selected_namespace_or_default(),
        "timeout": os.getenv("DOC_API_TIMEOUT", 3)
    })
    return client



@bp_user_doc.route('/doc/list', methods=['GET'])
def list_user_docs():
    
    """get the user's documentations via DocApiClient.
    """
    client = get_client()

    # gets the namespace from query string
    ns = request.args.get('ns')
    if ns is not None:
        logger.info(f"list_user_docs by ns={ns} ... updated selected namespace")
        session['selected_namespace'] = ns
        client.namespace = ns

    # by default, the list is filtered by product name
    if client.product_name is not None:
        collection = client.list(labelSelector=f"{DEFAULT_LABEL_FOR_PRODUCT_NAME}={client.product_name}")
    else:
        collection = client.list()

    return {'result': "ok", 'data': jsons.dump(collection)}, 200

@bp_user_doc.route('/doc', methods=['POST'])
def create_user_doc():
    """creates a new doc from GUI(user)

    Per [issue](https://lab-prjt-mgmt.cfhlab.studio/issues/4162), 
    the actual description will append timestamp and prodcut name. See `datastudio/create_description()`

    """

    client = get_client()

    # gets file content from POST body. file content is bytes.
    file_object = request.files.get('file')
    file_name = request.form.get('file_name')
    description = request.form.get('description')

    # built the doc from env and user's input
    doc = DataStudioUserDoc.from_dict({
        'file_name': file_name,
        'description': create_description(client.product_name, description),
        'file': file_object.read(),
        'namespace': client.namespace,
        'product_name': client.product_name,
        'labels': get_default_product_labels()
    })

    resp = client.create(doc)

    if resp is not None:
        return {'result': "ok", 'data': resp}, 200
    else:
        return {'result': "error", 'data': None}, 500
    
@bp_user_doc.route('/doc/<string:doc_id>', methods=['DELETE'])
def delete_user_doc(doc_id:str): 
    """Deletes the doc. the doc_id is actually pod-default id for now. (might change in the future)
    """
    client = get_client()
    doc = client.get_doc(doc_id)
    if doc is None:
        return {'result': "error", 'reason': 'This doc not found. we can not delete.'}, 500
    
    isOK = client.delete(doc)
    if isOK:
        return {'result': "ok", 'id': doc_id}, 200
    return {'result': "error"}, 500
    
@bp_user_doc.route('/doc/<string:doc_id>', methods=['GET'])
def get_user_doc_details(doc_id:str):
    """gets the complete detail of the doc. the doc_id is actually pod-default id for now. (might change in the future)
    """
    client = get_client()
    doc = client.get_doc(doc_id)
    if doc is not None:
        return {'result': "ok", 'data': jsons.dump(doc) }, 200
    return {'result': "error"}, 500


@bp_user_doc.route('/ns/<string:ns>', methods=['POST'])
def set_user_namespace(ns:str):
    """save selected namespace in global variable.
    """
    # check if the string is safe
    if not ns.isalnum():
        return {'result': 'error', 'reason': 'invalid namespace'}, 500

    # if ns is empty string, raise error
    if ns == '':
        return {'result': 'error', 'reason': 'empty namespace'}, 500
    
    logger.info(f"user set namespace to {ns}")
    session['selected_namespace'] = ns
    return { 'result': 'ok', 'namespace': ns }, 200


class Permission(Enum):
    PROFILE = "PROFILE"
    LOGIN = "LOGIN"
    LOGOUT = "LOGOUT"



class User(UserMixin):
    """This tells all details about the user of the product UI."""

    def __init__(self, user_id:str) -> None:
        super().__init__()
        self.id = user_id
        self._permission_map:List[Permission] = []

    def get_authorized_map(self) -> List[Permission]:
        """get a Dict to represent what rols/permission has been authorized."""
        return self._permission_map

class AnonymousUser(AnonymousUserMixin):

    def __init__(self) -> None:
        super().__init__()
        self._permission_map = []
    
    def get_authorized_map(self) -> List[Permission]:
        return self._permission_map

