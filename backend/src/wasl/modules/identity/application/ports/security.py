from typing import Protocol

from wasl.modules.identity.domain import PasswordHash


class PasswordHasher(Protocol):
    def hash(self, plain_password: str) -> PasswordHash: ...
