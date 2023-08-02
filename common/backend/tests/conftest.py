# ==== Reason ====

# rshiue(2023-07-23):
# BEFORE every test case executes, the fixture(s) will be called. 
# so the operations in the fixture have to be isolated from each other.
# That's why the module-level blueprint registrations failed all the time, when we call create_app() -- includes
# a few blueprint registrations to the SAME blueprint objects -- inside a fixture function.
# We should create a reusable fixture that crates flask app for testing. 

# ==== Shared fixtures for backend tests === 
# Our create_app() routine will regsiter a set of BluePrints.
# You still can call create_app() in any children test cases. But you need to be sure to make BluePrints locally not module-level. 
# For sake of simplicity, use fixtures :)
# Learn more about pytest fixtures: https://docs.pytest.org/en/6.2.x/fixture.html
# Blueprint detials from Flask Github: https://github.com/pallets/flask/issues/4786#issuecomment-1431517205

import logging
import os
from unittest.mock import Mock
import pytest

from flask import Flask
from api.base_app import create_app

from api.config import Config

logger = logging.getLogger(__name__)

STATIC_FOLDER = os.path.join(os.path.abspath(os.path.dirname(__file__)), "static")
TEMPLATE_FOLDER = os.path.join(os.path.abspath(os.path.dirname(__file__)), "templates")

@pytest.fixture
def app(caplog):
    """create a  standalone app for testing."""
    caplog.set_level(logging.INFO)
    
    print(">>>fixture standalone create_app() called")

    cfg = Config.from_env()
    _app = create_app(name="DEFAULT_APP", config=cfg)
    _app.config.update({
        'TESTING': True,
    })

    return _app

@pytest.fixture
def client(app):
    """Returns a test client for the app."""
    yield app.test_client()

@pytest.fixture
def k8s_app(monkeypatch):
    """create a k8s-enabled app for testing."""
    print(">>>fixture k8s create_app() called")
    cfg = Config.from_env()
    cfg.static_folder = STATIC_FOLDER

    _app = create_app(name="DEFAULT_K8S_APP", config=cfg, k8s_app=True) # enable k8s_app
    _app.config["STATIC_DIR"] = STATIC_FOLDER

    _app.config.update({
        'TESTING': True,
    })
    yield _app

    monkeypatch.setenv("DS_DEPLOYMENT", "False") # disable k8s

@pytest.fixture
def k8s_client(k8s_app):
    """Returns a test client for the app."""
    yield k8s_app.test_client()