import logging
from flask import Blueprint

logger = logging.getLogger(__name__)

bp = Blueprint("auth_standalone", __name__)

@bp.route("/login", methods=["POST"])
@bp.route("/anonymous_login", methods=["POST"])
def standalone_login():
    logger.info("standalone login")
    return {"result":"ok", "user": "GUEST", "features": []}