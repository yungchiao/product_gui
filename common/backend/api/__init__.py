import logging

from .user import User
from .authentication import AnonymousLdapAuthentication, Authentication, KubeflowAuthentication, LdapAuthentication
from .authorization import AnonymousLdapAuthorization, Authorization, KubeflowAuthorization, LdapAuthorization
from .config import Env, Mode, Config


LOG_FORMAT = "%(asctime)s | %(name)s | %(levelname)s | %(message)s"

# TODO: remove this class.
class API:

    __api:'API'

    def get():
        """gets the only api instance at runtime."""
        return API.__api

    def init(config:Config):
        """create or get related comps."""

        if config is None:
            raise Exception("Null Config is not allowed. Call Config.from_env() to create a new one.")

        if config.mode == Env.Dev:
            logging.basicConfig(format=LOG_FORMAT, level=logging.DEBUG)
        else:
            logging.basicConfig(format=LOG_FORMAT, level=logging.INFO)

        logger = logging.getLogger(__name__)
        logger.info(f'API is creating by Config={config}')


        api = API()

        if config.mode == Mode.Standalone:
            api.__authn = AnonymousLdapAuthentication() if config.enable_anonymous_user else LdapAuthentication()
            api.__authz = AnonymousLdapAuthorization() if config.enable_anonymous_user else LdapAuthorization()
        elif config.mode == Mode.Kubeflow:
            api.__authn = KubeflowAuthentication()
            api.__authz = KubeflowAuthorization()
            # init all comps.

        API.__api = api
        return api


    def __init__(self):
        self.__authn = None
        self.__authz = None

    def authn(self) -> Authentication:
        return self.__authn

    def authz(self) -> Authorization:
        return self.__authz

    
