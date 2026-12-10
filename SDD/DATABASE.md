# Database Design

## Purpose and inputs
This file defines the stored data for **[FEAT-001](features/FEAT-001-organizations-and-registration.md) Organizations & Registration** and the project-wide rules it introduces. It is derived from the approved product decisions ([PRD-001](prds/PRD-001-user-roles-and-access-scope.md) … [PRD-013](prds/PRD-013-password-storage-security.md)) and technical decisions ([TDR-010](tdrs/TDR-010-orm.md), [TDR-011](tdrs/TDR-011-database.md), [TDR-012](tdrs/TDR-012-migrations.md), [TDR-016](tdrs/TDR-016-password-hashing.md)). Categories and assets are specified by later features ([FEAT-003](features/FEAT-003-categories.md), [FEAT-004](features/FEAT-004-assets.md)) and are not designed here yet.

## Database at a glance
- **Type and engine:** Relational — PostgreSQL with the PostGIS extension ([TDR-011](tdrs/TDR-011-database.md)).
- **ORM / migrations:** TypeORM with TypeORM migrations; no `synchronize` in production ([TDR-010](tdrs/TDR-010-orm.md), [TDR-012](tdrs/TDR-012-migrations.md)).
- **Key conventions:** IDs are UUIDs [[DB-001](#db-001)]; timestamps are `timestamptz` in UTC [[DB-009](#db-009)]; passwords stored only as Argon2id hashes [[DB-010](#db-010)]; naming is snake_case [[DB-012](#db-012)].
- **Number of tables:** 2 in this step (`organizations`, `users`). Spatial columns are added with [FEAT-004](features/FEAT-004-assets.md).

## Data model diagram

### Relational: Entity Relationship Diagram
```mermaid
erDiagram
    ORGANIZATIONS ||--o{ USERS : "has (organization_id nullable for Platform Admin)"

    ORGANIZATIONS {
        uuid id PK
        varchar name UK
        varchar email UK
        timestamptz created_at
        timestamptz updated_at
    }

    USERS {
        uuid id PK
        uuid organization_id FK
        varchar name
        varchar email UK
        text password_hash
        varchar role
        timestamptz created_at
        timestamptz updated_at
    }
```
Legend: `||--o{` one-to-many (zero or more). The user side is optional: a `PLATFORM_ADMIN` has no organization (`organization_id` is NULL).

## Entities and relationships

| Entity | Purpose | PRD sources |
|---|---|---|
| `organizations` | A tenant (customer institution) with its own isolated data. | [PRD-004](prds/PRD-004-atomic-organization-registration.md), [PRD-006](prds/PRD-006-organization-profile-fields.md), [PRD-007](prds/PRD-007-organization-name-uniqueness.md), [PRD-008](prds/PRD-008-organization-contact-email.md), [PRD-014](prds/PRD-014-organization-profile-editing-in-feat-002.md) |
| `users` | An account: an Organization Admin linked to one organization, or a Platform Admin with no organization. | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md), [PRD-004](prds/PRD-004-atomic-organization-registration.md), [PRD-005](prds/PRD-005-single-organization-admin.md), [PRD-009](prds/PRD-009-user-email-uniqueness.md), [PRD-013](prds/PRD-013-password-storage-security.md) |

| Relationship | Cardinality | Implemented as | Delete behavior | PRD / rule ID |
|---|---|---|---|---|
| Organization → Users | one-to-zero-or-many | FK `users.organization_id` → `organizations.id` | `RESTRICT` until [DB-011](#db-011) is decided | [PRD-002](prds/PRD-002-tenant-data-isolation.md), [PRD-005](prds/PRD-005-single-organization-admin.md) |

## Tables / collections

### `organizations` [DB-002]
Purpose: a tenant and its contact profile. PRD sources: [PRD-006](prds/PRD-006-organization-profile-fields.md).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | no | PK [[DB-001](#db-001)] | app-generated | Unique record id. |
| `name` | varchar(255) | no | unique via `lower(name)` [[DB-004](#db-004)] [[DB-005](#db-005)] | — | Organization name, case-insensitively unique ([PRD-007](prds/PRD-007-organization-name-uniqueness.md)). |
| `email` | varchar(320) | no | unique via `lower(email)` [[DB-004](#db-004)] [[DB-005](#db-005)] | — | Contact email, required and case-insensitively unique ([PRD-008](prds/PRD-008-organization-contact-email.md)). |
| `created_at` | timestamptz | no | — | `now()` [[DB-009](#db-009)] | Creation time (UTC). |
| `updated_at` | timestamptz | no | — | `now()` [[DB-009](#db-009)] | Last update time (UTC), maintained by the app. |

Indexes:
- `ux_organizations_name_lower`: unique index on `lower(name)` — enforces [PRD-007](prds/PRD-007-organization-name-uniqueness.md).
- `ux_organizations_email_lower`: unique index on `lower(email)` — enforces [PRD-008](prds/PRD-008-organization-contact-email.md).

### `users` [DB-003]
Purpose: an account and its role. PRD sources: [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-009](prds/PRD-009-user-email-uniqueness.md), [PRD-013](prds/PRD-013-password-storage-security.md).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | no | PK [[DB-001](#db-001)] | app-generated | Unique record id. |
| `organization_id` | uuid | yes | FK → `organizations.id`, `ON DELETE RESTRICT` [[DB-006](#db-006)] | NULL | NULL for `PLATFORM_ADMIN`; required for `ORGANIZATION_ADMIN` ([PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md)). |
| `name` | varchar(255) | no | — | — | User display name. |
| `email` | varchar(320) | no | unique via `lower(email)` [[DB-004](#db-004)] [[DB-005](#db-005)] | — | Login email, unique platform-wide ([PRD-009](prds/PRD-009-user-email-uniqueness.md)). |
| `password_hash` | text | no | — | — | Argon2id hash only; never the plaintext ([PRD-013](prds/PRD-013-password-storage-security.md), [TDR-016](tdrs/TDR-016-password-hashing.md)) [[DB-010](#db-010)]. |
| `role` | varchar | no | CHECK in (`PLATFORM_ADMIN`,`ORGANIZATION_ADMIN`) [[DB-008](#db-008)] | — | Account role ([PRD-001](prds/PRD-001-user-roles-and-access-scope.md)). |
| `created_at` | timestamptz | no | — | `now()` [[DB-009](#db-009)] | Creation time (UTC). |
| `updated_at` | timestamptz | no | — | `now()` [[DB-009](#db-009)] | Last update time (UTC), maintained by the app. |

Indexes and constraints:
- `ux_users_email_lower`: unique index on `lower(email)` — enforces [PRD-009](prds/PRD-009-user-email-uniqueness.md).
- `ix_users_organization_id`: index on `organization_id` — serves per-organization lookups.
- `ux_users_one_org_admin`: **partial unique index** on `organization_id` `WHERE role = 'ORGANIZATION_ADMIN'` — enforces one Organization Admin per organization ([PRD-005](prds/PRD-005-single-organization-admin.md)) [[DB-007](#db-007)].
- `ck_users_role_org`: CHECK `(role = 'PLATFORM_ADMIN' AND organization_id IS NULL) OR (role = 'ORGANIZATION_ADMIN' AND organization_id IS NOT NULL)` — role ↔ organization consistency [[DB-006](#db-006)].

## Enumerations and lookup values

| Name | Allowed values | Allowed transitions | PRD source |
|---|---|---|---|
| `users.role` | `PLATFORM_ADMIN`, `ORGANIZATION_ADMIN` | None in the MVP (role is fixed at creation; no role-change flow). | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md) |
| `assets.status` (later) | Not designed yet ([FEAT-004](features/FEAT-004-assets.md)) | — | [FEAT-004](features/FEAT-004-assets.md) (Planned later) |

Enumerations are stored as `varchar` columns with CHECK constraints [[DB-008](#db-008)]; no native enum types or lookup tables.

## Business rules and where they are enforced

| Rule (from PRD-0XX) | Enforced by | Mechanism | Decision ID |
|---|---|---|---|
| Organization name unique, case-insensitive ([PRD-007](prds/PRD-007-organization-name-uniqueness.md)) | DB constraint | unique index on `lower(name)` | [DB-004](#db-004), [DB-005](#db-005) |
| Organization contact email required and unique, case-insensitive ([PRD-008](prds/PRD-008-organization-contact-email.md)) | DB constraint | `NOT NULL` + unique index on `lower(email)` | [DB-004](#db-004), [DB-005](#db-005) |
| User login email unique platform-wide, case-insensitive ([PRD-009](prds/PRD-009-user-email-uniqueness.md)) | DB constraint | unique index on `lower(email)` | [DB-004](#db-004), [DB-005](#db-005) |
| Exactly one Organization Admin per organization ([PRD-005](prds/PRD-005-single-organization-admin.md)) | DB constraint | partial unique index `ux_users_one_org_admin` | [DB-007](#db-007) |
| Platform Admin has no organization; Organization Admin must have one ([PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md)) | DB constraint | CHECK `ck_users_role_org` | [DB-006](#db-006) |
| Registration creates organization + first admin atomically ([PRD-004](prds/PRD-004-atomic-organization-registration.md)) | Application | TypeORM transaction wrapping both inserts | [DB-003](#db-003) (via [TDR-010](tdrs/TDR-010-orm.md)) |
| Tenant data isolation ([PRD-002](prds/PRD-002-tenant-data-isolation.md)) | Application | Services scope every query by the organization from the authenticated token; ownership checked on lookups | — (no DB row-level security in MVP) |
| Password stored only as a hash, never plaintext ([PRD-013](prds/PRD-013-password-storage-security.md)) | Application | Argon2id hashing before insert ([TDR-016](tdrs/TDR-016-password-hashing.md)); column holds the hash | [DB-010](#db-010) |
| Password strength at registration ([PRD-010](prds/PRD-010-password-strength.md)) | Application | DTO validation ([TDR-013](tdrs/TDR-013-backend-validation.md)) | — |

## Conventions
- **IDs:** UUID primary keys, generated by the application via TypeORM (`@PrimaryGeneratedColumn('uuid')`) [[DB-001](#db-001)].
- **Naming:** snake_case for tables (plural) and columns [[DB-012](#db-012)].
- **Timestamps and time zone:** `created_at` and `updated_at` are `timestamptz`, stored in UTC with default `now()`; `updated_at` is updated by the application on each write [[DB-009](#db-009)].
- **Text lengths:** `name` `varchar(255)`, `email` `varchar(320)` [[DB-012](#db-012)].
- **Enumerations:** `varchar` + CHECK constraint [[DB-008](#db-008)].
- **Nullability:** only `users.organization_id` is nullable (NULL for Platform Admins); all other listed fields are required [[DB-003](#db-003)].
- **Delete policy:** no delete/removal flow in the MVP; records are retained and FKs use `ON DELETE RESTRICT` ([DB-011](#db-011)).
- **Audit/history:** no audit log in the MVP.

## Indexes and main queries

| Query / access pattern (from PRDs) | Index or key that serves it | Table |
|---|---|---|
| Registration checks for a duplicate organization name ([PRD-007](prds/PRD-007-organization-name-uniqueness.md)) | `ux_organizations_name_lower` | `organizations` |
| Registration checks for a duplicate organization contact email ([PRD-008](prds/PRD-008-organization-contact-email.md)) | `ux_organizations_email_lower` | `organizations` |
| Login / registration checks by user email ([PRD-009](prds/PRD-009-user-email-uniqueness.md)) | `ux_users_email_lower` | `users` |
| Find the Organization Admin of an organization ([PRD-005](prds/PRD-005-single-organization-admin.md), [PRD-014](prds/PRD-014-organization-profile-editing-in-feat-002.md)) | `ix_users_organization_id` + `ux_users_one_org_admin` | `users` |
| Platform Admin lists organizations ([PRD-002](prds/PRD-002-tenant-data-isolation.md)) | primary key / `created_at` (small MVP volume; add index if needed) | `organizations` |

## Data lifecycle and retention
- Records are created at registration (organization + first admin) and updated on profile edits; `created_at`/`updated_at` track this [[DB-009](#db-009)].
- No delete/removal flow exists for organizations or users in the MVP; records are retained and foreign keys use `ON DELETE RESTRICT` ([DB-011](#db-011)). Backups and retention periods remain deferred in the TDRs (see [TDRs README](tdrs/README.md)).
- Retention/backups were deferred in the TDRs (see [TDRs README](tdrs/README.md)).

## Security and privacy of data
- `password_hash` stores only an Argon2id hash and is never returned in any response ([PRD-013](prds/PRD-013-password-storage-security.md), [TDR-016](tdrs/TDR-016-password-hashing.md)).
- `name` and `email` are personal/contact data; access is limited by role and tenant ([PRD-002](prds/PRD-002-tenant-data-isolation.md)).
- Cross-tenant access is prevented in the service layer; the Platform Admin has read-only oversight ([PRD-002](prds/PRD-002-tenant-data-isolation.md)).
- The JWT secret and database credentials are environment/secret values, not stored in tables ([TDR-015](tdrs/TDR-015-authentication.md)).

## Migrations and seed data
- Schema changes use TypeORM migrations; `synchronize` is off in production ([TDR-012](tdrs/TDR-012-migrations.md)). The PostGIS extension is enabled by migration for later spatial columns ([TDR-011](tdrs/TDR-011-database.md)); the two tables here store no spatial data.
- Seed data: a `PLATFORM_ADMIN` account is created by an explicit secure seed step, not by registration ([PRD-003](prds/PRD-003-platform-admin-provisioning.md)); it has `role = 'PLATFORM_ADMIN'` and `organization_id = NULL`.
- No SQL, migration, schema, seed, or code files are produced by this step.

## Decision log

| ID | Decision (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="db-001"></a>DB-001 | Primary keys are UUID columns | Derived | Approved | Derived from [TDR-011](tdrs/TDR-011-database.md) / spec; no options were offered | [TDR-011](tdrs/TDR-011-database.md) | 2026-12-10 |
| <a id="db-002"></a>DB-002 | `organizations` stores id, name, email, created_at, updated_at | Derived | Approved | Derived from [PRD-006](prds/PRD-006-organization-profile-fields.md); no options were offered | [PRD-004](prds/PRD-004-atomic-organization-registration.md), [PRD-006](prds/PRD-006-organization-profile-fields.md) | 2026-12-10 |
| <a id="db-003"></a>DB-003 | `users` stores id, nullable organization_id, name, email, password_hash, role, timestamps | Derived | Approved | Derived from [PRD-001](prds/PRD-001-user-roles-and-access-scope.md)/[PRD-003](prds/PRD-003-platform-admin-provisioning.md)/[PRD-013](prds/PRD-013-password-storage-security.md); no options were offered | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md) | 2026-12-10 |
| <a id="db-004"></a>DB-004 | Organization name, organization email, and user email are each unique | Derived | Approved | Derived from [PRD-007](prds/PRD-007-organization-name-uniqueness.md)/[PRD-008](prds/PRD-008-organization-contact-email.md)/[PRD-009](prds/PRD-009-user-email-uniqueness.md); no options were offered | [PRD-007](prds/PRD-007-organization-name-uniqueness.md), [PRD-008](prds/PRD-008-organization-contact-email.md), [PRD-009](prds/PRD-009-user-email-uniqueness.md) | 2026-12-10 |
| <a id="db-005"></a>DB-005 | Case-insensitive uniqueness is enforced by unique indexes on `lower(column)` | Open | Approved | A ⭐✅ Unique index on `lower(column)`; B citext column type; C Normalized lowercase column; D Not decided yet | [DB-004](#db-004) | 2026-12-10 |
| <a id="db-006"></a>DB-006 | Role ↔ organization consistency is a CHECK constraint | Derived | Approved | Derived from [PRD-001](prds/PRD-001-user-roles-and-access-scope.md)/[PRD-003](prds/PRD-003-platform-admin-provisioning.md); no options were offered | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md) | 2026-12-10 |
| <a id="db-007"></a>DB-007 | At most one Organization Admin per organization via a partial unique index | Derived | Approved | Derived from [PRD-005](prds/PRD-005-single-organization-admin.md); no options were offered | [PRD-005](prds/PRD-005-single-organization-admin.md) | 2026-12-10 |
| <a id="db-008"></a>DB-008 | Enumerated values stored as varchar with a CHECK constraint | Open | Approved | A ⭐✅ varchar + CHECK; B Native PostgreSQL enum; C Lookup table + FK; D Not decided yet | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md) | 2026-12-10 |
| <a id="db-009"></a>DB-009 | Timestamps are `timestamptz` in UTC with `now()` defaults | Default | Approved | Assumed default, confirmed by the user in the summary | [PRD-004](prds/PRD-004-atomic-organization-registration.md) | 2026-12-10 |
| <a id="db-010"></a>DB-010 | Passwords are stored as an Argon2id hash in `password_hash` | Derived | Approved | Derived from [TDR-016](tdrs/TDR-016-password-hashing.md) / [PRD-013](prds/PRD-013-password-storage-security.md); no options were offered | [PRD-013](prds/PRD-013-password-storage-security.md), [TDR-016](tdrs/TDR-016-password-hashing.md) | 2026-12-10 |
| <a id="db-011"></a>DB-011 | No delete/removal of organizations or users in the MVP; records are retained | Open | Approved | A ⭐✅ No delete; retain; B Soft delete (archive); C Hard delete; D Not decided yet | [PRD-002](prds/PRD-002-tenant-data-isolation.md) | 2026-12-10 |
| <a id="db-012"></a>DB-012 | Naming: snake_case, plural table names, fixed text lengths | Default | Approved | Assumed default, confirmed by the user in the summary | — | 2026-12-10 |

## Not approved (pending)

None. All DB decisions for this step are Approved.

Out of scope for this step: `categories`, `assets`, and `assets.location` (PostGIS). They are added when [FEAT-003](features/FEAT-003-categories.md) and [FEAT-004](features/FEAT-004-assets.md) are specified.
