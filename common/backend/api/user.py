
from enum import Enum
from flask_login import AnonymousUserMixin, UserMixin
from typing import Dict, List, Set

class Permission(Enum):
    PROFILE = "PROFILE"
    LOGIN = "LOGIN"
    LOGOUT = "LOGOUT"



class User(UserMixin):
    """This tells all details about the user of the product UI."""

    def __init__(self, user_id:str) -> None:
        super().__init__()
        self.id = user_id
        self._permission_map:List[Permission] = []

    def get_authorized_map(self) -> List[Permission]:
        """get a Dict to represent what rols/permission has been authorized."""
        return self._permission_map

class AnonymousUser(AnonymousUserMixin):

    def __init__(self, user_id:str) -> None:
        super().__init__()
        self.__id = user_id
        self._permission_map = []
    
    def get_id(self):
        return self.__id
    
    def get_authorized_map(self) -> List[Permission]:
        return self._permission_map

