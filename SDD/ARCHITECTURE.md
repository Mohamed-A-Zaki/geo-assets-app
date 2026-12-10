# Architecture

## Purpose and inputs
This file defines where every kind of file lives in GeoAssets, how files are named, and who is allowed to depend on whom, for **[FEAT-001](features/FEAT-001-organizations-and-registration.md) Organizations & Registration** and the project-wide structure it introduces. It follows the approved technical decisions ([TDR-001](tdrs/TDR-001-monorepo-and-tooling.md) … [TDR-021](tdrs/TDR-021-design-system-integration.md)), the product rules ([PRD-001](prds/PRD-001-user-roles-and-access-scope.md) … [PRD-013](prds/PRD-013-password-storage-security.md)), the data model ([DATABASE.md](DATABASE.md), [DB-001](DATABASE.md#db-001) … [DB-012](DATABASE.md#db-012)), and the design system ([design-system/README.md](design-system/README.md), [DS-040](design-system/README.md#ds-040) / [DS-042](design-system/README.md#ds-042) / [DS-045](design-system/README.md#ds-045)). All required inputs exist; no rule is Blocked and no section is omitted.

## Architecture at a glance
- **Style:** a Turborepo monorepo (npm Workspaces) with a **feature-first + shared** frontend and **NestJS feature modules** backend, with strictly one-way dependencies and no cycles [[ARCH-001](#arch-001), [ARCH-002](#arch-002), [ARCH-010](#arch-010)].
- **Stack (from TDRs):** React + Vite SPA ([TDR-002](tdrs/TDR-002-frontend-framework-and-build.md)) with Mantine v9 + Tailwind v4 via `tailwind-preset-mantine` ([TDR-021](tdrs/TDR-021-design-system-integration.md)), TanStack Query + Zustand ([TDR-004](tdrs/TDR-004-state-management.md)), React Router + Mantine Form + Notifications ([TDR-005](tdrs/TDR-005-forms-notifications-routing.md)), Leaflet ([TDR-006](tdrs/TDR-006-maps.md)); NestJS 12 ESM ([TDR-008](tdrs/TDR-008-backend-framework.md)) REST ([TDR-009](tdrs/TDR-009-api-style.md)) + TypeORM ([TDR-010](tdrs/TDR-010-orm.md)) + PostgreSQL/PostGIS ([TDR-011](tdrs/TDR-011-database.md)) + migrations ([TDR-012](tdrs/TDR-012-migrations.md)) + class-validator ([TDR-013](tdrs/TDR-013-backend-validation.md)) + JWT ([TDR-015](tdrs/TDR-015-authentication.md)) + Swagger ([TDR-020](tdrs/TDR-020-api-documentation.md)).
- **Key principles:**
  - Features are vertical slices; a feature never imports another feature — cross-feature composition happens in `app/` [[ARCH-003](#arch-003)].
  - Business/data logic lives in custom hooks; UI files stay presentational [[ARCH-005](#arch-005)].
  - Dependency direction is enforced by `eslint-plugin-boundaries` + `import/no-cycle`, not by convention alone [[ARCH-007](#arch-007)].
  - Server state lives in TanStack Query and client/UI state (including global modals) in Zustand; server data is never mirrored into a store [[ARCH-009](#arch-009)].

## Folder structure

### Repository root
```text
geoassets/
├── apps/
│   ├── web/                     # React + Vite SPA (TDR-002) [ARCH-002]
│   └── api/                     # NestJS 12 ESM REST API (TDR-008) [ARCH-010]
├── packages/
│   ├── design-system/           # thin Mantine theme + tailwind-preset-mantine stylesheet [ARCH-022]
│   ├── shared-types/            # neutral API/domain types shared by web and api (TDR-001) [ARCH-015]
│   └── config/                  # shared tsconfig, eslint (incl. boundaries), prettier, turbo presets [ARCH-015]
├── SDD/                         # specs and plan only, never code
├── package.json                 # npm workspaces + Turbo scripts [ARCH-001]
├── package-lock.json
├── turbo.json
├── tsconfig.json
├── compose.yaml                 # PostgreSQL + PostGIS local infra (TDR-019)
└── .env.example
```

### Frontend — `apps/web`
```text
apps/web/
├── index.html
├── e2e/                         # Playwright browser journeys (*.spec.ts) [ARCH-016]
├── src/
│   ├── main.tsx                 # entry: mounts providers + router
│   ├── app/                     # composition root (the only place that wires features together) [ARCH-002]
│   │   ├── providers.tsx        # MantineProvider, DirectionProvider(rtl), QueryClientProvider, Notifications [ARCH-018]
│   │   ├── router.tsx           # React Router routes + auth route guard [ARCH-018]
│   │   └── app-shell.tsx        # AppShell / Sidebar composition
│   ├── features/                # one vertical slice per domain; never import each other [ARCH-003]
│   │   ├── organizations/       # FEAT-001: registration + org profile
│   │   ├── auth/                # FEAT-002 (later)
│   │   ├── categories/          # FEAT-003 (later)
│   │   ├── assets/              # FEAT-004 (later)
│   │   ├── map/                 # FEAT-005 (later)
│   │   ├── dashboard/           # FEAT-006 (later)
│   │   └── platform/            # FEAT-007 (later)
│   └── shared/                  # cross-feature primitives and infrastructure [ARCH-002]
│       ├── api/                 # http client, query client, error mapping
│       ├── components/          # generic composed components (not domain-specific)
│       ├── hooks/               # generic reusable hooks
│       ├── stores/              # ui-store.ts (global modal/sidebar state) [ARCH-009]
│       ├── lib/                 # utilities (e.g. format-date.ts)
│       └── types/               # shared frontend types
```

### Backend — `apps/api`
```text
apps/api/
├── test/                        # Supertest API E2E (*.e2e.test.ts) [ARCH-016]
├── src/
│   ├── main.ts                  # bootstrap: global ValidationPipe, exception filter, Swagger [ARCH-017]
│   ├── app.module.ts
│   ├── common/                  # guards, decorators, filters, interceptors, pipes (cross-cutting) [ARCH-018]
│   ├── config/                  # validated environment/config module [ARCH-018]
│   ├── database/                # data source + entities + migrations + seeds (one-way: modules import here) [ARCH-012]
│   │   ├── data-source.ts
│   │   ├── entities/            # organization.entity.ts, user.entity.ts (match DATABASE.md)
│   │   ├── migrations/
│   │   └── seeds/               # secure PLATFORM_ADMIN seed (PRD-003)
│   └── modules/                 # feature modules (TDR-008) [ARCH-010]
│       ├── auth/
│       ├── organizations/       # registration (atomic org + admin) + profile
│       ├── users/               # accounts/roles read model
│       ├── categories/          # FEAT-003 (later)
│       ├── assets/              # FEAT-004 (later)
│       └── platform/            # FEAT-007 (later)
```

### Shared packages
```text
packages/design-system/
├── src/
│   ├── theme.ts                 # Mantine createTheme: blue primary, Tajawal, defaultRadius (DS-041/DS-042)
│   ├── styles.css               # imports the preset all-in-one stylesheet once (DS-040)
│   └── index.ts                 # exports the theme
└── README.md                    # wiring notes; no wrappers or token pipeline [ARCH-022]
packages/shared-types/           # framework-neutral request/response/domain types [ARCH-015]
packages/config/                 # tsconfig/eslint/prettier/turbo base configs [ARCH-015]
```

## Domain map
| Domain | PRDs | Data ([`DATABASE.md`](DATABASE.md)) | Module path | Key UI components (design system) | Rule |
|---|---|---|---|---|---|
| Organizations & registration | [PRD-004](prds/PRD-004-atomic-organization-registration.md), [PRD-006](prds/PRD-006-organization-profile-fields.md), [PRD-007](prds/PRD-007-organization-name-uniqueness.md), [PRD-008](prds/PRD-008-organization-contact-email.md), [PRD-014](prds/PRD-014-organization-profile-editing-in-feat-002.md) | `organizations` ([DB-002](DATABASE.md#db-002)) | `apps/web/src/features/organizations/` + `apps/api/src/modules/organizations/` | registration form, profile form (Mantine TextInput, PasswordInput, Button, Card, Alert) | [ARCH-002](#arch-002) |
| Accounts, roles & admin provisioning | [PRD-001](prds/PRD-001-user-roles-and-access-scope.md), [PRD-003](prds/PRD-003-platform-admin-provisioning.md), [PRD-005](prds/PRD-005-single-organization-admin.md), [PRD-009](prds/PRD-009-user-email-uniqueness.md), [PRD-013](prds/PRD-013-password-storage-security.md) | `users` ([DB-003](DATABASE.md#db-003)) | `apps/web/src/features/organizations/` (registration) + `apps/api/src/modules/users/` | account fields in registration form; Platform Admin via seed (no UI) | [ARCH-002](#arch-002) |
| Tenant isolation (project-wide) | [PRD-002](prds/PRD-002-tenant-data-isolation.md) | all organization-scoped rows | `apps/api/src/common/` + per-module services | None | [ARCH-013](#arch-013) |

Later features (authentication, categories, assets, map, dashboards, platform oversight) are named in [`features/`](features/README.md) and will extend this map when their PRDs are approved; none is designed here.

## Layers and dependency rules

### Frontend layers
- **app** — composition root: providers, router, app shell. The only layer allowed to combine features.
- **features** — vertical slices, one domain each.
- **shared** — cross-feature infrastructure (http client, query client, global UI store, generic components/hooks/lib).
- **design-system** (`@geo/design-system`) — the thin Mantine theme and the preset all-in-one stylesheet; no base components.
- **shared-types** (`@geo/shared-types`) — framework-neutral types (leaf).

Dependency matrix (rows import from columns). ✅ allowed, ❌ forbidden:

| Importer \ Imported | app | features | shared | design-system | shared-types |
|---|---|---|---|---|---|
| app | – | ✅ | ✅ | ✅ | ✅ |
| features | ❌ | ❌ (own slice only) | ✅ | ✅ | ✅ |
| shared | ❌ | ❌ | – | ✅ | ✅ |
| design-system | ❌ | ❌ | ❌ | – | ✅ |
| shared-types | ❌ | ❌ | ❌ | ❌ | – |

A feature **never** imports another feature or `app/`; cross-feature composition is done in `app/` [[ARCH-003](#arch-003)]. The graph is acyclic; `import/no-cycle` enforces it [[ARCH-007](#arch-007)].

Inside a feature (see [Feature anatomy](#feature--module-anatomy)) the direction is:
`pages/layouts → components, hooks` ; `hooks → api, stores` ; `api → shared/api` ; `stores → shared`. Presentational `components/` never import `api/` or `stores/`.

### Backend layers
- **modules** — NestJS feature modules; each owns its controller, service, DTOs, and (optional) repository.
- **common** — cross-cutting guards, decorators, filters, interceptors, pipes (imported by modules; never imports modules).
- **config** — validated configuration (imported by all; never imports modules).
- **database** — data source, entities, migrations, seeds (imported by modules; never imports modules).

Dependency matrix:

| Importer \ Imported | modules | common | config | database |
|---|---|---|---|---|
| modules | one-way edges only | ✅ | ✅ | ✅ |
| common | ❌ | – | ✅ | ❌ |
| config | ❌ | ❌ | – | ❌ |
| database | ❌ | ❌ | ✅ | – |

Modules do not import each other freely: a module may depend on another **only** through that module's exported service, and only in one direction (no two modules importing each other). For [FEAT-001](features/FEAT-001-organizations-and-registration.md), `organizations` → `users` (registration creates the admin) is the only allowed edge; `users` must not import `organizations` [[ARCH-010](#arch-010)].

```mermaid
graph LR
  app --> features
  features --> shared
  shared --> design-system
  features --> design-system
  features --> shared-types
  app --> shared-types
```

## Feature / module anatomy
### Frontend feature anatomy
Every `apps/web/src/features/<domain>/` has:

```text
<domain>/
├── components/        # presentational only; props in, JSX out; no api/ or store/ imports [ARCH-005]
├── pages/             # *-page.tsx containers: call hooks, pass props to components
├── layouts/           # *-layout.tsx layout containers
├── hooks/             # use-*.ts: all business/data logic; call api + stores
├── api/               # *-service.ts: TanStack Query queries/mutations around the http client
├── stores/            # *-store.ts: Zustand state scoped to this feature
├── types/             # domain types not shared outside the feature
└── index.ts           # the feature's public API; the only entry other layers may import
```

- **Public API:** other layers import a feature only through `features/<domain>/index.ts` [[ARCH-004](#arch-004), [ARCH-019](#arch-019)].
- **Logic vs UI:** `components/` files are presentational and must not fetch data or touch global stores; `pages/` and `layouts/` are containers that call custom hooks and pass props [[ARCH-005](#arch-005)].

### Backend module anatomy
```text
<domain>/
├── <domain>.module.ts
├── <domain>.controller.ts
├── <domain>.service.ts        # business logic + transaction orchestration
├── dto/                       # create-*.dto.ts / update-*.dto.ts (class-validator)
├── repositories/              # optional custom queries over TypeORM
└── index.ts                   # optional barrel exporting the service for permitted one-way edges
```
Entities live in `apps/api/src/database/entities/` (not in modules) so the data layer never imports modules [[ARCH-012](#arch-012)].

## Data-layer placement
| Artifact | Location | Governance (from [`DATABASE.md`](DATABASE.md)) | Rule |
|---|---|---|---|
| Entities / models | `apps/api/src/database/entities/` | fields, keys, constraints per [DB-002](DATABASE.md#db-002), [DB-003](DATABASE.md#db-003) | [ARCH-012](#arch-012) |
| Repositories / custom queries | `apps/api/src/modules/<domain>/repositories/` | query shape only; no schema duplication | [ARCH-012](#arch-012) |
| Migrations | `apps/api/src/database/migrations/` | TypeORM migrations; `synchronize` off ([TDR-012](tdrs/TDR-012-migrations.md)) | [ARCH-012](#arch-012) |
| Seeds | `apps/api/src/database/seeds/` | secure `PLATFORM_ADMIN` seed ([PRD-003](prds/PRD-003-platform-admin-provisioning.md)) | [ARCH-012](#arch-012) |
| DTOs + validation | `apps/api/src/modules/<domain>/dto/` | class-validator, global ValidationPipe ([TDR-013](tdrs/TDR-013-backend-validation.md)) | [ARCH-012](#arch-012) |
| Transactions | `services` via TypeORM `DataSource.transaction` | atomic registration, org + first admin ([PRD-004](prds/PRD-004-atomic-organization-registration.md)) | [ARCH-013](#arch-013) |
| Tenant scoping | service layer using the authenticated organization | isolation from the token, never from client input ([PRD-002](prds/PRD-002-tenant-data-isolation.md)) | [ARCH-013](#arch-013) |

Schema details are never restated here; link [DATABASE.md](DATABASE.md) and its DB IDs.

## Design-system placement
| Artifact | Location | Who may import it | Rule |
|---|---|---|---|
| Mantine theme (`createTheme`) | `packages/design-system/src/theme.ts` | all frontend code | [ARCH-022](#arch-022) |
| Preset all-in-one stylesheet (`tailwind-preset-mantine`) | `packages/design-system/src/styles.css` | imported once in `apps/web/src/main.tsx` | [ARCH-022](#arch-022) |
| App provider (`MantineProvider`, `DirectionProvider`) | `apps/web/src/app/providers.tsx` | `app/` | [ARCH-022](#arch-022) |
| UI components | `@mantine/core` (and Mantine packages) directly | `app/`, `shared/`, [`features/`](features/README.md) | [ARCH-022](#arch-022) |
| Composed generic components | `apps/web/src/shared/components/` | [`features/`](features/README.md), `app/` | [ARCH-022](#arch-022) |
| Feature components | `apps/web/src/features/<domain>/components/` | within the same feature only | [ARCH-022](#arch-022) |
| Icons and assets | `@tabler/icons-react` directly | all frontend code | [ARCH-022](#arch-022) |
| RTL / i18n | `DirectionProvider` in `apps/web/src/app/providers.tsx`; locale helpers in `shared/lib/` | `app/`, `shared/`, [`features/`](features/README.md) | [ARCH-022](#arch-022) |

The Mantine theme and Mantine's defaults own every design value; the preset's all-in-one stylesheet aliases Tailwind utilities to the runtime Mantine variables. No `--geo-*` layer, generated stylesheet, token-generation script, or wrapper components exist ([DS-040](design-system/README.md#ds-040), [DS-043](design-system/README.md#ds-043)).

## Naming conventions
**Frontend** follows these exact rules:

| File type | Convention | Example |
|---|---|---|
| Pages | `*-page.tsx` | `dashboard-page.tsx` |
| Layouts | `*-layout.tsx` | `dashboard-layout.tsx` |
| Components | descriptive name only | `asset-card.tsx` |
| Stores | `*-store.ts` | `asset-store.ts` |
| Types | descriptive name only | `asset.ts` |
| Services | `*-service.ts` | `asset-service.ts` |
| Custom hooks | `use-*.ts` | `use-assets.ts` |
| Constants | `*-constants.ts` | `map-constants.ts` |
| Utilities | descriptive name only | `format-date.ts` |
| Tests | `*.test.ts(x)` | `asset-card.test.tsx` |

Naming rules [[ARCH-008](#arch-008)]:
- `kebab-case` for all file names; PascalCase for React component names; camelCase for variables, functions, and hooks.
- Do not add unnecessary suffixes (e.g. `-component`, `.types`); use suffixes only to clarify responsibility (`-page`, `-layout`, `-store`, `-service`).
- Keep names short, descriptive, and consistent; avoid generic names like `data.ts`, `helpers.ts`, `common.ts`.

**Backend** follows NestJS conventions (the frontend table is React-specific): `<domain>.module.ts`, `<domain>.controller.ts`, `<domain>.service.ts`, `database/entities/<name>.entity.ts`, `dto/create-<name>.dto.ts`, tests `*.test.ts` / `*.e2e.test.ts`.

Data names (tables, columns) are pointers only: snake_case per [DB-012](DATABASE.md#db-012); API routes are resource-based per [TDR-009](tdrs/TDR-009-api-style.md).

## Cross-cutting concerns
| Concern | Where it lives | Who may use it | Rule |
|---|---|---|---|
| Configuration / env | `apps/api/src/config/` (validated); Vite env in `apps/web/src/shared/` | services; frontend modules | [ARCH-018](#arch-018) |
| Error handling | API exception filter in `apps/api/src/common/filters/` → envelope ([TDR-018](tdrs/TDR-018-api-response-format.md)); mapping in `shared/api/` | all API responses; all web calls | [ARCH-018](#arch-018) |
| Auth & permissions | JWT + roles guards in `apps/api/src/common/` and `modules/auth` ([FEAT-002](features/FEAT-002-authentication-and-roles.md)); route guard in `app/router.tsx` | modules; routes | [ARCH-018](#arch-018) |
| Validation | DTO class-validator ([TDR-013](tdrs/TDR-013-backend-validation.md)); Mantine Form ([TDR-005](tdrs/TDR-005-forms-notifications-routing.md)) | controllers; forms | [ARCH-018](#arch-018) |
| i18n / RTL | `DirectionProvider(rtl)` in `app/providers.tsx`; `ar-EG` helpers in `shared/lib/` | web | [ARCH-018](#arch-018) |
| Shared types | `packages/shared-types/` | web + api | [ARCH-015](#arch-015) |
| Global UI/modal state | `apps/web/src/shared/stores/ui-store.ts` (Zustand) | pages/layouts via hooks | [ARCH-009](#arch-009) |
| API documentation | Swagger setup in `apps/api/src/main.ts` ([TDR-020](tdrs/TDR-020-api-documentation.md)) | API only | [ARCH-017](#arch-017) |
| Logging / observability | Deferred (see [TDRs README](tdrs/README.md#deferred-decisions)) | — | — |

## Where does X go?
| I am adding a… | Put it in… | It may import from… |
|---|---|---|
| New screen/route for a feature | `features/<domain>/pages/*-page.tsx` + register in `app/router.tsx` | same feature `components/`, `hooks/`; `shared/`; design-system |
| Business/data logic | `features/<domain>/hooks/use-*.ts` | same feature `api/`, `stores/`; `shared/` |
| API call / mutation | `features/<domain>/api/*-service.ts` | `shared/api/`; `shared-types` |
| Reusable presentational component (domain-specific) | `features/<domain>/components/` | design-system; `shared/`; props only |
| Generic reusable component | `apps/web/src/shared/components/` | design-system; `shared/` |
| Global modal open/close state | `apps/web/src/shared/stores/ui-store.ts` | `shared-types` |
| New Nest resource | `apps/api/src/modules/<domain>/` (module, controller, service, dto) | `common/`, `config/`, `database/`; permitted one-way module service |
| New table/entity | entity in `database/entities/` + migration in `database/migrations/` | `config/` |
| Cross-cutting guard/filter | `apps/api/src/common/<kind>/` | `config/` |
| Shared API/domain type | `packages/shared-types/` | nothing app-specific |
| Design value / theme | `packages/design-system/src/theme.ts` | `shared-types` |

## Enforcement
| Rule family | How it is checked |
|---|---|
| Import direction, no cross-feature imports, no cycles | ESLint with `eslint-plugin-boundaries` (elements mapped to `app`/`features`/`shared`/`design-system`/backend layers) and `import/no-cycle`, configured in `packages/config/`, run by `turbo run lint` [[ARCH-007](#arch-007)] |
| Path aliases and module resolution | Web: `@/*` → `src/*` (tsconfig + Vite resolve); API: relative imports only (no `@/*`); package names for `@geo/*`; `turbo run typecheck` (`tsc --noEmit`) [[ARCH-006](#arch-006), [ARCH-021](#arch-021)] |
| Logic/UI separation | Boundary elements: `components/` may import only design-system/shared, not `api/`/`stores/`; review checklist [[ARCH-005](#arch-005)] |
| File naming | Manual review + PR checklist (no filename-lint tool was chosen) [[ARCH-008](#arch-008)] |
| Tests and test UI | `turbo run test`; web `test:ui` (Vitest UI) and `test:e2e:ui` (Playwright UI) [[ARCH-016](#arch-016)] |
| API contract | Swagger document generated in `apps/api` ([TDR-020](tdrs/TDR-020-api-documentation.md)); production route gated [[ARCH-017](#arch-017)] |

## Decision log
| ID | Rule (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="arch-001"></a>ARCH-001 | Monorepo layout: `apps/web`, `apps/api`, `packages/{design-system,shared-types,config}` | Derived | Approved | Derived from [TDR-001](tdrs/TDR-001-monorepo-and-tooling.md); no options were offered | [TDR-001](tdrs/TDR-001-monorepo-and-tooling.md) | 2026-12-10 |
| <a id="arch-002"></a>ARCH-002 | Frontend is organized feature-first with a shared layer | Open | Approved | A ⭐✅ Feature-first + shared; B Layer-first; C Hybrid folders | [TDR-002](tdrs/TDR-002-frontend-framework-and-build.md) | 2026-12-10 |
| <a id="arch-003"></a>ARCH-003 | Frontend dependencies flow app → features → shared → design-system/shared-types; features never import each other | Open | Approved | Derived from the user's unidirectional-import requirement plus Q1 (feature-first); no separate options were offered | [ARCH-002](#arch-002) | 2026-12-10 |
| <a id="arch-004"></a>ARCH-004 | Each frontend feature has a fixed anatomy (components/pages/layouts/hooks/api/stores/types) and a public `index.ts` | Open | Approved | A ⭐✅ Standard feature anatomy; B loose per-feature folders | [ARCH-002](#arch-002) | 2026-12-10 |
| <a id="arch-005"></a>ARCH-005 | Business/data logic lives in custom hooks; UI files are presentational | Stated | Approved | Provided by the user; no options were offered | [ARCH-004](#arch-004) | 2026-12-10 |
| <a id="arch-006"></a>ARCH-006 | Path aliases: `@/*` → each app's `src/*`; shared packages imported by `@geo/*` name | Open | Superseded by [ARCH-021](#arch-021) | A ⭐✅ App-root `@/` + package names; B Per-app prefixes; C Relative only | [TDR-001](tdrs/TDR-001-monorepo-and-tooling.md) | 2026-12-10 |
| <a id="arch-007"></a>ARCH-007 | Import direction and acyclicity are enforced by `eslint-plugin-boundaries` + `import/no-cycle` | Stated | Approved | Provided by the user (`eslint-plugin-boundaries`); no options were offered | [ARCH-003](#arch-003) | 2026-12-10 |
| <a id="arch-008"></a>ARCH-008 | File naming: kebab-case with the user's kind-suffix table; backend uses NestJS conventions | Open | Approved | A ⭐✅ User-provided React naming table; B Kind suffix PascalCase; C Minimal suffixes; user typed the exact table | [ARCH-004](#arch-004) | 2026-12-10 |
| <a id="arch-009"></a>ARCH-009 | Server state in TanStack Query; client/UI state in Zustand; global modals in a shared `ui-store.ts` | Derived | Approved | Derived from [TDR-004](tdrs/TDR-004-state-management.md) and the user's global-modal requirement; no options were offered | [TDR-004](tdrs/TDR-004-state-management.md) | 2026-12-10 |
| <a id="arch-010"></a>ARCH-010 | Backend is NestJS feature modules with common/config/database as one-way shared layers; modules depend on each other only one-way via exported services | Derived | Approved | Derived from [TDR-008](tdrs/TDR-008-backend-framework.md); no options were offered | [TDR-008](tdrs/TDR-008-backend-framework.md) | 2026-12-10 |
| <a id="arch-011"></a>ARCH-011 | Backend module anatomy: module/controller/service/dto/repositories + optional public `index.ts` | Derived | Approved | Derived from [TDR-008](tdrs/TDR-008-backend-framework.md); no options were offered | [TDR-008](tdrs/TDR-008-backend-framework.md) | 2026-12-10 |
| <a id="arch-012"></a>ARCH-012 | Data layer: entities/migrations/seeds in `database/`, DTOs per module, repositories per module | Derived | Approved | Derived from [TDR-010](tdrs/TDR-010-orm.md), [TDR-012](tdrs/TDR-012-migrations.md) and [DATABASE.md](DATABASE.md); no options were offered | [TDR-010](tdrs/TDR-010-orm.md), [TDR-012](tdrs/TDR-012-migrations.md) | 2026-12-10 |
| <a id="arch-013"></a>ARCH-013 | Atomic writes run in service-layer transactions; tenant scoping is in the service layer from the token | Derived | Approved | Derived from [PRD-004](prds/PRD-004-atomic-organization-registration.md) and [PRD-002](prds/PRD-002-tenant-data-isolation.md); no options were offered | [PRD-002](prds/PRD-002-tenant-data-isolation.md), [PRD-004](prds/PRD-004-atomic-organization-registration.md) | 2026-12-10 |
| <a id="arch-014"></a>ARCH-014 | Design system: tokens/theme/styles/base components in `packages/design-system`; composed/feature components in web | Derived | Superseded by [ARCH-022](#arch-022) | Derived from [TDR-003](tdrs/TDR-003-ui-and-styling.md), [DS-036](design-system/README.md#ds-036), [DS-037](design-system/README.md#ds-037); no options were offered | [TDR-003](tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="arch-015"></a>ARCH-015 | Shared frontend/backend-neutral types live in `packages/shared-types`; config/lint presets in `packages/config` | Default | Approved | Assumed default (`@geo/*` scope), confirmed by the user in the summary | [TDR-001](tdrs/TDR-001-monorepo-and-tooling.md) | 2026-12-10 |
| <a id="arch-016"></a>ARCH-016 | Tests are colocated `*.test.ts(x)`; Playwright in `e2e/*.spec.ts`; API Supertest `*.e2e.test.ts`; web exposes `test:ui` (Vitest UI) and `test:e2e:ui` (Playwright UI) | Derived | Approved | Derived from [TDR-007](tdrs/TDR-007-frontend-testing.md), [TDR-014](tdrs/TDR-014-backend-testing.md) and the user's UI-script requirement; no options were offered | [TDR-007](tdrs/TDR-007-frontend-testing.md), [TDR-014](tdrs/TDR-014-backend-testing.md) | 2026-12-10 |
| <a id="arch-017"></a>ARCH-017 | Swagger/OpenAPI is set up in `apps/api/src/main.ts`, generating the contract from controllers/DTOs | Derived | Approved | Derived from [TDR-020](tdrs/TDR-020-api-documentation.md); no options were offered | [TDR-020](tdrs/TDR-020-api-documentation.md) | 2026-12-10 |
| <a id="arch-018"></a>ARCH-018 | Cross-cutting concerns (config, errors, auth, validation, i18n) live in `common/`, `config/`, `app/`, and `shared/` as tabled | Default | Approved | Assumed default, confirmed by the user in the summary | [TDR-013](tdrs/TDR-013-backend-validation.md), [TDR-015](tdrs/TDR-015-authentication.md), [TDR-018](tdrs/TDR-018-api-response-format.md) | 2026-12-10 |
| <a id="arch-019"></a>ARCH-019 | Barrel policy: only a feature's public `index.ts`; no deep cross-feature imports; no root-barrel re-exports | Default | Approved | Assumed default, confirmed by the user in the summary | [ARCH-003](#arch-003) | 2026-12-10 |
| <a id="arch-020"></a>ARCH-020 | Structure changes are new ARCH decisions that supersede the old one; code is promoted to `shared/` only when used by more than one feature | Default | Approved | Assumed default, confirmed by the user in the summary | [ARCH-002](#arch-002) | 2026-12-10 |
| <a id="arch-021"></a>ARCH-021 | Path aliases: web keeps `@/*` → `src/*` (Vite resolve); the API uses relative imports only (no `@/*`) | Open | Approved | A ⭐✅ Web-only `@/` + relative API; B Keep API `@/` + runtime resolver; C Not decided yet | [ARCH-006](#arch-006), [TDR-001](tdrs/TDR-001-monorepo-and-tooling.md) | 2026-12-10 |
| <a id="arch-022"></a>ARCH-022 | Design system: a thin Mantine theme + the preset all-in-one stylesheet in `packages/design-system`; Mantine components used directly; no token pipeline or wrappers | Derived | Approved | Derived from [TDR-021](tdrs/TDR-021-design-system-integration.md), [DS-040](design-system/README.md#ds-040), [DS-043](design-system/README.md#ds-043); no options were offered | [TDR-021](tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |

## Pending (Not approved / Blocked)
None. All architecture decisions for this step are Approved.

Deferred (recorded elsewhere, not part of this step): observability/logging, CI/CD, production hosting, API versioning, and the production map tile provider — see [TDRs README](tdrs/README.md#deferred-decisions). These do not affect the folder layout or dependency rules above.
