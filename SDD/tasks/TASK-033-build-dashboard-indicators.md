# TASK-033: Build the dashboard indicators end to end

- **Status:** Blocked
- **Date:** 2026-12-11
- **Feature:** [FEAT-005](../features/FEAT-005-dashboard.md)
- **Kind:** Build
- **Depends on:** [TASK-023](TASK-023-add-category-entity-and-repository.md), [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-018](TASK-018-build-sign-in-page.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-021](TASK-021-persist-account-language-preference.md), [TASK-031](TASK-031-build-interactive-map-screen.md), [TASK-032](TASK-032-add-proximity-warning-to-asset-form.md)
- **Blocked by:** [TASK-023](TASK-023-add-category-entity-and-repository.md), [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-018](TASK-018-build-sign-in-page.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-021](TASK-021-persist-account-language-preference.md), [TASK-031](TASK-031-build-interactive-map-screen.md), and [TASK-032](TASK-032-add-proximity-warning-to-asset-form.md) must be Done.
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-015](../prds/PRD-015-asset-statuses.md), [PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [PRD-024](../prds/PRD-024-dashboard-indicators.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-012](../tdrs/TDR-012-openapi-swagger.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-001](../DATABASE.md#db-001), [DB-005](../DATABASE.md#db-005), [DB-008](../DATABASE.md#db-008), [DB-013](../DATABASE.md#db-013), [DB-014](../DATABASE.md#db-014), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-013](../ARCHITECTURE.md#arch-013), [ARCH-014](../ARCHITECTURE.md#arch-014), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-016](../ARCHITECTURE.md#arch-016), [ARCH-021](../ARCHITECTURE.md#arch-021), [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037), [ARCH-039](../ARCHITECTURE.md#arch-039)
- **Touches:** packages/shared-types/src/dashboard.ts, packages/shared-types/src/index.ts, apps/api/src/modules/assets/assets.repository.ts, apps/api/src/modules/assets/assets.service.ts, apps/api/src/modules/assets/index.ts, apps/api/src/modules/categories/categories.repository.ts, apps/api/src/modules/categories/index.ts, apps/api/src/modules/dashboard/dashboard.module.ts, apps/api/src/modules/dashboard/dashboard.controller.ts, apps/api/src/modules/dashboard/dashboard.service.ts, apps/api/src/modules/dashboard/index.ts, apps/api/src/app.module.ts, apps/api/test/dashboard.e2e-spec.ts, apps/web/src/features/dashboard/api/dashboard-api.ts, apps/web/src/features/dashboard/api/use-dashboard.ts, apps/web/src/features/dashboard/components/stat-card.tsx, apps/web/src/features/dashboard/components/dashboard-breakdown.tsx, apps/web/src/features/dashboard/pages/dashboard-page.tsx, apps/web/src/features/dashboard/routes.tsx, apps/web/src/features/dashboard/index.ts, apps/web/src/features/dashboard/__tests__/, apps/web/src/app/router.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/e2e/dashboard.spec.ts
- **Thread:** None
- **Issue:** [#72](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/72)

## What
Deliver the read-only dashboard for both roles: the total number of assets, the number of assets per status, and the number of assets per category (zero-count categories included), backed by one aggregate endpoint and rendered with stat cards and breakdowns.

**Out of scope:** trends over time, historical charts, export, and advanced analytics ([FEAT-005](../features/FEAT-005-dashboard.md) out of scope); asset CRUD, search, and the map ([FEAT-003](../features/FEAT-003-asset-management.md), [FEAT-004](../features/FEAT-004-interactive-map.md)); category CRUD ([FEAT-002](../features/FEAT-002-asset-categories.md)); chart or graph libraries (the counts satisfy [DS-018](../design-system/README.md#ds-018)); caching beyond TanStack Query defaults ([TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md)).

## Why
[PRD-024](../prds/PRD-024-dashboard-indicators.md) requires the total, per-status, and per-category counts for both roles, with deleted assets excluded and empty categories shown as zero. [DB-013](../DATABASE.md#db-013) fixes the aggregates as read-time `COUNT`/`GROUP BY` with a `LEFT JOIN` so zero categories appear, and [DB-014](../DATABASE.md#db-014) means hard-deleted assets drop out naturally. [DS-018](../design-system/README.md#ds-018) defines the Stat card and Dashboard breakdown, and [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-006](../ARCHITECTURE.md#arch-006), and [ARCH-007](../ARCHITECTURE.md#arch-007) place the endpoint in `modules/dashboard` and the screen in `features/dashboard`. Without this task the registry has no summary view.

## How
1. Shared types in `packages/shared-types/src/dashboard.ts`, re-exported from `index.ts`:
   - `DashboardStatusCount { status: AssetStatus; count: number }`.
   - `DashboardCategoryCount { categoryId: string; name: string; count: number }`.
   - `DashboardSummary { total: number; byStatus: DashboardStatusCount[]; byCategory: DashboardCategoryCount[] }`.
   - Reuse `AssetStatus` from `asset.ts`; keep counts as numbers so the client can compute percentages.
2. Extend the assets query provider from [TASK-027](TASK-027-build-asset-api-and-image-storage.md), exported through `apps/api/src/modules/assets/index.ts` (add the export if it is missing):
   - `countAll()` returns `COUNT(*)` on `assets`.
   - `countByStatus()` runs `SELECT status, COUNT(*) ... GROUP BY status` and fills the three enum values with `0` when absent, so all three statuses always appear.
   - These are the only asset reads the dashboard needs; do not add dashboard logic to the asset controller.
3. Extend the categories query provider from [TASK-023](TASK-023-add-category-entity-and-repository.md), exported through `apps/api/src/modules/categories/index.ts`:
   - `listWithAssetCounts()` runs the [DB-013](../DATABASE.md#db-013) query `SELECT c.id, c.name, COUNT(a.id)::int AS count FROM categories c LEFT JOIN assets a ON a.category_id = c.id GROUP BY c.id, c.name ORDER BY c.name ASC`.
   - The `LEFT JOIN` keeps categories with no assets at `0`; the raw join on table names does not import another module's entity ([ARCH-013](../ARCHITECTURE.md#arch-013)).
4. Create the dashboard module in `apps/api/src/modules/dashboard/`:
   - `dashboard.service.ts` imports the two providers through their public `index.ts` entries ([ARCH-012](../ARCHITECTURE.md#arch-012)) and returns `DashboardSummary`; the status and category counts must sum to `total`.
   - `dashboard.controller.ts` exposes `GET /api/v1/dashboard`, readable by both authenticated roles, returning `{ data: DashboardSummary }` under the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) envelope; add Swagger tags and responses ([TDR-012](../tdrs/TDR-012-openapi-swagger.md)).
   - `dashboard.module.ts` wires the controller and service and imports the modules whose providers it uses; register it in `app.module.ts`; export only what other modules need from `index.ts`.
5. API tests (`apps/api/test/dashboard.e2e-spec.ts`) against the [TASK-009](TASK-009-add-api-test-database.md) database. Cover: empty registry returns `total: 0`, all three statuses at `0`, and every category at `0`; assets spread across categories and statuses return exact counts and both sums equal `total`; a category with no assets appears at `0`; a deleted asset is no longer counted; category order is name ascending; Viewer 200; System Admin 200; no session 401. Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, and `npm run test:e2e -w @geo/api`.
6. Web data layer in `apps/web/src/features/dashboard/api/`:
   - `dashboard-api.ts` calls `GET /dashboard` with the envelope-aware authenticated client from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), unwraps `data`, returns `DashboardSummary`, and surfaces `ApiClientError`.
   - `use-dashboard.ts` exposes `useDashboardQuery()` with the key `['dashboard']`; keep the default refetch-on-mount so opening the page reflects the latest data; add no mutations.
7. Web UI in `apps/web/src/features/dashboard/` (feature-specific components, because only this feature uses them: [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-039](../ARCHITECTURE.md#arch-039)):
   - `components/stat-card.tsx`: the [DS-018](../design-system/README.md#ds-018) Stat card using Mantine `Paper`, `Text`, and `ThemeIcon` with `statCard.*` tokens; one number per card; label and value are text; Latin numerals; a loading skeleton state; no color-only meaning.
   - `components/dashboard-breakdown.tsx`: the [DS-018](../design-system/README.md#ds-018) Dashboard breakdown using `SimpleGrid`, `Paper`, `Progress`, and `Table`; a status breakdown with all three rows and a category breakdown with every category (including zero); each row shows a label, a count, and a progress bar with `aria-valuenow` and a text value; bars grow from the inline-start; no chart library.
   - `pages/dashboard-page.tsx` at `/dashboard`: a stat grid with the total and one card per status, then the status and category breakdowns; loading skeletons with `aria-busy`, an error state with Retry, and a zero-state that still shows the zero counts; both roles are read-only with no create, edit, or delete controls; the grid stays responsive without horizontal page scrolling.
   - `routes.tsx` exports `/dashboard`, `index.ts` exports it, and mount it under the protected `RequireAuth` branch in `app/router.tsx` for both roles.
   - Add a Dashboard `NavLink` in `app/app-shell.tsx` using the existing `nav.dashboard` key, visible to both roles.
   - Add i18n keys to `ar.json` and `en.json` for the title, total label, status and category headings, count labels, empty, loading, error, and retry, reusing the existing `status.*` keys; keep Arabic and English in parity ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [ARCH-026](../ARCHITECTURE.md#arch-026)).
8. Web tests:
   - API client tests: path, envelope, and error propagation.
   - Component tests: total and status/category counts render; a zero-count category is shown; both sums equal the total; loading, empty, and error/retry states; Viewer and System Admin see the same read-only page with no write controls; Arabic and English labels and RTL; keyboard focus.
   - `apps/web/e2e/dashboard.spec.ts`: a signed-in user opens `/dashboard` and sees the indicators.
   - Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web`.

## Acceptance criteria
- **Given** a set of assets, **When** the dashboard opens, **Then** the total equals the number of assets and the sum of status counts and category counts equals the total ([PRD-024](../prds/PRD-024-dashboard-indicators.md)).
- **Given** a category with no assets, **Then** it is shown with a count of zero; **Given** no assets, **Then** all counts are zero and a zero-state is shown ([PRD-024](../prds/PRD-024-dashboard-indicators.md), [DB-013](../DATABASE.md#db-013)).
- **Given** a deleted asset, **When** the dashboard is refreshed, **Then** it is no longer counted ([PRD-024](../prds/PRD-024-dashboard-indicators.md), [PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [DB-014](../DATABASE.md#db-014)).
- **Given** `GET /api/v1/dashboard`, **Then** it returns the `DashboardSummary` envelope, all three statuses, every category in name-ascending order, and counts that sum to the total ([TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [DB-013](../DATABASE.md#db-013)).
- **Given** a Viewer, **Then** the dashboard is visible read-only with no write controls and the API returns 200; **Given** no session, **Then** the API returns 401 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** Arabic or English, **Then** labels are localized, Arabic renders RTL, numbers use Latin numerals, and the layout has no horizontal page scrolling ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [DS-018](../design-system/README.md#ds-018)).
- **Given** a failed request, **Then** an error state with Retry appears ([ARCH-034](../ARCHITECTURE.md#arch-034)).
- **Given** the API and web workspaces, **When** typecheck, lint, unit, and e2e run, **Then** all pass.

## Blockers
- [TASK-027](TASK-027-build-asset-api-and-image-storage.md) must be Done for the assets query provider, the shared `AssetStatus`, and the test database.
- [TASK-023](TASK-023-add-category-entity-and-repository.md) must be Done for the categories repository this task extends.
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) must be Done for the authenticated client and the route guard.
- [TASK-018](TASK-018-build-sign-in-page.md) must be Done for the protected route branch.
- [TASK-019](TASK-019-add-user-menu-and-sign-out.md) must be Done before editing the app shell and navigation.
- [TASK-021](TASK-021-persist-account-language-preference.md) must be Done before editing the app shell.
- [TASK-031](TASK-031-build-interactive-map-screen.md) and [TASK-032](TASK-032-add-proximity-warning-to-asset-form.md) must be Done before editing the router, app shell, and locale files, so the dashboard edits do not overlap the map and warning edits.

## Open questions
- None.

## Planning decisions
**Q1:** How should [FEAT-005](../features/FEAT-005-dashboard.md) be split into tasks?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Two tasks: dashboard API, then dashboard page | ✅ | |
| B | One combined task: endpoint and page together | | ✅ |
| C | Three tasks: shared types, endpoint, and page | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen. This task delivers the dashboard end to end (API and page) as one vertical slice.

**Q2:** Where should the dashboard aggregate queries live?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Extend the assets/categories providers; the dashboard module delegates | ✅ | ✅ |
| B | Dashboard-owned raw queries | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. The assets provider returns the total and status counts, the categories provider returns the category counts with the `LEFT JOIN`, and `dashboard.service.ts` composes them through the public module entries ([ARCH-012](../ARCHITECTURE.md#arch-012), [ARCH-013](../ARCHITECTURE.md#arch-013)).

**Q3:** What should the dashboard API return?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Single summary, counts only | ✅ | ✅ |
| B | Single summary with server-computed percentages | | |
| C | Three separate endpoints | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. `GET /api/v1/dashboard` returns `{ total, byStatus, byCategory }`; the client computes percentages and bar widths.

**Q4:** Where should the dashboard live in the app?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Separate `/dashboard` route with a nav entry for both roles | ✅ | ✅ |
| B | Dashboard as the Home page | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. The existing Home page stays; `/dashboard` is added under the protected branch with a Dashboard nav entry.

**Q5:** In what order should the category breakdown be shown?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Name ascending | ✅ | ✅ |
| B | Count descending | | |
| C | Newest first | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The category query orders by `name ASC`; zero-count categories are included.

## Spec changes
None.
