from pathlib import Path
from typing import AnyStr, Dict
from flask import Blueprint
from git import Repo, Actor
import logging
import os

logger = logging.getLogger(__name__)

git_bp = Blueprint("snippet_git", __name__)

git_repos = {}

"""NOTE(2023-06-20): this class will be removed.
per DataStudio 0.9. The remote service will expose API for the client to perform operations.
We don't directly interact with the git repo anymore.

"""

def push_all_changes(repoId, commit_msg:str, push:bool=False):
    """把當前 git 專案下的變更全部 commit & push"""
    if not git_repos.get(repoId):
        logger.log(f"no repository found by {repoId}. Nothing commits.")
        return

    if not commit_msg:
        raise ValueError("commit_msg is required")

    r:Repo = git_repos.get(repoId)
    r.git.add('.')
    r.index.commit(commit_msg)
    logger.info("ok. new commits added")
    if push:
        r.remote().push()
        logger.info("ok. the changes have been pushed")
    
def get_configs_from_env() -> Dict:
    from .kubeflow.crud_backend import authn
    configs = {}
    username = authn.get_username()
    if username is not None:
        configs["username"] = username
        configs["GIT_AUTHOR_EMAIL"] = username
        configs["GIT_AUTHOR_NAME"] = username.split("@")[0]
        configs["GIT_COMMITTER_EMAIL"] = os.getenv('GIT_COMMITTER_EMAIL')
        configs["GIT_COMMITTER_NAME"] = os.getenv('GIT_COMMITTER_NAME')
    else:
        configs["username"] = "undefined"

    configs["GIT_REPO_SCHEME"] = os.getenv("GIT_REPO_SCHEME", "http://")

    # !!DEV ONLY!! the token should be passed via environment variables
    configs["GIT_ACCESS_TOKEN"] =  os.getenv("GIT_ACCESS_TOKEN", "7f70dcac620672bf330d783f0f46994b75e6b415")
    configs["GIT_REPO_URL"] =  os.getenv("GIT_REPO_URL", "gitea-http-kubeflow.apps-crc.testing/data-studio-org/alice.git")
    configs["GIT_LOCAL_DIR"] =  os.getenv("GIT_LOCAL_DIR", "/tmp/datastudio-git")
    configs["PRODUCT_NAME"] = os.getenv("PRODUCT_NAME", "tumblebug")
    configs["GIT_URI"] = f'{configs["GIT_REPO_SCHEME"]}{configs["GIT_ACCESS_TOKEN"]}@{configs["GIT_REPO_URL"]}'

    # the user can be vary and maps to different git repo
    ext_cfg = get_git_config_from_secret()
    if ext_cfg and username:
        user_repo_uri = ext_cfg["org"]["data-studio-org"][username]
        logger.info(f"git url updated via k8s secret={user_repo_uri}")
        configs["GIT_URI"] = user_repo_uri
        configs["GIT_LOCAL_DIR"] = "/tmp/" + get_user_repo_name(user_repo_uri)
        logger.info(f"user repo name to use={configs['GIT_LOCAL_DIR']}")

    return configs

def get_user_repo_name(repo_url:str) -> str :
    """get the repo name from the repo url.
    example: "http://338d41f797acace953c3bac0ae474d676e6be1b2@gitea-http-kubeflow.apps-crc.testing/data-studio-org/lab-user1.git"
    will returns "lab-user1.git"
    
    """
    return repo_url.split("/")[-1]

@git_bp.route("/configs", methods=["GET"])
def get_git_configs():
    """gets all environments to this git serivce"""
    if get_configs_from_env() is None:
        return {"result": None, "reason": "no auth"}
    
    return get_configs_from_env()

@git_bp.route("init_repo", methods=["POST"])
def init_repo():
    cfg = get_configs_from_env()
    path = Path(cfg["GIT_LOCAL_DIR"])
    url = cfg["GIT_URI"]
    logger.info(f'initing repo url = {url} at local path = {cfg["GIT_LOCAL_DIR"]}')
    if path.exists() and path.is_dir():
        # reconnect
        if not git_repos.get(url):
            git_repos[url] = Repo(cfg["GIT_LOCAL_DIR"])
        
    else:
        logger.info("repo not existed, start cloning...")
        repo = Repo.clone_from(url = url, to_path = cfg["GIT_LOCAL_DIR"])
        git_repos[url] = repo

    return {"result": "ok", "localPath": cfg["GIT_LOCAL_DIR"], "remoteUri": url}, 200

@git_bp.route("local_dir_list", methods=["GET"])
def get_local_dir_list():
    cfg = get_configs_from_env()
    repo = git_repos[cfg["GIT_URI"]]
    return {"result":  os.listdir(Path(cfg["GIT_LOCAL_DIR"] + "/" + cfg["PRODUCT_NAME"])) }, 200


def get_git_config_from_secret():
    """讀取 k8s 注入的 secret file"""
    file = Path(os.getenv("GIT_CONFIG_FILE", ""))
    try:
        with open(file, 'r') as config:
            import json 
            data = json.load(config)
    except Exception as e:
        logger.error(f"Error when loading git config file. tried path={os.getenv('GIT_CONFIG_FILE')}")
        logger.error(e)
        return None
    return data