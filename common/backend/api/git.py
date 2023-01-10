from pathlib import Path
from typing import AnyStr, Dict
from flask import Blueprint
from git import Repo, Actor
import logging
import os

logger = logging.getLogger(__name__)

git_bp = Blueprint("snippet_git", __name__)

git_repos = {}

def clone_with_http(http_uri:str, local_dir:str, username, user_email) -> bool:

    if not assert_read_write_to_dir(local_dir):
        logger.warn(f'you have no permission to read-write this dir {local_dir}. This operation aborted')
        return False

    # TODO: move to params
    os.environ['GIT_AUTHOR_EMAIL'] = user_email
    os.environ['GIT_AUTHOR_NAME'] = username
    os.environ['GIT_COMMITTER_EMAIL'] = user_email
    os.environ['GIT_COMMITTER_NAME'] = username

    repo = Repo.clone_from(url = http_uri, to_path = local_dir)
    git_repos[http_uri] = repo

    return True

def set_existed_repo(http_uri, local_dir, username, user_email):
    git_repos[http_uri] = Repo(local_dir)
    os.environ['GIT_AUTHOR_EMAIL'] = user_email
    os.environ['GIT_AUTHOR_NAME'] = username
    os.environ['GIT_COMMITTER_EMAIL'] = user_email
    os.environ['GIT_COMMITTER_NAME'] = username



def push_all_changes(repoId, commit_msg:str, push:bool=False):
    if not git_repos.get(repoId):
        logger.log(f"no repository found by {repoId}. Nothing commits.")
        return

    if not commit_msg:
        raise ValueError("commit_msg is required")

    r:Repo = git_repos.get(repoId)
    r.git.add('.')
    r.index.commit(commit_msg)
    logger.info("ok. new commit added")
    if push:
        r.remote().push()
        logger.info("the changes have been pushed")
    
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
    configs["GIT_ACCESS_TOKEN"] =  os.getenv("GIT_ACCESS_TOKEN", "ce4146ee20b24c81e82e203aca88105b4a19ce73")
    configs["GIT_REPO_URL"] =  os.getenv("GIT_REPO_URL", "gitea-http-default.apps-crc.testing/data-studio-org/alice.git")
    # configs["GIT_LOCAL_DIR"] =  os.getenv("GIT_LOCAL_DIR", "./default-git-repo")
    configs["GIT_LOCAL_DIR"] =  os.getenv("GIT_LOCAL_DIR", "/Users/rshiue/projects/foobar/")
    configs["GIT_URI"] = f'{configs["GIT_REPO_SCHEME"]}{configs["GIT_ACCESS_TOKEN"]}@{configs["GIT_REPO_URL"]}'

    return configs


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
        repo = Repo.clone_from(url = url, to_path = cfg["GIT_LOCAL_DIR"])
        git_repos[url] = repo

    return {"result": "ok", "localPath": cfg["GIT_LOCAL_DIR"], "remoteUri": url}, 200

@git_bp.route("local_dir_list", methods=["GET"])
def get_local_dir_list():
    cfg = get_configs_from_env()
    repo = git_repos[cfg["GIT_URI"]]
    return {"result":  os.listdir(Path(cfg["GIT_LOCAL_DIR"])) }, 200
