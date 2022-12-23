from typing import AnyStr
from git import Repo, Actor
import logging
import os

logger = logging.getLogger(__name__)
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



def push_all_changes(repoId, commit_msg:str):
    if not git_repos.get(repoId):
        logger.log(f"no repository found by {repoId}. Nothing commits.")
        return

    if not commit_msg:
        raise ValueError("commit_msg is required")

    r:Repo = git_repos.get(repoId)
    r.git.add('.')
    r.index.commit(commit_msg)
    r.remote().push()
    logger.info("the changes have been pushed")
    


def assert_read_write_to_dir(dir) -> bool:
    return True

def checkout():
    pass


def add():
    pass

def push():
    pass

def pull():
    pass

def reset_hard():
    pass

def reset_mixed():
    pass

