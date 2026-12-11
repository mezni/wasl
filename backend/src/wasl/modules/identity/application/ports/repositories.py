from typing import Protocol

from wasl.modules.identity.domain import Email, Role, RoleName, User


class UserRepository(Protocol):
    def exists_by_email(self, email: Email) -> bool: ...

    def add(self, user: User) -> None: ...


class RoleRepository(Protocol):
    def get_by_name(self, name: RoleName) -> Role | None: ...

    def exists_by_name(self, name: RoleName) -> bool: ...

    def add(self, role: Role) -> None: ...
