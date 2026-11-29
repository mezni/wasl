# Step 29: Identity, Authentication, Authorization, and RBAC

## 1. Purpose

This directory is the numbered index for the Step 29 design set. The canonical documents live in the topic-oriented directories below:

| Area | Location |
|---|---|
| Security design documents | [`../security/`](../security/README.md) |
| Architecture decisions | [`../architecture/decisions/`](../architecture/decisions/) |
| Implementation roadmap | [`../implementation/authentication-authorization-roadmap.md`](../implementation/authentication-authorization-roadmap.md) |

## 2. What This Step Delivers

1. Separated data plane and control plane authentication.
2. Project-scoped API key lifecycle and HMAC-SHA-256 hashing.
3. OIDC administrator authentication with server-managed sessions.
4. RBAC permission catalog and resource-level authorization.
5. Tenant isolation and IDOR prevention.
6. Provider credential protection.
7. Redis authorization caching and revocation propagation.
8. Security audit events and fail-closed deployment policy.
9. Security test matrix and 16 implementation milestones.
10. Four Step 29 ADR records covering ten governance decisions.

## 3. Start Here

- [Security design overview](../security/README.md)
- [Authentication architecture](../security/authentication-architecture.md)
- [API key management](../security/api-key-management.md)
- [OIDC authentication](../security/admin-authentication-oidc.md)
- [Session management](../security/session-management.md)
- [Authorization architecture](../security/authorization-architecture.md)
- [RBAC model](../security/rbac-model.md)
- [Tenant isolation](../security/tenant-isolation.md)
- [Provider credential security](../security/provider-credential-security.md)
- [Security audit](../security/security-audit.md)
- [Security testing](../security/security-testing.md)
- [Production security](../security/production-security.md)
- [Implementation roadmap](../implementation/authentication-authorization-roadmap.md)

## 4. Architecture Decisions

| ADR record | Title | Governance decisions |
|---|---|---|
| [ADR-029-01](../architecture/decisions/ADR-029-01-security-boundaries.md) | Separate Control Plane and Data Plane Authentication | 029-01 |
| [ADR-029-02](../architecture/decisions/ADR-029-02-oidc-authentication.md) | OIDC Authentication and Server-Managed Sessions | 029-02, 029-03 |
| [ADR-029-03](../architecture/decisions/ADR-029-03-api-key-security.md) | API Key Security and Propagation | 029-04, 029-07, 029-08 |
| [ADR-029-04](../architecture/decisions/ADR-029-04-rbac-authorization.md) | RBAC and Resource-Level Authorization | 029-05, 029-06, 029-09, 029-10 |

## 5. Relationship to Earlier Steps

This step extends, but does not replace:

- `../11-security/`
- `../08-admin-control-plane/`
- `../17-data-architecture/`
- `../15-testing/`

Where this design uses `Project` as the runtime scope, earlier documents may say `Tenant`. See the terminology alignment in [`../security/README.md`](../security/README.md).

## 6. Next Step

The next implementation step is the Identity & Access domain in Rust. See [`../implementation/authentication-authorization-roadmap.md`](../implementation/authentication-authorization-roadmap.md).
