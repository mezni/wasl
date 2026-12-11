from typing import Protocol

from wasl.modules.identity.application.ports.repositories import (
    RoleRepository,
    UserRepository,
)


class IdentityUnitOfWork(Protocol):
    users: UserRepository
    roles: RoleRepository

    def commit(self) -> None: ...

    def rollback(self) -> None: ...
