import logging
from abc import ABC, abstractmethod

from .user import Permission, User

log = logging.getLogger(__name__)

class Authorization(ABC):
    """Authoriza the users.
    會有兩種:
    1. 全部都可用 - 適用於 standalone 的 GUI 模式
    2. 在 Kubeflow - 用 k8s 的 RBAC 方式
    """

    @abstractmethod
    def authorize(self, user:User) -> User:
        pass


class NullAuthorization(Authorization):

    def authorize(self, user: User) -> User:
        user._permission_map = []
        return user


class LdapAuthorization(Authorization):

    def authorize(self, user: User) -> User:
        # TODO: implement LDAP integration
        user.get_authorized_map()

        return user


class AnonymousLdapAuthorization(LdapAuthorization):

    def authorize(self, user: User) -> User:

        if user.is_anonymous:
            user._permission_map = [Permission.LOGIN, Permission.LOGOUT]
        else:
            # TODO - implement authroization by LDAP
            pass

        return user

class KubeflowAuthorization(Authorization):

    def authorize(self, user: User) -> User:
        user.is_anonymous = False

        # TODO: implement Kubeflow authorization
        user._permission_map = []
        return user

