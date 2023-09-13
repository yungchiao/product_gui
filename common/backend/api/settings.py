"""Gets all variables from environments.
有部分來自 KubeFlow, 為了之後整合用的, 在單機運行是用不到的.

"""

import os

# Lab product backend usage
DEFAULT_API_PORT = os.getenv("DEFAULT_API_PORT", 4400)
DEPLOYMENT_MODE = os.getenv("DEPLOYMENT_MODE", "standalone")
DEPLOYMENT_TARGET = os.getenv("DEPLOYMENT_TARGET", "development")
ENALBE_ANONYMOUS_USER = os.getenv("ENALBE_ANONYMOUS_USER", "true").lower() == "true"
# should pass a valid secrets for every product :)
APP_SECRET_KEY = os.getenv("APP_SECRET_KEY", "cfbf477e269b7837c04dd2137202a9b30e38f9edbe7af7b0d78db3cae13d538f")
ENABLE_CORS = os.getenv("ENALBE_CORS", "true").lower() == "true"

# Kubeflow integration usage
SECURE_COOKIES = os.getenv("APP_SECURE_COOKIES", "true").lower() == "true"
DISABLE_AUTH = os.getenv("APP_DISABLE_AUTH", "false").lower() == "true"
USER_HEADER = os.getenv("USERID_HEADER", "kubeflow-userid")
USER_PREFIX = os.getenv("USERID_PREFIX", ":")
APP_PREFIX = os.getenv("APP_PREFIX", "") # 讓 deployment yaml 寫入
# GIT_CONFIG_FILE = os.getenv("GIT_CONFIG_FILE") # deprecated
# 是否在 DataStudio(Kubeflow) 運行
# DS_DEPLOYMENT = os.getenv("DS_DEPLOYMENT", "false").lower() == "true" # 讓 deployment yaml 寫入

def get_app_prefix() -> str:
    """Gets the prefix to visit the application"""
    return os.getenv("APP_PREFIX")

def is_ds_deployment() -> bool:
    """Determine if the current app deployed onto DataStudio."""
    return os.getenv("DS_DEPLOYMENT", "false").lower() == "true"

def get_product_name() -> str:
    """Gets the product name. e.g. aml, tb, mole, whale, beaver etc."""
    return os.getenv("DOC_API_PRODUCT_NAME")