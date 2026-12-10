# Product Requirements (PRDs)

Each record is one product decision, approved or still pending. Every PRD names its feature (`FEAT-NNN`) or is marked project-wide. Feature overview: [Features](../features/README.md).

## Index

| ID | Title | Status | Feature | Summary |
|---|---|---|---|---|
| [PRD-001](PRD-001-user-roles-and-access-scope.md) | The platform has exactly two account roles and no viewer role | Approved | Project-wide | `PLATFORM_ADMIN` and `ORGANIZATION_ADMIN` only. |
| [PRD-002](PRD-002-tenant-data-isolation.md) | Organization data is isolated to its own organization | Approved | Project-wide | Acting org comes from the session; no cross-tenant access. |
| [PRD-003](PRD-003-platform-admin-provisioning.md) | Platform Admin accounts are provisioned only by secure operational setup | Approved | Project-wide | Never created through public registration. |
| [PRD-004](PRD-004-atomic-organization-registration.md) | Registration creates the organization and its first admin atomically | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | All-or-nothing organization + first admin creation. |
| [PRD-005](PRD-005-single-organization-admin.md) | Each organization has exactly one Organization Admin | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | A second admin cannot be created. |
| [PRD-006](PRD-006-organization-profile-fields.md) | An organization profile has only a name and a contact email in the MVP | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | No address, phone, or logo in the MVP. |
| [PRD-007](PRD-007-organization-name-uniqueness.md) | Organization names are unique across the platform | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Case-insensitive platform-wide uniqueness. |
| [PRD-008](PRD-008-organization-contact-email.md) | The organization contact email is required and unique | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Case-insensitive platform-wide uniqueness. |
| [PRD-009](PRD-009-user-email-uniqueness.md) | A user's login email is unique across the platform | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Case-insensitive platform-wide uniqueness. |
| [PRD-010](PRD-010-password-strength.md) | Registration passwords must be at least 8 characters with all character classes | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Min 8 plus uppercase, lowercase, digit, symbol. |
| [PRD-011](PRD-011-email-verification.md) | The MVP requires no email verification at registration | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Login immediately after registration. |
| [PRD-012](PRD-012-organization-profile-editing.md) | An Organization Admin can edit their organization's name and contact email | Superseded by [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md) | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Moved to [FEAT-002](../features/FEAT-002-authentication-and-roles.md) delivery ([PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)). |
| [PRD-013](PRD-013-password-storage-security.md) | Passwords are stored only as a hash and never returned | Approved | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Hash only; never returned or logged. |
| [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md) | Organization profile editing is delivered with authentication in [FEAT-002](../features/FEAT-002-authentication-and-roles.md) | Approved | [FEAT-002](../features/FEAT-002-authentication-and-roles.md) | Same edit behavior as [PRD-012](PRD-012-organization-profile-editing.md), delivered after auth exists. |

## Not approved (pending)

None. All PRDs for this run are Approved.

### Unconfirmed defaults

None.

## Glossary

- **Organization:** a tenant (customer institution) with its own isolated data.
- **Organization Admin (`ORGANIZATION_ADMIN`):** the single administrator of one organization.
- **Platform Admin (`PLATFORM_ADMIN`):** GeoAssets platform staff who oversee all organizations; read-only in the MVP.
- **Tenant isolation:** the rule that an organization's data is reachable only by its own organization (and read-only by the Platform Admin).

## Out of scope / for later ADRs

Technical decisions are not PRDs; they are recorded later in their own steps:
- Stack, monorepo tooling, frontend and backend frameworks, Docker/compose → TDRs.
- Database engine, PostGIS, ORM, migrations, indexes and constraints → Database Design.
- Meridian design system, tokens, typography, components, RTL details → Design System.
- API shape and versioning, auth token mechanics, password hashing algorithm → TDRs.
- Folder structure and dependency rules → Architecture.

Business decisions deliberately deferred to later features:
- Soft vs hard delete for categories and assets → [FEAT-003](../features/FEAT-003-categories.md) / [FEAT-004](../features/FEAT-004-assets.md).
- Whether the Platform Admin can edit, delete, or disable organizations → [FEAT-007](../features/FEAT-007-platform-administration.md).
- Browser access-token storage policy → [FEAT-002](../features/FEAT-002-authentication-and-roles.md) / TDR.
- Audit log of edits and deletes → not in the MVP.
