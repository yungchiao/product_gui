import logging
import time
from tkinter import E
from typing import Dict, Set, Type

from flask_login import current_user, login_user, logout_user, user_unauthorized
from requests import request
from werkzeug.exceptions import Unauthorized

from .config import Config

from .user import AnonymousUser, User
from abc import ABC, abstractmethod
from flask import Blueprint, current_app, jsonify, session, g

bp = Blueprint("authn", __name__)

logger = logging.getLogger(__name__)


class Authentication(ABC):
    """Authenticate the users.

    預計有三種:
    1. Guest(匿名)
    2. Kubeflow 的 authentication -- 用 USERID_HEADER 在 Http Request 做驗證
    3. Email/Password - LDAP 或其他外部驗證 (2023前不會實作)
    """

    def __init__(self) -> None:
        pass

    @abstractmethod
    def authenticate(self, user) -> User:
        pass


class LdapAuthentication(Authentication):
    def authenticate(self, user) -> User:
        raise NotImplementedError()


class AnonymousLdapAuthentication(LdapAuthentication):
    def authenticate(self, user: User) -> User:
        if user is None:
            raise Exception("user can not be None")

        logger.info(f"starting to authenticating user={user.get_id()}")

        time.sleep(1)
        return user


class KubeflowAuthentication(Authentication):
    def authenticate(self, user) -> User:
        raise NotImplementedError()


users: Dict[str, User] = {}
"""global user pool"""


def get_user(user_id: str) -> Type[User]:
    """Gets the user object by user id. Get User.get_id() for the key."""
    return users[user_id]


@bp.route("/authenticate", methods=['POST'])
def login() -> Dict:

    from . import API
    app_config = current_app.config.get('app_config')

    current_user: Type[User] = None

    logger.info(f"authenticating user={current_user}")

    if app_config.enable_anonymous_user:
        if not "_user_id" in session or session["_user_id"] is None:
            import secrets

            user_id = secrets.token_hex()
            user = AnonymousUser(user_id)
            login_user(user=user, remember=False)
            current_user = users[user_id] = user

        else:
            user_id = session["_user_id"]
            current_user = get_user()
            if current_user is None:
                raise Exception("user session not found")
            login_user(current_user)
    else:
        """implements the email/password login here."""
        raise NotImplementedError('not implemented.')

    
    # authorize the user
    API.get().authz().authorize(current_user)

    return {
        "user_id": current_user.get_id(),
        "is_authenticated": current_user.is_authenticated,
    }

@bp.route('/logout', methods=["POST"])
def logout():
    return {'result': 'ok'}

    # should use logout_user() via Flask_Logout
    # if current_user.is_anonymous:
    #     # logout_user() # FIXME: logout_user by Flask_logout should go with proper user_loader()
    #     return {'result': 'ok'}
    # else:
    #     raise Unauthorized("user does not exist.")


@bp.before_app_request
def check_authentication():
    # TODO
    pass
