import logging
import time
from abc import ABC, abstractmethod
from typing import Dict, Set, Type

from flask import Blueprint, current_app, g, jsonify, session
from flask_login import (current_user, login_user, logout_user,
                         user_unauthorized)
from requests import request
from werkzeug.exceptions import Unauthorized

from .user import AnonymousUser, User

bp = Blueprint("authn", __name__)

logger = logging.getLogger(__name__)


class Authentication(ABC):
    """Authenticate the users.

    預計有三種:
    1. Guest(匿名)
    2. Kubeflow 的 authentication -- 用 USERID_HEADER 在 Http Request 做驗證
    3. Email/Password - LDAP 或其他外部驗證 (西元2023年前不會實作)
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
        raise NotImplementedError()


class KubeflowAuthentication(Authentication):
    def authenticate(self, user) -> User:
        raise NotImplementedError()


def always_anonymous_user(user_id: str) -> Type[User]:
    if user_id is None:
        if current_app.config.get("app_config").enable_anonymous_user:
            return AnonymousUser()
        else:
            return None
    else:
        return None


@bp.route("/anonymous_login", methods=["POST"])
def login() -> Dict:

    from . import API

    app_config = current_app.config.get("app_config")

    if app_config.enable_anonymous_user:
        if current_user is None:
            login_user(AnonymousUser())
            API.get().authz().authorize(current_user)

        logger.info(f"current_user={current_user}")
    else:
        """implements the email/password login here."""
        return Unauthorized("You need to authenticate first to use Lab product API.")

    return {"result": "ok"}


@bp.route("/logout", methods=["POST"])
def logout():
    if current_user:
        logger.info(f"trying to logout current user {current_user}")
        logout_user()
        return {"result": "ok"}
    else:
        raise Unauthorized("Not logged in.")


@bp.before_app_request
def check_authentication():
    # TODO : 有接 k8s 再做. 現在沒時間做
    pass
