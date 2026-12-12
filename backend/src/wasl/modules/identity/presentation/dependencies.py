from collections.abc import Generator

from fastapi import Depends
from sqlalchemy.orm import Session

from wasl.modules.identity.application.use_cases.login import Login
from wasl.modules.identity.application.use_cases.logout import Logout
from wasl.modules.identity.infrastructure.security.argon2_password_hasher import (
    Argon2PasswordHasher,
)
from wasl.modules.identity.infrastructure.unit_of_work import (
    SqlAlchemyIdentityUnitOfWork,
)
from wasl.shared.infrastructure.database.session import get_db_session
from wasl.shared.infrastructure.security.secure_session_token_generator import (
    SecureSessionTokenGenerator,
)


def get_identity_uow(
    session: Session = Depends(get_db_session),
) -> Generator[SqlAlchemyIdentityUnitOfWork, None, None]:
    yield SqlAlchemyIdentityUnitOfWork(session)


def get_password_hasher() -> Argon2PasswordHasher:
    return Argon2PasswordHasher()


def get_session_token_generator() -> SecureSessionTokenGenerator:
    return SecureSessionTokenGenerator()


def get_login_use_case(
    uow: SqlAlchemyIdentityUnitOfWork = Depends(get_identity_uow),
    password_hasher: Argon2PasswordHasher = Depends(get_password_hasher),
    token_generator: SecureSessionTokenGenerator = Depends(get_session_token_generator),
) -> Login:
    return Login(
        uow=uow,
        password_hasher=password_hasher,
        token_generator=token_generator,
    )


def get_logout_use_case(
    uow: SqlAlchemyIdentityUnitOfWork = Depends(get_identity_uow),
    token_generator: SecureSessionTokenGenerator = Depends(get_session_token_generator),
) -> Logout:
    return Logout(uow=uow, token_generator=token_generator)
