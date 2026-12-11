from typing import Protocol

from wasl.modules.identity.domain.value_objects import PasswordHash


class PasswordHasher(Protocol):
    def hash(self, plain_password: str) -> PasswordHash: ...

    def verify(
        self,
        plain_password: str,
        password_hash: PasswordHash,
    ) -> bool: ...
