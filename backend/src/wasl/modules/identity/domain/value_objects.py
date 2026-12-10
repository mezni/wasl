import re
from dataclasses import dataclass
from uuid import UUID, uuid4

from wasl.modules.identity.domain.exceptions import InvalidEmailError


@dataclass(frozen=True)
class UserId:
    value: UUID

    @classmethod
    def generate(cls) -> "UserId":
        return cls(uuid4())

    @classmethod
    def from_string(cls, value: str) -> "UserId":
        return cls(UUID(value))


@dataclass(frozen=True)
class RoleId:
    value: UUID

    @classmethod
    def generate(cls) -> "RoleId":
        return cls(uuid4())

    @classmethod
    def from_string(cls, value: str) -> "RoleId":
        return cls(UUID(value))


@dataclass(frozen=True)
class Email:
    value: str

    def __post_init__(self) -> None:
        normalized = self.value.strip()

        if not normalized or not re.fullmatch(
            r"[^@\s]+@[^@\s]+\.[^@\s]+",
            normalized,
        ):
            raise InvalidEmailError("Invalid email address.")

        local_part, domain = normalized.rsplit("@", 1)

        # Preserve the local part; normalize the domain.
        object.__setattr__(
            self,
            "value",
            f"{local_part}@{domain.lower()}",
        )


@dataclass(frozen=True)
class PasswordHash:
    value: str

    def __post_init__(self) -> None:
        if not self.value or not self.value.strip():
            raise ValueError("Password hash cannot be empty.")
