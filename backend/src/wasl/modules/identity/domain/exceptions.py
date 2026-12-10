class IdentityDomainError(Exception):
    """Base exception for Identity domain errors."""


class InvalidEmailError(IdentityDomainError):
    """Raised when an email address is invalid."""


class UserAlreadyActiveError(IdentityDomainError):
    """Raised when an activation is attempted on an active user."""


class UserAlreadyInactiveError(IdentityDomainError):
    """Raised when a deactivation is attempted on an inactive user."""


class UserLockedError(IdentityDomainError):
    """Raised when an operation is not permitted on a locked user."""


class UserMustHaveAtLeastOneRoleError(IdentityDomainError):
    """Raised when removing the last assigned role."""


class RoleAlreadyAssignedError(IdentityDomainError):
    """Raised when a role is assigned twice."""


class RoleNotAssignedError(IdentityDomainError):
    """Raised when attempting to remove an unassigned role."""
