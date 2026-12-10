# Tasks

How to read: each task is one problem, planned as What / Why / How. A task may start only when its Status is Ready (see "Execution gate"). Numbers are permanent; the execution order is in section 2.

## 1. Index
| ID | Title | Feature | Status | Depends on | Blocked by | Sources | Summary | Issue |
|---|---|---|---|---|---|---|---|---|
| [TASK-001](TASK-001-monorepo-scaffold.md) | Monorepo skeleton and shared tooling | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | None | None | [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [ARCH-001](../ARCHITECTURE.md#arch-001) | Root workspaces, Turbo, TS/ESLint config, aliases. | [#13](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/13) |
| [TASK-002](TASK-002-shared-types-package.md) | Shared types package | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-001](TASK-001-monorepo-scaffold.md) | None | [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-015](../ARCHITECTURE.md#arch-015) | Response envelope and core domain types. | [#14](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/14) |
| [TASK-003](TASK-003-design-system-foundation.md) | Design-system tokens and theme | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-001](TASK-001-monorepo-scaffold.md) | None | [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [ARCH-014](../ARCHITECTURE.md#arch-014) | Token source, Mantine theme, Tailwind bridge. | [#15](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/15) |
| [TASK-004](TASK-004-design-system-base-components.md) | Design-system base components | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-003](TASK-003-design-system-foundation.md) | None | [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [ARCH-014](../ARCHITECTURE.md#arch-014) | Input, PasswordInput, Button, Card, Alert. | [#16](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/16) |
| [TASK-005](TASK-005-local-infrastructure.md) | Local PostgreSQL + PostGIS | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-001](TASK-001-monorepo-scaffold.md) | None | [TDR-019](../tdrs/TDR-019-local-infrastructure.md), [TDR-011](../tdrs/TDR-011-database.md) | Docker Compose service and `.env.example`. | [#17](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/17) |
| [TASK-006](TASK-006-api-bootstrap.md) | API bootstrap | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md), [TASK-005](TASK-005-local-infrastructure.md) | None | [TDR-008](../tdrs/TDR-008-backend-framework.md), [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [TDR-020](../tdrs/TDR-020-api-documentation.md) | Nest app, validation, envelope, TypeORM, Swagger, health. | [#18](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/18) |
| [TASK-007](TASK-007-web-bootstrap.md) | Web bootstrap | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md), [TASK-003](TASK-003-design-system-foundation.md) | None | [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [TDR-018](../tdrs/TDR-018-api-response-format.md) | Vite app, providers, router, HTTP client, UI store. | [#19](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/19) |
| [TASK-008](TASK-008-testing-setup.md) | Testing setup with UI modes | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md) | None | [TDR-007](../tdrs/TDR-007-frontend-testing.md), [TDR-014](../tdrs/TDR-014-backend-testing.md), [ARCH-016](../ARCHITECTURE.md#arch-016) | Vitest, Playwright, `test:ui`, `test:e2e:ui`. | [#20](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/20) |
| [TASK-009](TASK-009-organizations-users-schema.md) | Organizations and users schema | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-006](TASK-006-api-bootstrap.md) | None | [TDR-010](../tdrs/TDR-010-orm.md), [TDR-012](../tdrs/TDR-012-migrations.md), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003) | Entities, migration, constraints, indexes. | [#21](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/21) |
| [TASK-010](TASK-010-platform-admin-seed.md) | Platform Admin seed | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-009](TASK-009-organizations-users-schema.md) | None | [PRD-003](../prds/PRD-003-platform-admin-provisioning.md), [TDR-016](../tdrs/TDR-016-password-hashing.md) | Idempotent secure provisioning of the admin. | [#22](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/22) |
| [TASK-011](TASK-011-registration-endpoint.md) | Registration endpoint | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-002](TASK-002-shared-types-package.md), [TASK-006](TASK-006-api-bootstrap.md), [TASK-009](TASK-009-organizations-users-schema.md) | None | [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-005](../prds/PRD-005-single-organization-admin.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-010](../prds/PRD-010-password-strength.md), [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-016](../tdrs/TDR-016-password-hashing.md) | Atomic organization + one admin creation. | [#23](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/23) |
| [TASK-012](TASK-012-registration-page.md) | Registration page | [FEAT-001](../features/FEAT-001-organizations-and-registration.md) | Ready | [TASK-004](TASK-004-design-system-base-components.md), [TASK-007](TASK-007-web-bootstrap.md), [TASK-008](TASK-008-testing-setup.md), [TASK-011](TASK-011-registration-endpoint.md) | None | [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-010](../prds/PRD-010-password-strength.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) | Validated form, mutation hook, success/error states. | [#24](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/24) |

## 2. Execution order
One group per feature, in dependency order. Inside a feature, waves of tasks; tasks in the same wave can run in parallel only if their `Touches` do not overlap (the checker's `parallel` command verifies this).

**[FEAT-001](../features/FEAT-001-organizations-and-registration.md)** (Organizations & Registration)
Wave 1: [TASK-001](TASK-001-monorepo-scaffold.md)
Wave 2 (parallel, disjoint Touches): [TASK-002](TASK-002-shared-types-package.md), [TASK-003](TASK-003-design-system-foundation.md), [TASK-005](TASK-005-local-infrastructure.md)
Wave 3 (parallel, disjoint Touches): [TASK-004](TASK-004-design-system-base-components.md), [TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md)
Wave 4 (parallel, disjoint Touches): [TASK-008](TASK-008-testing-setup.md), [TASK-009](TASK-009-organizations-users-schema.md)
Wave 5 (parallel, disjoint Touches): [TASK-010](TASK-010-platform-admin-seed.md), [TASK-011](TASK-011-registration-endpoint.md)
Wave 6: [TASK-012](TASK-012-registration-page.md)

`Ready` tasks that depend on earlier not-yet-Done tasks produce expected `ready-dependency` warnings; this order is the allowance for that work.

Cross-feature dependencies are written as `Depends on` task IDs, and the dependent feature's Depends on lists the other feature.

## 3. Not approved and Blocked (pending)
None.

## 4. Spec coverage
| Spec item | Covered by | Notes |
|---|---|---|
| [PRD-002](../prds/PRD-002-tenant-data-isolation.md) | [TASK-011](TASK-011-registration-endpoint.md) | Tenant isolation is inherent to creation; runtime enforcement arrives with [FEAT-002](../features/FEAT-002-authentication-and-roles.md). |
| [PRD-003](../prds/PRD-003-platform-admin-provisioning.md) | [TASK-010](TASK-010-platform-admin-seed.md) | Platform Admin seed. |
| [PRD-004](../prds/PRD-004-atomic-organization-registration.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Atomic creation end to end. |
| [PRD-005](../prds/PRD-005-single-organization-admin.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md) | Single admin enforced in DB and service. |
| [PRD-006](../prds/PRD-006-organization-profile-fields.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Name + contact email only. |
| [PRD-007](../prds/PRD-007-organization-name-uniqueness.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Case-insensitive name uniqueness. |
| [PRD-008](../prds/PRD-008-organization-contact-email.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Case-insensitive contact-email uniqueness. |
| [PRD-009](../prds/PRD-009-user-email-uniqueness.md) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Case-insensitive user-email uniqueness. |
| [PRD-010](../prds/PRD-010-password-strength.md) | [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) | Password rules in API and form. |
| [PRD-011](../prds/PRD-011-email-verification.md) | [TASK-011](TASK-011-registration-endpoint.md) | No email verification. |
| [PRD-013](../prds/PRD-013-password-storage-security.md) | [TASK-011](TASK-011-registration-endpoint.md) | Hash only; never returned or logged. |
| [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md) | — | [FEAT-002](../features/FEAT-002-authentication-and-roles.md): profile editing after authentication. |
| [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md) | [TASK-001](TASK-001-monorepo-scaffold.md) | Workspaces and frontend stack. |
| [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | [TASK-003](TASK-003-design-system-foundation.md), [TASK-004](TASK-004-design-system-base-components.md), [TASK-007](TASK-007-web-bootstrap.md) | Mantine + Tailwind foundation. |
| [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) | [TASK-007](TASK-007-web-bootstrap.md), [TASK-012](TASK-012-registration-page.md) | Query/mutation, forms, routing, notifications. |
| [TDR-007](../tdrs/TDR-007-frontend-testing.md), [TDR-014](../tdrs/TDR-014-backend-testing.md) | [TASK-008](TASK-008-testing-setup.md) | Test runners and UI modes. |
| [TDR-008](../tdrs/TDR-008-backend-framework.md), [TDR-010](../tdrs/TDR-010-orm.md), [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [TDR-020](../tdrs/TDR-020-api-documentation.md) | [TASK-006](TASK-006-api-bootstrap.md), [TASK-011](TASK-011-registration-endpoint.md) | API shell and envelope. |
| [TDR-011](../tdrs/TDR-011-database.md), [TDR-012](../tdrs/TDR-012-migrations.md), [TDR-019](../tdrs/TDR-019-local-infrastructure.md) | [TASK-005](TASK-005-local-infrastructure.md), [TASK-009](TASK-009-organizations-users-schema.md) | Local DB, migrations. |
| [TDR-016](../tdrs/TDR-016-password-hashing.md) | [TASK-010](TASK-010-platform-admin-seed.md), [TASK-011](TASK-011-registration-endpoint.md) | Argon2id hashing. |
| [ARCH-001](../ARCHITECTURE.md#arch-001), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-015](../ARCHITECTURE.md#arch-015) | [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md) | Layout, boundaries, shared types. |
| [ARCH-004](../ARCHITECTURE.md#arch-004), [ARCH-008](../ARCHITECTURE.md#arch-008), [ARCH-019](../ARCHITECTURE.md#arch-019), [ARCH-020](../ARCHITECTURE.md#arch-020) | [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-007](TASK-007-web-bootstrap.md) | Feature anatomy, naming, barrels, structure governance. |
| [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-011](../ARCHITECTURE.md#arch-011) | [TASK-006](TASK-006-api-bootstrap.md), [TASK-011](TASK-011-registration-endpoint.md) | Backend modules and their anatomy. |
| [ARCH-012](../ARCHITECTURE.md#arch-012) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-010](TASK-010-platform-admin-seed.md), [TASK-011](TASK-011-registration-endpoint.md) | Entities and modules. |
| [ARCH-013](../ARCHITECTURE.md#arch-013) | [TASK-009](TASK-009-organizations-users-schema.md), [TASK-011](TASK-011-registration-endpoint.md) | Transactional writes at the service layer. |
| [ARCH-014](../ARCHITECTURE.md#arch-014) | [TASK-003](TASK-003-design-system-foundation.md), [TASK-004](TASK-004-design-system-base-components.md) | Design-system placement. |
| [ARCH-016](../ARCHITECTURE.md#arch-016) | [TASK-008](TASK-008-testing-setup.md) | Test layout. |
| [ARCH-017](../ARCHITECTURE.md#arch-017), [ARCH-018](../ARCHITECTURE.md#arch-018) | [TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md) | Config and cross-cutting. |
| [DB-001](../DATABASE.md#db-001), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-004](../DATABASE.md#db-004), [DB-005](../DATABASE.md#db-005), [DB-006](../DATABASE.md#db-006), [DB-007](../DATABASE.md#db-007), [DB-008](../DATABASE.md#db-008), [DB-009](../DATABASE.md#db-009), [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012) | [TASK-009](TASK-009-organizations-users-schema.md) | Tables, keys, constraints, indexes, retention. |
| [DB-010](../DATABASE.md#db-010) | [TASK-010](TASK-010-platform-admin-seed.md), [TASK-011](TASK-011-registration-endpoint.md) | Argon2id hash storage. |
| [DS-001](../design-system/README.md#ds-001)–[DS-028](../design-system/README.md#ds-028) | [TASK-003](TASK-003-design-system-foundation.md) | Color, type, spacing, RTL, token foundations. |
| [DS-029](../design-system/README.md#ds-029)–[DS-034](../design-system/README.md#ds-034) | [TASK-004](TASK-004-design-system-base-components.md) | Priority components used by registration. |
| [DS-036](../design-system/README.md#ds-036), [DS-037](../design-system/README.md#ds-037), [DS-038](../design-system/README.md#ds-038), [DS-039](../design-system/README.md#ds-039) | [TASK-003](TASK-003-design-system-foundation.md) | Theme mapping, Tailwind bridge, dark readiness, governance. |
| [TDR-009](../tdrs/TDR-009-api-style.md) | [TASK-006](TASK-006-api-bootstrap.md) | REST style and versioning at the API shell. |

## 5. Spec changes made during planning
| Date | Spec file | Change | Reason | Triggered by |
|---|---|---|---|---|
| 2026-12-10 | [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md) supersedes [PRD-012](../prds/PRD-012-organization-profile-editing.md) | Moved organization profile editing from [FEAT-001](../features/FEAT-001-organizations-and-registration.md) to [FEAT-002](../features/FEAT-002-authentication-and-roles.md) | Editing needs an authenticated organization context built in [FEAT-002](../features/FEAT-002-authentication-and-roles.md) | Planning [TASK-011](TASK-011-registration-endpoint.md), [TASK-012](TASK-012-registration-page.md) |

## 6. Execution gate
A task is Ready only if every decision it relies on is Approved, its Blocked by is "None", its dependencies are Done (or allowed in parallel by section 2), and its acceptance criteria are complete. Otherwise nothing in it is started.

## 7. Out of scope / later
- Login, logout, tokens, role enforcement, and organization profile editing: [FEAT-002](../features/FEAT-002-authentication-and-roles.md) (the editing comes via [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md)).
- Platform Admin oversight of organizations: [FEAT-007](../features/FEAT-007-platform-administration.md).
- Categories, assets, map, and dashboard: [FEAT-003](../features/FEAT-003-categories.md) through [FEAT-006](../features/FEAT-006-organization-dashboard.md).
- Later-feature specs not covered by this plan: [TDR-006](../tdrs/TDR-006-maps.md) (maps), [TDR-015](../tdrs/TDR-015-authentication.md) (auth), [TDR-017](../tdrs/TDR-017-browser-token-storage.md) (browser token storage), and [DS-035](../design-system/README.md#ds-035) (map controls).
