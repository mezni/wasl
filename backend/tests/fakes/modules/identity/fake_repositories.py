from wasl.modules.identity.application.ports.unit_of_work import (
    IdentityUnitOfWork,
)
from wasl.modules.identity.domain import (
    Email,
    Role,
    RoleName,
    User,
)


class FakeUserRepository:
    def __init__(self) -> None:
        self.items: list[User] = []

    def exists_by_email(self, email: Email) -> bool:
        return any(user.email == email for user in self.items)

    def add(self, user: User) -> None:
        self.items.append(user)


class FakeRoleRepository:
    def __init__(self) -> None:
        self.items: list[Role] = []

    def get_by_name(self, name: RoleName) -> Role | None:
        return next(
            (role for role in self.items if role.name == name),
            None,
        )

    def exists_by_name(self, name: RoleName) -> bool:
        return self.get_by_name(name) is not None

    def add(self, role: Role) -> None:
        self.items.append(role)


class FakeIdentityUnitOfWork(IdentityUnitOfWork):
    def __init__(self) -> None:
        self.users = FakeUserRepository()
        self.roles = FakeRoleRepository()
        self.committed = False
        self.rolled_back = False

    def commit(self) -> None:
        self.committed = True

    def rollback(self) -> None:
        self.rolled_back = True
