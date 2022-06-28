from flask import jsonify

def success_response(data_field=None, data=None):
    # user = "authn.get_username()"
    user = "FAKE USER"
    resp = {"status": 200, "success": True, "user": user}
    if data_field is None and data is None:
        return jsonify(resp)

    resp[data_field] = data
    return jsonify(resp)


def failed_response(msg, error_code):
    # user = authn.get_username()
    user = "FAKE USER"
    resp = {
        "success": False,
        "log": msg,
        "status": error_code,
        "user": user,
    }

    return resp, error_code

