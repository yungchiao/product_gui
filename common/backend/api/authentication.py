import logging
from typing import Dict, Set, Type, List

from flask import Blueprint, current_app, g, jsonify, session
from requests import request
from werkzeug.exceptions import Unauthorized

from api.kubeflow.crud_backend import settings
from api.settings import DS_DEPLOYMENT
from .kubeflow.crud_backend import authn


from api.kubeflow.crud_backend.authn import no_authentication
bp = Blueprint("authn", __name__)

logger = logging.getLogger(__name__)


@bp.route("/login", methods=["POST"])
@bp.route("/anonymous_login", methods=["POST"]) # 向後相容用的. 之後統一用 login
@no_authentication
def try_login() -> Dict:
    """沿用 Kubeflow 的 authentication 流程. 
    這個方法是先驗證 header 是否有注入 user 物件.
    後續可以接自定流程"""
    if settings.DISABLE_AUTH:
        # anonymous login
        return {"result": "ok", "user": 'GUEST', "features": get_features()}
    
    user = authn.get_username()
    
    if not user:
        logger.info("can not find user")
        return Unauthorized("unable to find user auth")

    return {"result": "ok", "user": user, "features": get_features()}


@bp.route("/logout", methods=["POST"])
def logout():
    return "not supported", 500


def get_features() -> List:
    """根據系統設定回傳能使用的功能"""
    from .settings import GIT_CONFIG_FILE
    features = []

    if GIT_CONFIG_FILE:
        features.append('git')

    if settings.DISABLE_AUTH:
        features.append('no_auth')

    return features
