# Tasks

How to read: each task is one problem, planned as What / Why / How. A task may start only when its Status is Ready (see "Execution gate"). Numbers are permanent; the execution order is in section 2.

## 1. Index

| ID | Title | Feature | Status | Depends on | Blocked by | Sources | Summary | Issue |
|---|---|---|---|---|---|---|---|---|
| [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) | Migrate the design system to the approved tokens and Mantine theme | None (project-wide) | Ready | None | None | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [DS-001](../design-system/README.md#ds-001)–[DS-024](../design-system/README.md#ds-024), [ARCH-023](../ARCHITECTURE.md#arch-023)–[ARCH-025](../ARCHITECTURE.md#arch-025) | Replace Meridian values with the approved scales, semantic variables, theme, and component defaults. | [#40](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/40) |
| [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md) | Add the bilingual i18next and RTL foundation | None (project-wide) | Ready | None | None | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [DS-007](../design-system/README.md#ds-007), [DS-020](../design-system/README.md#ds-020), [ARCH-026](../ARCHITECTURE.md#arch-026), [DB-018](../DATABASE.md#db-018) | Add Arabic-default resources, English resources, key parity, and the direction helper. | [#41](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/41) |
| [TASK-003](TASK-003-centralize-web-api-config.md) | Centralize the web API base configuration | None (project-wide) | Ready | None | None | [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-020](../tdrs/TDR-020-vercel-hosting.md), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-033](../ARCHITECTURE.md#arch-033), [ARCH-034](../ARCHITECTURE.md#arch-034) | Read `VITE_API_URL` in `shared/config` and call the API through `/api/v1`. | [#42](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/42) |
| [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md) | Serve the API under `/api/v1` and Swagger under `/api/docs` | None (project-wide) | Ready | None | None | [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-012](../tdrs/TDR-012-openapi-swagger.md), [TDR-023](../tdrs/TDR-023-docker-compose-local.md), [ARCH-030](../ARCHITECTURE.md#arch-030) | Apply the versioned prefix, move Swagger, and update the Compose healthcheck and smoke test. | [#43](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/43) |
| [TASK-005](TASK-005-add-authentication-database-migration.md) | Create the authentication database migration | None (project-wide) | Ready | None | None | [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-023](../tdrs/TDR-023-docker-compose-local.md), [DB-001](../DATABASE.md#db-001)–[DB-003](../DATABASE.md#db-003), [DB-005](../DATABASE.md#db-005), [DB-010](../DATABASE.md#db-010), [DB-015](../DATABASE.md#db-015), [DB-018](../DATABASE.md#db-018), [ARCH-019](../ARCHITECTURE.md#arch-019) | Add extensions, enums, `users`, `refresh_tokens`, and the migration scripts. | [#44](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/44) |
| [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md) | Add Roboto, global base styles, and semantic Tailwind utilities | None (project-wide) | Blocked | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [DS-006](../design-system/README.md#ds-006), [DS-007](../design-system/README.md#ds-007), [DS-020](../design-system/README.md#ds-020), [DS-023](../design-system/README.md#ds-023), [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-025](../ARCHITECTURE.md#arch-025) | Load Roboto and replace Meridian base styles with direction-aware semantic aliases. | [#45](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/45) |
| [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | Wire language direction and theme persistence | None (project-wide) | Blocked | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md) | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-027](../ARCHITECTURE.md#arch-027) | Make `lang`/`dir` follow the language and let the theme follow the OS with a stored override. | [#46](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/46) |
| [TASK-008](TASK-008-add-asset-database-migration.md) | Create the category and asset database migration | None (project-wide) | Blocked | [TASK-005](TASK-005-add-authentication-database-migration.md) | [TASK-005](TASK-005-add-authentication-database-migration.md) | [TDR-013](../tdrs/TDR-013-postgresql-postgis.md)–[TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004), [DB-006](../DATABASE.md#db-006)–[DB-012](../DATABASE.md#db-012), [DB-017](../DATABASE.md#db-017) | Add `categories`, `assets`, `asset_number_counters`, PostGIS, trigram, and GIST indexes. | [#47](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/47) |
| [TASK-009](TASK-009-add-api-test-database.md) | Add a dedicated API test database | None (project-wide) | Blocked | [TASK-008](TASK-008-add-asset-database-migration.md) | [TASK-008](TASK-008-add-asset-database-migration.md) | [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [DB-001](../DATABASE.md#db-001), [ARCH-019](../ARCHITECTURE.md#arch-019) | Create `geoassets_test`, migrate it, and truncate it between tests. | [#48](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/48) |
| [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Rebuild the app shell with the approved frame and header controls | None (project-wide) | Blocked | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [DS-014](../design-system/README.md#ds-014)–[DS-016](../design-system/README.md#ds-016), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [DS-023](../design-system/README.md#ds-023), [ARCH-023](../ARCHITECTURE.md#arch-023), [ARCH-025](../ARCHITECTURE.md#arch-025), [ARCH-027](../ARCHITECTURE.md#arch-027), [ARCH-028](../ARCHITECTURE.md#arch-028) | Apply the 56px header, 240px navbar, translations, language switch, and theme menu. | [#49](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/49) |

## 2. Execution order

**Project-wide foundation** (no feature yet)

Wave 1: [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-003](TASK-003-centralize-web-api-config.md), [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md), [TASK-005](TASK-005-add-authentication-database-migration.md)
Wave 2 (parallel, disjoint Touches): [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), [TASK-008](TASK-008-add-asset-database-migration.md)
Wave 3 (parallel, disjoint Touches): [TASK-009](TASK-009-add-api-test-database.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)

Wave 1 tasks have disjoint Touches. In Wave 2, [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md) owns the web font/base files, [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) owns the provider, and [TASK-008](TASK-008-add-asset-database-migration.md) owns the second migration; they do not overlap. In Wave 3, [TASK-009](TASK-009-add-api-test-database.md) owns the API test harness and [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) owns the web shell; they do not overlap. [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) consumes the results of Wave 1 and Wave 2 but shares no file with [TASK-009](TASK-009-add-api-test-database.md).

## 3. Not approved and Blocked (pending)

| Task | State | Waiting for | Open question | Recommended |
|---|---|---|---|---|
| [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md) | Blocked | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) (Done) | | |
| [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | Blocked | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) and [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md) (Done) | | |
| [TASK-008](TASK-008-add-asset-database-migration.md) | Blocked | [TASK-005](TASK-005-add-authentication-database-migration.md) (Done) | | |
| [TASK-009](TASK-009-add-api-test-database.md) | Blocked | [TASK-008](TASK-008-add-asset-database-migration.md) (Done) | | |
| [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Blocked | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), and [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) (Done) | | |

Unconfirmed defaults: None. The assumed defaults used in planning (API origin plus `/api/v1`, semantic utility names, compiled migration scripts, no seed/shared DTOs, in-memory foundation language switch) were confirmed in the planning summary and are recorded in the relevant tasks.

## 4. Spec coverage

| Spec item | Covered by | Notes |
|---|---|---|
| [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md) | Later: [FEAT-001](../features/FEAT-001-authentication-and-roles.md), [FEAT-002](../features/FEAT-002-asset-categories.md)–[FEAT-005](../features/FEAT-005-dashboard.md) | Not foundation work; no task in this plan. |
| [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Arabic default, English switch, RTL/LTR, fonts, and direction. |
| [PRD-004](../prds/PRD-004-responsive-web-capacity.md) | [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Shared shell only; feature screens are later. |
| [PRD-005](../prds/PRD-005-email-password-sign-in-out.md)–[PRD-009](../prds/PRD-009-deactivated-account-loses-access.md) | Later: [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Sign-in, accounts, email uniqueness, password, deactivation. |
| [PRD-010](../prds/PRD-010-category-fields.md)–[PRD-012](../prds/PRD-012-category-deletion-guard.md) | Later: [FEAT-002](../features/FEAT-002-asset-categories.md) | Category fields, uniqueness, and deletion guard. |
| [PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-019](../prds/PRD-019-permanent-asset-deletion.md) | Later: [FEAT-003](../features/FEAT-003-asset-management.md) | Asset fields, numbering, statuses, location, image, date, deletion. |
| [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md)–[PRD-023](../prds/PRD-023-proximity-duplicate-warning.md) | Later: [FEAT-004](../features/FEAT-004-interactive-map.md) | Map display, popups, search/filter, proximity warning. |
| [PRD-024](../prds/PRD-024-dashboard-indicators.md) | Later: [FEAT-005](../features/FEAT-005-dashboard.md) | Dashboard indicators. |
| [TDR-001](../tdrs/TDR-001-reuse-current-stack.md)–[TDR-003](../tdrs/TDR-003-separate-spa-rest-api.md) | Existing code; [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md)–[TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | The stack and monorepo are already in place; tasks preserve them. |
| [TDR-004](../tdrs/TDR-004-react-vite-spa.md) | None | Documentation follow-up: React 18 wording vs React 19; not a blocker. |
| [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Mantine, Tailwind, tokens, and direct component use. |
| [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md) | [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md) | Tajawal and Roboto loading. |
| [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md) | [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | App shell frame. |
| [TDR-008](../tdrs/TDR-008-i18next-rtl.md) | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | i18next, direction, and language switch. |
| [TDR-009](../tdrs/TDR-009-nestjs-backend.md) | Existing code | Workspace structure is already present. |
| [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) | [TASK-003](TASK-003-centralize-web-api-config.md), [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md) | REST `/api/v1` and the web client base. |
| [TDR-011](../tdrs/TDR-011-class-validator.md) | Existing code | Node tooling and scripts are already present. |
| [TDR-012](../tdrs/TDR-012-openapi-swagger.md) | [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md) | Swagger path. |
| [TDR-013](../tdrs/TDR-013-postgresql-postgis.md) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md) | PostgreSQL, PostGIS, and integration testing. |
| [TDR-014](../tdrs/TDR-014-typeorm-migrations.md) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md) | TypeORM migrations. |
| [TDR-015](../tdrs/TDR-015-year-based-asset-number.md) | [TASK-008](TASK-008-add-asset-database-migration.md) | Asset number format and counter. |
| [TDR-016](../tdrs/TDR-016-server-side-pagination.md) | [TASK-008](TASK-008-add-asset-database-migration.md) | Pagination indexes (query code later). |
| [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)–[TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md) | Later: [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | JWT cookies, Argon2id, guards. |
| [TDR-020](../tdrs/TDR-020-vercel-hosting.md) | [TASK-003](TASK-003-centralize-web-api-config.md) | React Query/HTTP client boundary. |
| [TDR-021](../tdrs/TDR-021-managed-postgresql-pooling.md) | Deferred | Managed PostgreSQL provider is not decided. |
| [TDR-022](../tdrs/TDR-022-object-storage-images.md) | Deferred / later: [FEAT-003](../features/FEAT-003-asset-management.md) | Object storage provider; only `image_key` is in the schema. |
| [TDR-023](../tdrs/TDR-023-docker-compose-local.md) | [TASK-004](TASK-004-apply-api-v1-prefix-and-swagger-path.md), [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md) | Testing approach and smoke/database tests. |
| [TDR-024](../tdrs/TDR-024-frontend-testing.md) | [TASK-009](TASK-009-add-api-test-database.md) | Real PostgreSQL integration tests; feature tests later. |
| [TDR-025](../tdrs/TDR-025-backend-testing.md) | Existing tests; [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Existing Vitest/RTL/Playwright setup. |
| [TDR-026](../tdrs/TDR-026-leaflet-osm.md) | Later: [FEAT-004](../features/FEAT-004-interactive-map.md) | Leaflet/OSM map. |
| [DB-001](../DATABASE.md#db-001) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md) | The five tables. |
| [DB-002](../DATABASE.md#db-002) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md) | UUID v7 application-generated keys. |
| [DB-003](../DATABASE.md#db-003) | [TASK-005](TASK-005-add-authentication-database-migration.md) | Case-sensitive email uniqueness. |
| [DB-004](../DATABASE.md#db-004) | [TASK-008](TASK-008-add-asset-database-migration.md) | Case-sensitive category uniqueness. |
| [DB-005](../DATABASE.md#db-005) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md) | Enum types. |
| [DB-006](../DATABASE.md#db-006) | [TASK-008](TASK-008-add-asset-database-migration.md) | Per-year counter and allowed gaps. |
| [DB-007](../DATABASE.md#db-007) | [TASK-008](TASK-008-add-asset-database-migration.md) | Category delete restrict. |
| [DB-008](../DATABASE.md#db-008) | [TASK-008](TASK-008-add-asset-database-migration.md) | Required PostGIS location and GIST. |
| [DB-009](../DATABASE.md#db-009) | [TASK-008](TASK-008-add-asset-database-migration.md) | Nullable `image_key`. |
| [DB-010](../DATABASE.md#db-010) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md) | `timestamptz`, no audit/soft delete. |
| [DB-011](../DATABASE.md#db-011) | [TASK-008](TASK-008-add-asset-database-migration.md) | Trigram indexes. |
| [DB-012](../DATABASE.md#db-012) | [TASK-008](TASK-008-add-asset-database-migration.md) | Page/limit supports the indexes; query code later. |
| [DB-013](../DATABASE.md#db-013) | Later: [FEAT-005](../features/FEAT-005-dashboard.md) | Dashboard `GROUP BY`. |
| [DB-014](../DATABASE.md#db-014) | Later: [FEAT-003](../features/FEAT-003-asset-management.md) | Hard delete. |
| [DB-015](../DATABASE.md#db-015) | [TASK-005](TASK-005-add-authentication-database-migration.md); later: [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | Token family schema now; rotation code later. |
| [DB-016](../DATABASE.md#db-016) | Later: [FEAT-001](../features/FEAT-001-authentication-and-roles.md) | First-admin seed. |
| [DB-017](../DATABASE.md#db-017) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md) | Text limits and nullability. |
| [DB-018](../DATABASE.md#db-018) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | Language storage and default. |
| [DS-001](../design-system/README.md#ds-001)–[DS-019](../design-system/README.md#ds-019) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) | Foundations, tokens, components, accessibility, RTL, framework mapping. |
| [DS-020](../design-system/README.md#ds-020) | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | RTL, fonts, direction, and logical properties. |
| [DS-021](../design-system/README.md#ds-021) | [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Theme follows OS, then a persisted override. |
| [DS-022](../design-system/README.md#ds-022)–[DS-024](../design-system/README.md#ds-024) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) | Content, data visualization, and writing rules. |
| [ARCH-001](../ARCHITECTURE.md#arch-001)–[ARCH-018](../ARCHITECTURE.md#arch-018) | Existing code; all tasks | The monorepo, layers, modules, and naming already follow the architecture. |
| [ARCH-019](../ARCHITECTURE.md#arch-019) | [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-008](TASK-008-add-asset-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md) | Migrations and test database placement. |
| [ARCH-020](../ARCHITECTURE.md#arch-020)–[ARCH-022](../ARCHITECTURE.md#arch-022) | Existing code; later features | API modules and repository boundaries are preserved. |
| [ARCH-023](../ARCHITECTURE.md#arch-023)–[ARCH-025](../ARCHITECTURE.md#arch-025) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Design-system placement, tokens, and direct Mantine use. |
| [ARCH-026](../ARCHITECTURE.md#arch-026) | [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) | i18n placement. |
| [ARCH-027](../ARCHITECTURE.md#arch-027)–[ARCH-028](../ARCHITECTURE.md#arch-028) | [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md); later features | App-shell placement and feature routes. |
| [ARCH-029](../ARCHITECTURE.md#arch-029)–[ARCH-034](../ARCHITECTURE.md#arch-034) | Existing code; [TASK-003](TASK-003-centralize-web-api-config.md) | Shared types, API config, and web config boundaries. |
| [ARCH-035](../ARCHITECTURE.md#arch-035)–[ARCH-038](../ARCHITECTURE.md#arch-038) | Existing code; later features | Module boundaries, entities, repositories, storage. |
| [ARCH-039](../ARCHITECTURE.md#arch-039) | [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | No wrapper library; Mantine directly, extract only when justified. |
| [ARCH-040](../ARCHITECTURE.md#arch-040) | Existing code | React 19 is already in use. |

## 5. Spec changes made during planning

None.

## 6. Execution gate

A task is Ready only if every decision it relies on is Approved, its Blocked by is "None", its dependencies are Done (or allowed in parallel by section 2), and its acceptance criteria are complete. Otherwise nothing in it is started.

## 7. Out of scope / later

- [FEAT-001](../features/FEAT-001-authentication-and-roles.md)–[FEAT-005](../features/FEAT-005-dashboard.md) feature tasks: authentication, categories, assets, map, and dashboard screens and endpoints.
- The first-admin seed and shared auth DTOs: planned with [FEAT-001](../features/FEAT-001-authentication-and-roles.md).
- Object-storage implementation: [TDR-022](../tdrs/TDR-022-object-storage-images.md) is deferred; only the schema key is created now.
- Map and dashboard implementation: planned with [FEAT-004](../features/FEAT-004-interactive-map.md) and [FEAT-005](../features/FEAT-005-dashboard.md).
- Per-account language persistence: the foundation switch is in-memory; [FEAT-001](../features/FEAT-001-authentication-and-roles.md) persists it.
- CI/CD, production hosting, observability, backups, and the managed PostgreSQL provider: deferred in the TDRs.
- [TDR-004](../tdrs/TDR-004-react-vite-spa.md) wording (React 18 vs React 19): a documentation follow-up through `tdr-writer`, not a task.
- A wrapper component library: not used; Mantine is styled directly by the design-system theme and Tailwind ([ARCH-039](../ARCHITECTURE.md#arch-039)).
