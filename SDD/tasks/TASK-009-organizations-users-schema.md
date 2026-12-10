# TASK-009: Create the organizations and users tables with entities, constraints, and indexes

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-006](TASK-006-api-bootstrap.md)
- **Blocked by:** None
- **Sources:** [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-005](../prds/PRD-005-single-organization-admin.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md), [TDR-010](../tdrs/TDR-010-orm.md), [TDR-011](../tdrs/TDR-011-database.md), [TDR-012](../tdrs/TDR-012-migrations.md), [ARCH-011](../ARCHITECTURE.md#arch-011), [ARCH-012](../ARCHITECTURE.md#arch-012), [DB-001](../DATABASE.md#db-001), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-004](../DATABASE.md#db-004), [DB-005](../DATABASE.md#db-005), [DB-006](../DATABASE.md#db-006), [DB-007](../DATABASE.md#db-007), [DB-008](../DATABASE.md#db-008), [DB-009](../DATABASE.md#db-009), [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012)
- **Touches:** `apps/api/src/database/entities/organization.entity.ts`, `apps/api/src/database/entities/user.entity.ts`, `apps/api/src/database/migrations/`, `apps/api/src/database/data-source.ts`
- **Thread:** None
- **Issue:** [#21](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/21)

## What
Create the `organizations` and `users` TypeORM entities plus one migration carrying the approved columns, keys, constraints, and indexes.

**Out of scope:** the registration endpoint ([TASK-011](TASK-011-registration-endpoint.md)); the Platform Admin seed ([TASK-010](TASK-010-platform-admin-seed.md)); categories/assets tables (later features).

## Why
[DB-002](../DATABASE.md#db-002) and [DB-003](../DATABASE.md#db-003) define the two tables, and [ARCH-012](../ARCHITECTURE.md#arch-012) places entities in `database/entities`. Case-insensitive uniqueness ([PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md)) and the single-admin rule ([PRD-005](../prds/PRD-005-single-organization-admin.md)) must be enforced by the database, not only by code.

## How
1. Create `organization.entity.ts` and `user.entity.ts` with the columns and types from [DB-002](../DATABASE.md#db-002)/[DB-003](../DATABASE.md#db-003); store only `password_hash` on users.
2. Add the foreign key from `users` to `organizations` and the role column restricted to `PLATFORM_ADMIN` | `ORGANIZATION_ADMIN`.
3. Add case-insensitive unique indexes for organization name, organization contact email, and user email as specified by the database design.
4. Add the single-Organization-Admin constraint (one `ORGANIZATION_ADMIN` per organization) per [PRD-005](../prds/PRD-005-single-organization-admin.md) and the database decision log.
5. Wire entities/migrations into the data source and write the migration in [TDR-012](../tdrs/TDR-012-migrations.md) form.
6. Run the migration against the [TASK-005](TASK-005-local-infrastructure.md) database and verify the indexes/constraints exist.

## Acceptance criteria
- **Given** a clean database, **When** the migration runs, **Then** both tables, the foreign key, and all approved indexes/constraints exist.
- **Given** an existing organization named "Acme", **When** another is inserted as "acme", **Then** the unique index rejects it.
- **Given** an organization with one `ORGANIZATION_ADMIN`, **When** a second admin for the same organization is inserted, **Then** the constraint rejects it and the transaction rolls back.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
