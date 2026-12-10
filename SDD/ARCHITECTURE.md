# Architecture

## Purpose and inputs

This architecture defines where every kind of GeoAssets file lives, how the frontend and backend depend on each other, and how the specs map to code. It follows the Approved TDRs ([TDR-001](tdrs/TDR-001-reuse-current-stack.md) to [TDR-026](tdrs/TDR-026-leaflet-osm.md)), PRDs ([PRD-001](prds/PRD-001-user-roles-and-permissions.md) to [PRD-024](prds/PRD-024-dashboard-indicators.md)), the database design ([DB-001](DATABASE.md#db-001) to [DB-018](DATABASE.md#db-018)), and the design system ([DS-001](design-system/README.md#ds-001) to [DS-024](design-system/README.md#ds-024)). The existing repository was inspected and its current conventions are reused where they do not conflict with an Approved decision. No optional input is missing, no rule is Blocked, and every rule is Approved. Frontend and Backend subsections appear wherever the TDRs define both sides.

## Architecture at a glance

- **Style:** feature-first web application plus domain-module API, with layered dependencies.
- **Stack:** TypeScript; npm workspaces + Turborepo; React + Vite SPA; Mantine + Tailwind; TanStack Query + Zustand; i18next; NestJS REST API; PostgreSQL + PostGIS; TypeORM; Leaflet.
- **Key principles:**
  - Web features are vertical slices; API modules own their domain. [ARCH-003](#arch-003) [ARCH-004](#arch-004)
  - Dependencies point from composition to features to shared code to packages; features never import each other. [ARCH-008](#arch-008) [ARCH-009](#arch-009)
  - Each module owns its data; other modules use exported providers, never its entities. [ARCH-013](#arch-013)
  - Design tokens are the visual contract; reusable UI lives in the design-system package. [ARCH-023](#arch-023) [ARCH-024](#arch-024)
  - Business rules are enforced server-side and guarded by database constraints. [ARCH-014](#arch-014)

| Layer | Chosen technology | Source |
|---|---|---|
| Language | TypeScript | [TDR-001](tdrs/TDR-001-reuse-current-stack.md), [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) |
| Repository | npm workspaces + Turborepo | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) |
| Architecture | Separate SPA + REST API (modular monolith) | [TDR-003](tdrs/TDR-003-separate-spa-rest-api.md) |
| Frontend | React 19 + Vite + React Router | [TDR-001](tdrs/TDR-001-reuse-current-stack.md), [TDR-004](tdrs/TDR-004-react-vite-spa.md), [ARCH-040](#arch-040) |
| UI | Mantine v9 + Tailwind CSS 4 | [TDR-005](tdrs/TDR-005-mantine-tailwind-ui.md) |
| Client data | TanStack Query + Zustand | [TDR-006](tdrs/TDR-006-tanstack-query-zustand.md) |
| Forms | Mantine Form + Mantine Notifications | [TDR-007](tdrs/TDR-007-mantine-form-notifications.md) |
| Internationalization | i18next + react-i18next (Arabic default, English, RTL) | [TDR-008](tdrs/TDR-008-i18next-rtl.md) |
| Backend | NestJS | [TDR-009](tdrs/TDR-009-nestjs-backend.md) |
| API contract | REST `/api/v1` with `{data}` / `{error}` envelope | [TDR-010](tdrs/TDR-010-rest-contract-envelope.md) |
| Validation | class-validator + class-transformer | [TDR-011](tdrs/TDR-011-class-validator.md) |
| API docs | OpenAPI + Swagger at `/api/docs`, non-production | [TDR-012](tdrs/TDR-012-openapi-swagger.md) |
| Database | PostgreSQL + PostGIS | [TDR-013](tdrs/TDR-013-postgresql-postgis.md) |
| ORM | TypeORM + versioned migrations | [TDR-014](tdrs/TDR-014-typeorm-migrations.md) |
| Asset number | `AST-YYYY-NNNNNN`, per-year sequence | [TDR-015](tdrs/TDR-015-year-based-asset-number.md) |
| Pagination | Server-side `page` / `limit` | [TDR-016](tdrs/TDR-016-server-side-pagination.md) |
| Authentication | Access + refresh JWT in httpOnly cookies | [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) |
| Password hashing | Argon2id | [TDR-018](tdrs/TDR-018-argon2id-password-hashing.md) |
| Authorization | NestJS guards + roles decorator | [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md) |
| Hosting | Vercel (SPA static + NestJS Serverless Functions) | [TDR-020](tdrs/TDR-020-vercel-hosting.md) |
| Database hosting | Managed PostgreSQL + PostGIS with pooling | [TDR-021](tdrs/TDR-021-managed-postgresql-pooling.md) |
| Image storage | Object storage, one image per asset | [TDR-022](tdrs/TDR-022-object-storage-images.md) |
| Local development | Docker Compose PostgreSQL + PostGIS | [TDR-023](tdrs/TDR-023-docker-compose-local.md) |
| Frontend tests | Vitest + React Testing Library + Playwright | [TDR-024](tdrs/TDR-024-frontend-testing.md) |
| Backend tests | Vitest + Supertest | [TDR-025](tdrs/TDR-025-backend-testing.md) |
| Map | Leaflet + OpenStreetMap-compatible tiles | [TDR-026](tdrs/TDR-026-leaflet-osm.md) |

## Folder structure (Frontend / Backend)

Nothing in this tree is created by the architecture step; it is the target layout. All application code MUST live under `apps/` or `packages/`, and specification files MUST stay in `SDD/`. [ARCH-001](#arch-001) The two application source roots MUST be `apps/web/src` and `apps/api/src`. [ARCH-002](#arch-002) The web feature folders MUST be exactly `auth`, `categories`, `assets`, `map`, and `dashboard`. [ARCH-005](#arch-005) The API module folders MUST be exactly `auth`, `categories`, `assets`, and `dashboard`; the map feature MUST use assets endpoints and MUST NOT add an API module. [ARCH-006](#arch-006)

```text
geo-assets-app/
├── apps/
│   ├── web/                              # React SPA [ARCH-001]
│   │   ├── e2e/                          # Playwright end-to-end specs
│   │   ├── public/                       # static files served as-is
│   │   └── src/                          # web source root [ARCH-002]
│   │       ├── app/                      # composition root: App, providers, router, shell
│   │       ├── features/                 # one folder per product feature [ARCH-003]
│   │       │   ├── auth/                 # sign-in/out and account management [ARCH-005]
│   │       │   │   ├── api/              # TanStack Query hooks and calls
│   │       │   │   ├── components/       # feature-specific components
│   │       │   │   ├── pages/            # route-level screens
│   │       │   │   ├── schemas/          # Mantine Form validation schemas
│   │       │   │   ├── routes.tsx        # route objects exported to app
│   │       │   │   └── index.ts          # public entry [ARCH-010]
│   │       │   ├── categories/           # asset categories [ARCH-005]
│   │       │   ├── assets/               # asset registry [ARCH-005]
│   │       │   ├── map/                  # interactive map [ARCH-005]
│   │       │   └── dashboard/            # read-only indicators [ARCH-005]
│   │       ├── shared/                   # cross-feature code, no feature imports
│   │       │   ├── api/                  # HTTP client, query client
│   │       │   ├── config/               # web environment access [ARCH-033]
│   │       │   ├── i18n/                 # i18next setup and ar/en resources [ARCH-026]
│   │       │   └── stores/               # Zustand client state [ARCH-037]
│   │       ├── test/                     # test setup and shared test utilities
│   │       ├── main.tsx                  # entry: fonts, global CSS, root render
│   │       └── vite-env.d.ts
│   └── api/                              # NestJS API [ARCH-001]
│       ├── src/                          # API source root [ARCH-002]
│       │   ├── modules/                  # one folder per domain module [ARCH-004]
│       │   │   ├── auth/                 # sessions + users/accounts [ARCH-006]
│       │   │   │   ├── decorators/       # @Roles and related metadata [ARCH-035]
│       │   │   │   ├── dto/              # request/response DTOs [ARCH-021]
│       │   │   │   ├── entities/         # user, refresh token [ARCH-017]
│       │   │   │   ├── guards/           # JWT + roles guards [ARCH-035]
│       │   │   │   ├── auth.controller.ts
│       │   │   │   ├── auth.module.ts
│       │   │   │   ├── auth.service.ts
│       │   │   │   ├── users.controller.ts
│       │   │   │   ├── users.service.ts
│       │   │   │   ├── refresh-token.repository.ts
│       │   │   │   └── index.ts          # public entry [ARCH-012]
│       │   │   ├── categories/           # asset categories [ARCH-006]
│       │   │   ├── assets/               # asset CRUD, numbering, map reads, proximity [ARCH-006]
│       │   │   │   ├── dto/              # DTOs [ARCH-021]
│       │   │   │   ├── entities/         # asset, asset-number counter [ARCH-017]
│       │   │   │   ├── storage/          # object-storage adapter [ARCH-022]
│       │   │   │   ├── assets.controller.ts
│       │   │   │   ├── assets.module.ts
│       │   │   │   ├── assets.repository.ts
│       │   │   │   ├── assets.service.ts
│       │   │   │   ├── asset-number.service.ts
│       │   │   │   └── index.ts          # public entry [ARCH-012]
│       │   │   └── dashboard/            # read-only aggregates [ARCH-006]
│       │   ├── common/                   # filters, pipes, health (cross-cutting)
│       │   ├── config/                   # env validation and AppConfigService [ARCH-033]
│       │   ├── database/                 # TypeORM infrastructure
│       │   │   ├── migrations/           # versioned migrations [ARCH-019]
│       │   │   ├── seeds/                # one-time seed scripts [ARCH-020]
│       │   │   ├── data-source.ts
│       │   │   └── database-options.ts
│       │   ├── app.module.ts
│       │   └── main.ts
│       └── test/                         # Supertest end-to-end specs
├── packages/
│   ├── config/                           # shared ESLint and TypeScript presets
│   ├── design-system/                    # tokens, theme, CSS vars, reusable components [ARCH-023]
│   │   └── src/
│   │       ├── components/               # reusable UI components [ARCH-024]
│   │       ├── tokens.ts
│   │       ├── theme.ts
│   │       ├── css-variables-resolver.ts
│   │       ├── styles.css
│   │       └── index.ts                  # package public entry
│   └── shared-types/                     # API envelope and domain DTO types [ARCH-036]
├── SDD/                                  # specs only; no application code
├── docker-compose.yml                    # local PostgreSQL + PostGIS
├── eslint.config.mjs
├── package.json
├── turbo.json
└── tsconfig.json
```

## Domain map

This mapping is fixed. Module and feature names below MUST match the specs and the tree. [ARCH-007](#arch-007)

| Domain | PRDs | Data (SDD/DATABASE.md) | Module path | Key UI components (design system) | Rule |
|---|---|---|---|---|---|
| Authentication & roles | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-005](prds/PRD-005-email-password-sign-in-out.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](prds/PRD-007-account-email-uniqueness.md), [PRD-008](prds/PRD-008-password-minimum-length.md), [PRD-009](prds/PRD-009-deactivated-account-loses-access.md) | `users`, `refresh_tokens` ([DB-001](DATABASE.md#db-001), [DB-003](DATABASE.md#db-003), [DB-015](DATABASE.md#db-015), [DB-016](DATABASE.md#db-016), [DB-018](DATABASE.md#db-018)) | `apps/api/src/modules/auth/`; `apps/web/src/features/auth/` | Form field, Text input, Password input, Role and account badge, Data table, Modal and confirm dialog | [ARCH-007](#arch-007) |
| Asset categories | [PRD-010](prds/PRD-010-category-fields.md), [PRD-011](prds/PRD-011-category-name-uniqueness.md), [PRD-012](prds/PRD-012-category-deletion-guard.md) | `categories` ([DB-001](DATABASE.md#db-001), [DB-004](DATABASE.md#db-004), [DB-007](DATABASE.md#db-007)) | `apps/api/src/modules/categories/`; `apps/web/src/features/categories/` | Data table, Modal and confirm dialog, Empty state | [ARCH-007](#arch-007) |
| Asset management | [PRD-013](prds/PRD-013-asset-fields.md), [PRD-014](prds/PRD-014-auto-generated-asset-number.md), [PRD-015](prds/PRD-015-asset-statuses.md), [PRD-016](prds/PRD-016-required-asset-location.md), [PRD-017](prds/PRD-017-one-optional-asset-image.md), [PRD-018](prds/PRD-018-automatic-registration-date.md), [PRD-019](prds/PRD-019-permanent-asset-deletion.md) | `assets`, `asset_number_counters` ([DB-001](DATABASE.md#db-001), [DB-005](DATABASE.md#db-005), [DB-006](DATABASE.md#db-006), [DB-008](DATABASE.md#db-008), [DB-009](DATABASE.md#db-009), [DB-014](DATABASE.md#db-014)) | `apps/api/src/modules/assets/`; `apps/web/src/features/assets/` | Data table, Status badge, Image upload, Form field, Modal and confirm dialog | [ARCH-007](#arch-007) |
| Interactive map | [PRD-020](prds/PRD-020-map-display-and-status-distinction.md), [PRD-021](prds/PRD-021-set-location-on-map.md), [PRD-022](prds/PRD-022-search-and-filter.md), [PRD-023](prds/PRD-023-proximity-duplicate-warning.md) | `assets` (reads; [DB-008](DATABASE.md#db-008), [DB-011](DATABASE.md#db-011), [DB-012](DATABASE.md#db-012)) | `apps/api/src/modules/assets/` (no separate map module); `apps/web/src/features/map/` | Map marker and popup, Filter bar, Search input, Empty state | [ARCH-007](#arch-007) |
| Dashboard | [PRD-024](prds/PRD-024-dashboard-indicators.md) | `assets`, `categories` (aggregates; [DB-013](DATABASE.md#db-013)) | `apps/api/src/modules/dashboard/`; `apps/web/src/features/dashboard/` | Stat card, Dashboard breakdown | [ARCH-007](#arch-007) |

Feature records: [FEAT-001](features/FEAT-001-authentication-and-roles.md), [FEAT-002](features/FEAT-002-asset-categories.md), [FEAT-003](features/FEAT-003-asset-management.md), [FEAT-004](features/FEAT-004-interactive-map.md), [FEAT-005](features/FEAT-005-dashboard.md).

## Layers and dependency rules (Frontend / Backend)

### Frontend

Layers:

- `app`: composition root. It wires providers, the router, and the shell.
- `features`: vertical product slices. Each feature owns its pages, components, API hooks, schemas, and route objects.
- `shared`: cross-feature code with no feature knowledge (HTTP client, config, i18n, stores).
- `packages/design-system`: tokens, theme, CSS variables, and reusable UI components.
- `packages/shared-types`: API envelope and domain DTO types.

Dependency matrix (rows import from columns). ✅ = allowed, ❌ = forbidden, "same feature" = only within the same feature folder.

| Importer \ Imported | app | features | shared | design-system | shared-types |
|---|---|---|---|---|---|
| app | - | ✅ | ✅ | ✅ | ✅ |
| features | ❌ | same feature | ✅ | ✅ | ✅ |
| shared | ❌ | ❌ | - | ✅ | ✅ |
| design-system | ❌ | ❌ | ❌ | - | ✅ |
| shared-types | ❌ | ❌ | ❌ | ❌ | - |

Rules:

- The matrix MUST be enforced and the graph MUST stay acyclic. [ARCH-008](#arch-008)
- A web feature MUST NOT import another web feature. Composition happens only in `app`. [ARCH-009](#arch-009)
- Each web feature MUST expose its public surface through `apps/web/src/features/<feature>/index.ts`; imports from outside the feature MUST use that entry. [ARCH-010](#arch-010)

Allowed example: `features/assets/pages/assets-page.tsx` imports `@/shared/api/http` and `@geo/design-system`. Forbidden example: `features/assets/...` imports `@/features/map/...`.

```mermaid
graph TD
  app --> features
  app --> shared
  app --> designSystem[design-system]
  app --> sharedTypes[shared-types]
  features --> shared
  features --> designSystem
  features --> sharedTypes
  shared --> designSystem
  shared --> sharedTypes
  designSystem --> sharedTypes
```

### Backend

Layers:

- `modules`: domain modules (auth, categories, assets, dashboard).
- `common`: cross-cutting HTTP pieces (exception filter, validation pipe, health).
- `config`: environment validation and typed configuration.
- `database`: TypeORM data source, connection options, migrations, seeds.

Dependency matrix:

| Importer \ Imported | modules | common | config | database |
|---|---|---|---|---|
| modules | via public entry | ✅ | ✅ | ✅ |
| common | ❌ | - | ✅ | ❌ |
| config | ❌ | ❌ | - | ❌ |
| database | ❌ | ❌ | ✅ | - |

Rules:

- The matrix MUST be enforced and the graph MUST stay acyclic. [ARCH-011](#arch-011)
- Each API module MUST expose the providers other modules may use through `apps/api/src/modules/<domain>/index.ts`; imports from another module MUST use that entry. [ARCH-012](#arch-012)
- Modules MUST share data only through exported query/service providers; a module MUST NOT import another module's entity. [ARCH-013](#arch-013)
- Business rules MUST live in module services; database constraints are the final guard; controllers and UI MUST NOT be the only enforcement point. [ARCH-014](#arch-014)

Allowed example: `modules/dashboard/dashboard.service.ts` imports `{ AssetsQueryService }` from `../assets`. Forbidden example: `modules/dashboard/...` imports `../assets/entities/asset.entity`.

```mermaid
graph TD
  modules --> common
  modules --> config
  modules --> database
  common --> config
  database --> config
```

## Feature / module anatomy (Frontend / Backend)

### Frontend

A web feature MUST follow this anatomy [ARCH-015](#arch-015):

| Folder / file | Purpose | Public? |
|---|---|---|
| `pages/` | Route-level screens. | Exported through `index.ts` when routed. |
| `components/` | Components used only by this feature. | No. |
| `api/` | TanStack Query hooks and API calls. | Only if `index.ts` exposes them. |
| `schemas/` | Mantine Form validation schemas. | No. |
| `routes.tsx` | Route objects consumed by `app/router.tsx`. | Yes. |
| `index.ts` | The feature's public surface (pages, route objects, selected hooks). | Yes. |
| `*.test.ts(x)` | Colocated tests. | No. |

### Backend

An API module MUST follow this anatomy [ARCH-016](#arch-016):

| Folder / file | Purpose | Cross-module access |
|---|---|---|
| `<domain>.module.ts` | Nest module wiring. | Imported through `index.ts`. |
| `<domain>.controller.ts` | HTTP routes, guards, DTO validation. | No. |
| `<domain>.service.ts` | Business rules and DTO mapping. | Through the module's exported provider. |
| `<domain>.repository.ts` | TypeORM queries for this module. | No. |
| `dto/` | Request/response DTOs with validation and Swagger metadata. | No. |
| `entities/` | TypeORM entities owned by this module. | No. |
| `guards/`, `decorators/` | Auth-only cross-cutting pieces. | Through `index.ts` when needed. |
| `index.ts` | Public exports: the module and the providers other modules may use. | Yes. |
| `*.test.ts` | Colocated unit tests. | No. |

## Data-layer placement (Backend)

Data artifacts MUST live at these paths. [ARCH-017](#arch-017) [ARCH-018](#arch-018) [ARCH-019](#arch-019) [ARCH-020](#arch-020) [ARCH-021](#arch-021) [ARCH-022](#arch-022)

| Artifact | Location | Rule enforced here (per SDD/DATABASE.md) | Rule |
|---|---|---|---|
| Entities | `apps/api/src/modules/<domain>/entities/<name>.entity.ts` | Types and table mapping ([DB-001](DATABASE.md#db-001) to [DB-018](DATABASE.md#db-018)) | [ARCH-017](#arch-017) |
| Repositories | `apps/api/src/modules/<domain>/<name>.repository.ts` | Queries and indexes ([DB-006](DATABASE.md#db-006), [DB-008](DATABASE.md#db-008), [DB-011](DATABASE.md#db-011), [DB-012](DATABASE.md#db-012), [DB-013](DATABASE.md#db-013)) | [ARCH-018](#arch-018) |
| Migrations | `apps/api/src/database/migrations/` | Schema, constraints, extensions ([DB-001](DATABASE.md#db-001) to [DB-018](DATABASE.md#db-018)) | [ARCH-019](#arch-019) |
| Seeds | `apps/api/src/database/seeds/` | First System Admin from environment variables ([DB-016](DATABASE.md#db-016)) | [ARCH-020](#arch-020) |
| DTOs and mapping | `apps/api/src/modules/<domain>/dto/`; mapping in the module service | Input limits and shape ([DB-017](DATABASE.md#db-017)) | [ARCH-021](#arch-021) |
| Object storage | `apps/api/src/modules/assets/storage/` | Image key only ([DB-009](DATABASE.md#db-009), [DB-014](DATABASE.md#db-014); [TDR-022](tdrs/TDR-022-object-storage-images.md)) | [ARCH-022](#arch-022) |

Where each rule is enforced:

- Database constraints own uniqueness, required fields, enum values, foreign-key restrictions, location type, and asset-number uniqueness ([DB-003](DATABASE.md#db-003), [DB-004](DATABASE.md#db-004), [DB-005](DATABASE.md#db-005), [DB-006](DATABASE.md#db-006), [DB-007](DATABASE.md#db-007), [DB-008](DATABASE.md#db-008)).
- Services own password length, deactivation effects, immutable registration date, hard delete, proximity, search, dashboard aggregation, and role checks ([DB-010](DATABASE.md#db-010), [DB-014](DATABASE.md#db-014), [DB-015](DATABASE.md#db-015), [DB-017](DATABASE.md#db-017); [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md)).
- Controllers own DTO validation and route-level guards only; they MUST NOT contain business rules. [ARCH-014](#arch-014)

## Design-system placement (Frontend)

| Artifact | Location | Who may import it | Rule |
|---|---|---|---|
| Tokens, theme, CSS variables | `packages/design-system/src/tokens.ts`, `theme.ts`, `css-variables-resolver.ts` | Web app and design-system components | [ARCH-023](#arch-023) |
| Reusable UI components | `packages/design-system/src/components/` | Web app and design-system components | [ARCH-024](#arch-024) |
| Feature-specific components | `apps/web/src/features/<feature>/components/` | Only that feature | [ARCH-024](#arch-024) |
| Icons | `@tabler/icons-react` inside components | Web app and design-system components | [ARCH-025](#arch-025) |
| Fonts | `@fontsource/tajawal` and `@fontsource/roboto` imported in `apps/web/src/main.tsx` | Web entry only | [ARCH-025](#arch-025) |
| Global styles | `packages/design-system/src/styles.css` plus Leaflet CSS imported once in `apps/web/src/main.tsx` | Web entry only | [ARCH-025](#arch-025) |
| RTL and i18n | `apps/web/src/shared/i18n/` | `app` and `shared`; features through `shared` | [ARCH-026](#arch-026) |
| Map widgets | `apps/web/src/features/map/components/` and `apps/web/src/features/assets/components/` (location picker) | Only the owning feature | [ARCH-027](#arch-027) |

The design-system package already declares React and Mantine peer dependencies and exports source TypeScript. Reusable components MUST be exported from `packages/design-system/src/index.ts`. Token and component values are defined in `SDD/design-system/`; this file does not restate them.

## Naming conventions

Files, identifiers, routes, query keys, and imports MUST follow this table. [ARCH-028](#arch-028) [ARCH-029](#arch-029) [ARCH-030](#arch-030) [ARCH-031](#arch-031) [ARCH-032](#arch-032)

| Kind | Pattern | Example | Rule |
|---|---|---|---|
| Files and folders | kebab-case | `sign-in-page.tsx`, `asset-number.service.ts` | [ARCH-028](#arch-028) |
| React components | PascalCase export | `SignInPage`, `AssetTable` | [ARCH-028](#arch-028) |
| Hooks | `use` + PascalCase | `useAssetsQuery` | [ARCH-028](#arch-028) |
| Types, interfaces, enums | PascalCase | `AssetStatus` | [ARCH-028](#arch-028) |
| Functions and variables | camelCase | `createAsset` | [ARCH-028](#arch-028) |
| Constants and env vars | SCREAMING_SNAKE_CASE | `DEFAULT_PAGE_SIZE`, `DATABASE_URL` | [ARCH-029](#arch-029) |
| Nest files | `<name>.<kind>.ts` with `module`, `controller`, `service`, `repository`, `entity`, `dto`, `guard`, `decorator` | `assets.controller.ts` | [ARCH-028](#arch-028) |
| Feature public entry | `index.ts` in the feature folder | `features/assets/index.ts` | [ARCH-010](#arch-010) |
| Module public entry | `index.ts` in the module folder | `modules/assets/index.ts` | [ARCH-012](#arch-012) |
| API routes | `/api/v1/<plural-resource>` | `/api/v1/assets`, `/api/v1/categories` | [ARCH-030](#arch-030) |
| Account routes | `/api/v1/users`; session routes under `/api/v1/auth` | `/api/v1/users`, `/api/v1/auth/sign-in` | [ARCH-031](#arch-031) |
| Query keys | `[<domain>, ...]` | `['assets', filters]` | [ARCH-030](#arch-030) |
| Web imports | `@/` alias for `apps/web/src` | `@/shared/api/http` | [ARCH-032](#arch-032) |
| API imports | relative paths with a `.js` extension | `../assets/index.js` | [ARCH-032](#arch-032) |
| Database names | `snake_case` per the database design | see [DB-001](DATABASE.md#db-001) | [ARCH-030](#arch-030) |

## Cross-cutting concerns

These concerns MUST live at the listed locations. [ARCH-033](#arch-033) [ARCH-034](#arch-034) [ARCH-035](#arch-035) [ARCH-036](#arch-036) [ARCH-037](#arch-037) [ARCH-026](#arch-026)

| Concern | Where it lives | Who may use it | Rule |
|---|---|---|---|
| API configuration | `apps/api/src/config/` | All API code | [ARCH-033](#arch-033) |
| Web configuration | `apps/web/src/shared/config/` | `app`, `shared`, features | [ARCH-033](#arch-033) |
| API error envelope | `apps/api/src/common/filters/` | Global | [ARCH-034](#arch-034) |
| Web API errors | `apps/web/src/shared/api/` | `app`, `shared`, features | [ARCH-034](#arch-034) |
| Authentication and roles | `apps/api/src/modules/auth/guards/`, `decorators/` | Controllers and global guard | [ARCH-035](#arch-035) |
| i18n and RTL | `apps/web/src/shared/i18n/` | `app`, `shared`, features | [ARCH-026](#arch-026) |
| Validation | DTOs + global validation pipe (API); Mantine Form schemas (web) | Controllers and forms | [ARCH-014](#arch-014), [ARCH-021](#arch-021) |
| Shared API types | `packages/shared-types/src/` | Web and API | [ARCH-036](#arch-036) |
| Server state | `apps/web/src/features/<feature>/api/` | The owning feature | [ARCH-037](#arch-037) |
| Client UI state | `apps/web/src/shared/stores/` | `app`, `shared`, features | [ARCH-037](#arch-037) |
| Logging and observability | Not decided (deferred in the TDR README) | - | Manual review only |

## Where does X go?

| I am adding a ... | Put it in ... | It may import from ... |
|---|---|---|
| New screen | `apps/web/src/features/<feature>/pages/` and its `routes.tsx` | `shared`, `design-system`, `shared-types`, same feature |
| Feature-specific component | `apps/web/src/features/<feature>/components/` | Same feature, `shared`, `design-system` |
| Reusable component | `packages/design-system/src/components/` and export it from `index.ts` | Other design-system files, `shared-types` |
| New API endpoint | `apps/api/src/modules/<domain>/` controller + service | `common`, `config`, `database`, same domain |
| New entity | `apps/api/src/modules/<domain>/entities/` | Same module |
| New migration | `apps/api/src/database/migrations/` | `database` |
| New seed | `apps/api/src/database/seeds/` | `database`, `config` |
| Cross-module data need | Export a query/service provider from the module `index.ts` and inject it | The owning module's public entry |
| New environment variable | `apps/api/src/config/` or `apps/web/src/shared/config/` | - |
| New translation | `apps/web/src/shared/i18n/locales/ar.json` and `en.json` | - |
| New shared API type | `packages/shared-types/src/` | - |
| New map display component | `apps/web/src/features/map/components/` | `shared`, `design-system`, `shared-types`, same feature |
| New location picker | `apps/web/src/features/assets/components/` | Same feature, `shared`, `design-system` |
| New account endpoint | `apps/api/src/modules/auth/users.controller.ts` with route `/api/v1/users` | `common`, `config`, `database`, same module |

## Enforcement

- The dependency matrices MUST be enforced by the existing ESLint `boundaries` rules and `import/no-cycle` in `packages/config/eslint/index.mjs`. [ARCH-038](#arch-038)
- CI is deferred in the TDR README; until it exists, review every import against the matrix manually.
- Code review MUST check: imports match the matrix; cross-module imports use public entries; no cross-module entity imports; no raw token values in app code.
- Code MUST move to `shared` or a package only when two or more features use it. [ARCH-039](#arch-039)
- Splitting a module, adding a shared package, or changing a dependency direction requires a new ARCH rule that supersedes the old one.

Implementation follow-ups (not architecture decisions; to be handled in Build tasks):

- `apps/api/src/main.ts` needs the `/api/v1` global prefix and Swagger at `/api/docs` ([TDR-010](tdrs/TDR-010-rest-contract-envelope.md), [TDR-012](tdrs/TDR-012-openapi-swagger.md)).
- `apps/web/src/app/providers.tsx` must follow the OS theme and the account language instead of hardcoded light + RTL ([DS-008](design-system/README.md#ds-008), [DS-021](design-system/README.md#ds-021)).
- `apps/web/src/main.tsx` must add Roboto alongside Tajawal ([DS-007](design-system/README.md#ds-007), [DS-023](design-system/README.md#ds-023)).
- `packages/design-system` must be migrated from the legacy Meridian values to the new tokens ([DS-001](design-system/README.md#ds-001) to [DS-024](design-system/README.md#ds-024)).
- `apps/web/src/shared/api/http-client.ts` must read configuration through `shared/config` ([ARCH-033](#arch-033)).
- `packages/shared-types` must add the domain DTO types next to the envelope ([ARCH-036](#arch-036)).
- [TDR-004](tdrs/TDR-004-react-vite-spa.md)'s "React 18" wording should be corrected through `tdr-writer`; the code follows React 19 ([ARCH-040](#arch-040)).

## Decision log

| ID | Rule (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="arch-001"></a>ARCH-001 | Monorepo with `apps/web`, `apps/api`, `packages/*`, and specs in `SDD/` | Derived from [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) and [TDR-003](tdrs/TDR-003-separate-spa-rest-api.md); no options were offered | Approved | Derived | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-003](tdrs/TDR-003-separate-spa-rest-api.md) | 2026-12-10 |
| <a id="arch-002"></a>ARCH-002 | Source roots are `apps/web/src` and `apps/api/src`; shared code lives in `packages/*` | Derived from the existing repository layout; no options were offered | Approved | Derived | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) | 2026-12-10 |
| <a id="arch-003"></a>ARCH-003 | Web code is organized feature-first | Open | Approved | A ⭐✅ Feature-first web + domain modules API; B Layer-first in both apps; C Feature-first web + layer-first API; D Not decided yet | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-004](tdrs/TDR-004-react-vite-spa.md) | 2026-12-10 |
| <a id="arch-004"></a>ARCH-004 | API code is organized by domain modules | Open | Approved | A ⭐✅ Feature-first web + domain modules API; B Layer-first in both apps; C Feature-first web + layer-first API; D Not decided yet | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-009](tdrs/TDR-009-nestjs-backend.md) | 2026-12-10 |
| <a id="arch-005"></a>ARCH-005 | Web features are `auth`, `categories`, `assets`, `map`, `dashboard` | Open | Approved | A ⭐✅ 5 web features, 4 API modules; B Split accounts out (6 web / 5 API); C Collapse map and dashboard (3 web / 3 API); D Not decided yet | [FEAT-001](features/FEAT-001-authentication-and-roles.md), [FEAT-002](features/FEAT-002-asset-categories.md), [FEAT-003](features/FEAT-003-asset-management.md), [FEAT-004](features/FEAT-004-interactive-map.md), [FEAT-005](features/FEAT-005-dashboard.md) | 2026-12-10 |
| <a id="arch-006"></a>ARCH-006 | API modules are `auth`, `categories`, `assets`, `dashboard`; map uses assets endpoints | Open | Approved | A ⭐✅ 5 web features, 4 API modules; B Split accounts out (6 web / 5 API); C Collapse map and dashboard (3 web / 3 API); D Not decided yet | [TDR-009](tdrs/TDR-009-nestjs-backend.md), [PRD-020](prds/PRD-020-map-display-and-status-distinction.md), [PRD-024](prds/PRD-024-dashboard-indicators.md) | 2026-12-10 |
| <a id="arch-007"></a>ARCH-007 | The domain-to-code mapping is fixed by the domain map table | Open | Approved | A ⭐✅ 5 web features, 4 API modules; B Split accounts out (6 web / 5 API); C Collapse map and dashboard (3 web / 3 API); D Not decided yet | [TDR-009](tdrs/TDR-009-nestjs-backend.md), [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-024](prds/PRD-024-dashboard-indicators.md), [DB-001](DATABASE.md#db-001) | 2026-12-10 |
| <a id="arch-008"></a>ARCH-008 | The frontend dependency matrix is enforced and acyclic | Derived from the existing ESLint boundaries and [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md)/[TDR-003](tdrs/TDR-003-separate-spa-rest-api.md); no options were offered | Approved | Derived | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-003](tdrs/TDR-003-separate-spa-rest-api.md) | 2026-12-10 |
| <a id="arch-009"></a>ARCH-009 | Web features do not import other features; `app` composes them | Open | Approved | A ⭐✅ No cross-feature imports; API via providers; B Yes, only through a public index.ts; C Yes, freely within each app; D Not decided yet | [TDR-004](tdrs/TDR-004-react-vite-spa.md) | 2026-12-10 |
| <a id="arch-010"></a>ARCH-010 | Web features expose a public `index.ts`; outside imports use it | Derived from [ARCH-009](#arch-009); no options were offered | Approved | Derived | [ARCH-009](#arch-009) | 2026-12-10 |
| <a id="arch-011"></a>ARCH-011 | The backend dependency matrix is enforced and acyclic | Derived from the existing ESLint boundaries and [TDR-009](tdrs/TDR-009-nestjs-backend.md); no options were offered | Approved | Derived | [TDR-009](tdrs/TDR-009-nestjs-backend.md) | 2026-12-10 |
| <a id="arch-012"></a>ARCH-012 | API modules expose cross-module providers through `index.ts` | Derived from [ARCH-009](#arch-009) and [ARCH-013](#arch-013); no options were offered | Approved | Derived | [ARCH-009](#arch-009), [ARCH-013](#arch-013) | 2026-12-10 |
| <a id="arch-013"></a>ARCH-013 | Modules share data through exported query/service providers; no cross-module entity imports | Open | Approved | A ⭐✅ Exported query/service providers; B Allow cross-module entity imports; C Shared entities package; D Not decided yet | [TDR-009](tdrs/TDR-009-nestjs-backend.md), [TDR-014](tdrs/TDR-014-typeorm-migrations.md), [DB-001](DATABASE.md#db-001) | 2026-12-10 |
| <a id="arch-014"></a>ARCH-014 | Business rules live in services; DB constraints are the final guard; not in controllers/UI | Derived from [DB-003](DATABASE.md#db-003) to [DB-018](DATABASE.md#db-018) and [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md); no options were offered | Approved | Derived | [DB-003](DATABASE.md#db-003), [DB-018](DATABASE.md#db-018), [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md) | 2026-12-10 |
| <a id="arch-015"></a>ARCH-015 | Web features follow the standard feature anatomy | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-004](tdrs/TDR-004-react-vite-spa.md) | 2026-12-10 |
| <a id="arch-016"></a>ARCH-016 | API modules follow the standard module anatomy | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-009](tdrs/TDR-009-nestjs-backend.md) | 2026-12-10 |
| <a id="arch-017"></a>ARCH-017 | TypeORM entities live per module under `entities/` | Open | Approved | A ⭐✅ Per module, migrations/seeds centralised; B Everything in src/database; C Entities per module, repositories central; D Not decided yet | [TDR-014](tdrs/TDR-014-typeorm-migrations.md), [DB-001](DATABASE.md#db-001) | 2026-12-10 |
| <a id="arch-018"></a>ARCH-018 | Repositories live per module beside their service | Open | Approved | A ⭐✅ Per module, migrations/seeds centralised; B Everything in src/database; C Entities per module, repositories central; D Not decided yet | [TDR-014](tdrs/TDR-014-typeorm-migrations.md), [DB-011](DATABASE.md#db-011) | 2026-12-10 |
| <a id="arch-019"></a>ARCH-019 | Migrations live in `apps/api/src/database/migrations/` | Derived from [TDR-014](tdrs/TDR-014-typeorm-migrations.md) and [TDR-023](tdrs/TDR-023-docker-compose-local.md); no options were offered | Approved | Derived | [TDR-014](tdrs/TDR-014-typeorm-migrations.md), [TDR-023](tdrs/TDR-023-docker-compose-local.md) | 2026-12-10 |
| <a id="arch-020"></a>ARCH-020 | The first-admin seed lives in `apps/api/src/database/seeds/` and reads env vars | Derived from [DB-016](DATABASE.md#db-016) and [TDR-014](tdrs/TDR-014-typeorm-migrations.md); no options were offered | Approved | Derived | [DB-016](DATABASE.md#db-016), [TDR-014](tdrs/TDR-014-typeorm-migrations.md) | 2026-12-10 |
| <a id="arch-021"></a>ARCH-021 | DTOs live per module; mapping happens in the module; entities are never returned | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-011](tdrs/TDR-011-class-validator.md), [DB-017](DATABASE.md#db-017) | 2026-12-10 |
| <a id="arch-022"></a>ARCH-022 | The object-storage adapter lives in `modules/assets/storage/`; only the image key is stored | Derived from [TDR-022](tdrs/TDR-022-object-storage-images.md); no options were offered | Approved | Derived | [TDR-022](tdrs/TDR-022-object-storage-images.md), [DB-009](DATABASE.md#db-009) | 2026-12-10 |
| <a id="arch-023"></a>ARCH-023 | Tokens, theme, and CSS variables live in `packages/design-system` | Derived from [DS-019](design-system/README.md#ds-019) and [TDR-005](tdrs/TDR-005-mantine-tailwind-ui.md); no options were offered | Approved | Derived | [DS-019](design-system/README.md#ds-019), [TDR-005](tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="arch-024"></a>ARCH-024 | Reusable components live in `packages/design-system`; feature components stay in features | Open | Approved | A ⭐ Package for tokens, shared/ui for components; B ✅ All reusable components in the design-system package; C No shared UI layer; D Not decided yet | [DS-018](design-system/README.md#ds-018), [DS-019](design-system/README.md#ds-019), [TDR-005](tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="arch-025"></a>ARCH-025 | Fonts, icons, and global styles follow the documented placement | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [DS-007](design-system/README.md#ds-007), [DS-023](design-system/README.md#ds-023), [TDR-005](tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="arch-026"></a>ARCH-026 | RTL and i18n setup live in `apps/web/src/shared/i18n/`; direction is set on the root | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-008](tdrs/TDR-008-i18next-rtl.md), [DS-020](design-system/README.md#ds-020) | 2026-12-10 |
| <a id="arch-027"></a>ARCH-027 | Map display lives in `features/map`; the picker lives in `features/assets`; Leaflet CSS loads once | Derived from [TDR-026](tdrs/TDR-026-leaflet-osm.md) and [ARCH-009](#arch-009); no options were offered | Approved | Derived | [TDR-026](tdrs/TDR-026-leaflet-osm.md), [ARCH-009](#arch-009) | 2026-12-10 |
| <a id="arch-028"></a>ARCH-028 | Files are kebab-case; components/types are PascalCase; functions are camelCase | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-001](tdrs/TDR-001-reuse-current-stack.md) | 2026-12-10 |
| <a id="arch-029"></a>ARCH-029 | Constants and environment variables are SCREAMING_SNAKE_CASE | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-001](tdrs/TDR-001-reuse-current-stack.md) | 2026-12-10 |
| <a id="arch-030"></a>ARCH-030 | API routes are `/api/v1/<plural>`; query keys start with the domain | Derived from [TDR-010](tdrs/TDR-010-rest-contract-envelope.md) and [TDR-016](tdrs/TDR-016-server-side-pagination.md); no options were offered | Approved | Derived | [TDR-010](tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](tdrs/TDR-016-server-side-pagination.md), [DB-001](DATABASE.md#db-001) | 2026-12-10 |
| <a id="arch-031"></a>ARCH-031 | Account routes are `/api/v1/users`; session routes are under `/api/v1/auth` | Open | Approved | A ⭐✅ /api/v1/users; B /api/v1/accounts; C /api/v1/auth/users; D Not decided yet | [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [DB-001](DATABASE.md#db-001) | 2026-12-10 |
| <a id="arch-032"></a>ARCH-032 | Web imports use `@/`; API imports use `.js`; import cycles are forbidden | Derived from the existing code and ESLint config; no options were offered | Approved | Derived | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-009](tdrs/TDR-009-nestjs-backend.md) | 2026-12-10 |
| <a id="arch-033"></a>ARCH-033 | API env access lives in `src/config`; web env access lives in `shared/config` | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-001](tdrs/TDR-001-reuse-current-stack.md), [TDR-020](tdrs/TDR-020-vercel-hosting.md) | 2026-12-10 |
| <a id="arch-034"></a>ARCH-034 | API errors use the envelope via `common/filters`; web errors use `shared/api` | Derived from [TDR-010](tdrs/TDR-010-rest-contract-envelope.md) and the existing code; no options were offered | Approved | Derived | [TDR-010](tdrs/TDR-010-rest-contract-envelope.md) | 2026-12-10 |
| <a id="arch-035"></a>ARCH-035 | Auth guards and decorators live in `modules/auth` and register globally | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md) | 2026-12-10 |
| <a id="arch-036"></a>ARCH-036 | API contract types are hand-written in `packages/shared-types` | Open | Approved | A ⭐✅ Hand-written types in packages/shared-types; B Generate types from OpenAPI; C Duplicate types per app; D Not decided yet | [TDR-010](tdrs/TDR-010-rest-contract-envelope.md), [TDR-012](tdrs/TDR-012-openapi-swagger.md) | 2026-12-10 |
| <a id="arch-037"></a>ARCH-037 | Server state lives in feature `api/`; client UI state lives in `shared/stores` | Derived from [TDR-006](tdrs/TDR-006-tanstack-query-zustand.md); no options were offered | Approved | Derived | [TDR-006](tdrs/TDR-006-tanstack-query-zustand.md) | 2026-12-10 |
| <a id="arch-038"></a>ARCH-038 | ESLint boundaries and `import/no-cycle` enforce the matrices; CI is deferred | Derived from the existing ESLint config; no options were offered | Approved | Derived | [TDR-001](tdrs/TDR-001-reuse-current-stack.md), [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) | 2026-12-10 |
| <a id="arch-039"></a>ARCH-039 | Code moves to shared code or a package only when two or more features use it | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-002](tdrs/TDR-002-monorepo-npm-workspaces-turborepo.md) | 2026-12-10 |
| <a id="arch-040"></a>ARCH-040 | The React version follows the installed React 19 current stack | Open | Approved | A ⭐✅ Follow installed React 19; B Pin React 18; C Not decided yet | [TDR-001](tdrs/TDR-001-reuse-current-stack.md), [TDR-004](tdrs/TDR-004-react-vite-spa.md) | 2026-12-10 |

## Pending (Not approved / Blocked)

None. Every rule is Approved and nothing is Blocked. The logged "React 18" wording in [TDR-004](tdrs/TDR-004-react-vite-spa.md) is a documentation follow-up, not an open architecture decision; the code follows React 19 per [ARCH-040](#arch-040).
