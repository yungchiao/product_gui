import pytest
import os
from beaver_api import get_k8s_connected
import logging

@pytest.mark.skip(reason="won't release this feature")
def test_oc_login_should_fail_when_no_credentials_or_endpoint():
    os.environ["OC_LOGIN_CREDENTIALS"] = ""
    os.environ["OC_LOGIN_ENDPOINT"] = ""
    
    assert get_k8s_connected() is False

@pytest.mark.skip(reason="won't release this feature")
def test_oc_login_should_success_when_valid_credentials_and_endpoint():
    pytest.skip("for security concer, we're not trying with real password.")
    # for security concern, do not share this 
    # os.environ["OC_LOGIN_CREDENTIALS"] = "PASS THIS BEFORE RUNNING PYTEST - export OC_LO=PASSWORD"
    os.environ["OC_LOGIN_ENDPOINT"] = "https://api.csc.ivan-beaver-test.cfhlab.studio:6443"
    assert get_k8s_connected() is True

@pytest.mark.skip(reason="won't release this feature")
def test_oc_login_should_success_when_invalid_credentials_and_endpoint():
    # for security concern, do not share this 
    os.environ["OC_LOGIN_CREDENTIALS"] = "OBVIOUSLY INCORRECT PASSWORD"
    os.environ["OC_LOGIN_ENDPOINT"] = "https://api.csc.ivan-beaver-test.cfhlab.studio:6443"
    assert get_k8s_connected() is False

    