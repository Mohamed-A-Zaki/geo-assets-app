# TASK-031: Build the interactive map screen with shared search and filters

- **Status:** Blocked
- **Date:** 2026-12-11
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Kind:** Build
- **Depends on:** [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md), [TASK-028](TASK-028-build-asset-list-and-detail.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md)
- **Blocked by:** [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md), [TASK-028](TASK-028-build-asset-list-and-detail.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), and [TASK-019](TASK-019-add-user-menu-and-sign-out.md) must be Done.
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [PRD-022](../prds/PRD-022-search-and-filter.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-026](../tdrs/TDR-026-leaflet-osm.md), [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012), [DS-016](../design-system/README.md#ds-016), [DS-017](../design-system/README.md#ds-017), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-007](../ARCHITECTURE.md#arch-007), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-027](../ARCHITECTURE.md#arch-027), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** packages/design-system/src/components/search-input.tsx, packages/design-system/src/components/filter-bar.tsx, packages/design-system/src/index.ts, apps/web/src/features/map/api/map-api.ts, apps/web/src/features/map/api/use-map-assets.ts, apps/web/src/features/map/components/map-view.tsx, apps/web/src/features/map/components/asset-marker.tsx, apps/web/src/features/map/components/asset-popup.tsx, apps/web/src/features/map/components/map-asset-list.tsx, apps/web/src/features/map/pages/map-page.tsx, apps/web/src/features/map/routes.tsx, apps/web/src/features/map/index.ts, apps/web/src/features/map/__tests__/, apps/web/src/features/assets/api/assets-api.ts, apps/web/src/features/assets/api/use-assets.ts, apps/web/src/features/assets/pages/assets-page.tsx, apps/web/src/app/router.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/e2e/map.spec.ts
- **Thread:** None
- **Issue:** [#70](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/70)

## What
Deliver the interactive map screen where both roles see every asset as a status-distinct marker with a details popup, and search/filter controls (shared with the asset list) narrow both the markers and the list.

**Out of scope:** the 50 m proximity warning in the form ([TASK-032](TASK-032-add-proximity-warning-to-asset-form.md)); building the map location picker (reused from [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); the map/proximity backend reads ([TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md)); advanced GIS (buffers, overlays, line/polygon geometries, routing).

## Why
[PRD-020](../prds/PRD-020-map-display-and-status-distinction.md) requires every asset on a map with status-distinct markers (label or icon, not color alone) and a details popup; [PRD-022](../prds/PRD-022-search-and-filter.md) requires search and filters that drive both the list and the map. [TDR-026](../tdrs/TDR-026-leaflet-osm.md) selects Leaflet/React Leaflet with OSM tiles, and [ARCH-027](../ARCHITECTURE.md#arch-027) places map display in `features/map`. [DS-017](../design-system/README.md#ds-017), [DS-018](../design-system/README.md#ds-018), and [DS-022](../design-system/README.md#ds-022) define the status colors, marker/popup/filter/search/empty-state components, and touch sizes. Without this screen users can neither see assets spatially nor narrow them.

## How
1. Extend `apps/web/src/features/assets/api/assets-api.ts` and `use-assets.ts` so `listAssets` and `useAssetsQuery` accept `{ q, status, categoryId }` in addition to `page`/`limit`, send them as query parameters, and include them in the `['assets', ...]` query key ([ARCH-030](../ARCHITECTURE.md#arch-030), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md)).
2. Add reusable `search-input.tsx` (a debounced, labelled `TextInput` with `IconSearch` and a clear `ActionIcon`, following the Search input spec) and `filter-bar.tsx` (a `Group` slot layout that goes inline on desktop and stacked on mobile) to `packages/design-system/src/components/`, and export both from `index.ts` ([ARCH-024](../ARCHITECTURE.md#arch-024), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022)). Keep them label- and callback-driven so both features can use them.
3. Create `apps/web/src/features/map/api/map-api.ts` and `use-map-assets.ts`: `listMapPoints({ q, status, categoryId })` calls `GET /assets/map` and returns `AssetMapPoint[]`; `useMapAssetsQuery(filters)` uses the key `['assets', 'map', filters]`.
4. Create `map-view.tsx` using React Leaflet `MapContainer` and an OSM `TileLayer` from the `VITE_MAP_TILE_URL`/`VITE_MAP_TILE_ATTRIBUTION` config added in [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md); render one `asset-marker.tsx` per point. Give the map a translated accessible name and keep it `dir="ltr"`; do not mirror the tiles ([TDR-026](../tdrs/TDR-026-leaflet-osm.md), [DS-018](../design-system/README.md#ds-018)).
5. Create `asset-marker.tsx`: a distinct Tabler icon and status color per status from `color.status.*`/`status.*` (good, needs_maintenance, out_of_service), a larger selected marker (`map.marker.selectedSize`), and an accessible label carrying the status text. Marker distinction must be icon + label, not color alone ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [DS-017](../design-system/README.md#ds-017)).
6. Create `asset-popup.tsx` shown on marker select: asset number (LTR), name, category name from [TASK-028](TASK-028-build-asset-list-and-detail.md)'s `useCategoryOptions`, and the status badge with its text label. Use headings and readable text ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [DS-018](../design-system/README.md#ds-018)).
7. Create `map-asset-list.tsx`, a synchronized keyboard-accessible list of the same filtered assets beside/below the map, linking each item to `/assets`; the map is never the only way to reach asset data. Show a `no map results` empty state with a Clear action, loading skeletons (`aria-busy`), and an error state with Retry ([DS-016](../design-system/README.md#ds-016), [ARCH-034](../ARCHITECTURE.md#arch-034)).
8. Create `map-page.tsx` at `/map`: the filter bar (search + status `Select` + category `Select` + Clear) above the map and synchronized list. Search is debounced; all three controls combine and drive both surfaces; clearing restores all assets ([PRD-022](../prds/PRD-022-search-and-filter.md), [DS-018](../design-system/README.md#ds-018)).
9. Add the same shared search and filter controls to `assets-page.tsx` from [TASK-028](TASK-028-build-asset-list-and-detail.md), wired to the extended `useAssetsQuery`; results and pagination reflect the filters, and the existing empty state gains a `no search results` variant with Clear ([PRD-022](../prds/PRD-022-search-and-filter.md)).
10. Add the map `routes.tsx` and `index.ts`, mount `/map` under the protected `RequireAuth` branch in `app/router.tsx`, and add a Map `NavLink` for both roles in `app/app-shell.tsx` ([ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-015](../ARCHITECTURE.md#arch-015)).
11. Add i18n keys to `ar.json` and `en.json` for the map title, filter labels and clear, status labels, popup labels, synchronized list, loading/error/empty states, and result count, keeping Arabic/English parity and RTL ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [ARCH-026](../ARCHITECTURE.md#arch-026)).
12. Tests:
    - API client tests: `/assets/map` path, query string, envelope, and error propagation; list filters in the query string and query key.
    - Component tests: markers for all three statuses distinguished by icon and label; popup fields; filters narrow markers and the list; combined filters; clearing restores; empty state; loading/error; Viewer sees no edit/delete actions; mobile layout without horizontal scrolling; Arabic/English labels; RTL page with an unmirrored map; keyboard focus.
    - `apps/web/e2e/map.spec.ts`: a signed-in user opens `/map`, sees markers, applies a status/category/search filter, and the markers and synchronized list change.
    - Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web`.

## Acceptance criteria
- **Given** assets with each of the three statuses, **When** the map opens, **Then** every asset appears as a marker and the statuses are distinguishable by icon and label, not color alone ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [DS-017](../design-system/README.md#ds-017)).
- **Given** a marker, **When** the user selects it, **Then** the asset's number, name, category, and status are shown ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md)).
- **Given** the full asset list, **When** a user types part of a name or number or selects a status and category, **Then** only matching assets remain in both the map and the synchronized list; combined filters apply together ([PRD-022](../prds/PRD-022-search-and-filter.md)).
- **Given** active search and filters, **When** they are cleared, **Then** all assets are shown again; **Given** no match, **Then** an empty state with a Clear action is shown ([PRD-022](../prds/PRD-022-search-and-filter.md)).
- **Given** the `/assets` list, **When** the same filters are applied, **Then** its rows and pagination reflect the filtered results ([PRD-022](../prds/PRD-022-search-and-filter.md)).
- **Given** a Viewer, **When** they use the map and list, **Then** they can view assets but see no edit or delete actions ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** Arabic or English and a mobile viewport, **Then** labels are localized, the page is RTL/LTR-correct, the map itself is not mirrored, and there is no horizontal page scrolling ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [DS-018](../design-system/README.md#ds-018)).
- **Given** the web workspace, **When** `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web` run, **Then** all pass.

## Blockers
- [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md) must be Done for `GET /assets/map` and the shared list filters.
- [TASK-028](TASK-028-build-asset-list-and-detail.md) must be Done for the asset data layer, status badge, category options, and `/assets` page.
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) must be Done for the authenticated client and route guard.
- [TASK-019](TASK-019-add-user-menu-and-sign-out.md) must be Done before editing the app shell and navigation.

## Open questions
- None.

## Planning decisions
**Q1:** How should [FEAT-004](../features/FEAT-004-interactive-map.md) be split into tasks?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Five tasks: 3 backend + map screen + proximity UI | ✅ | |
| B | Three tasks: backend + map screen + proximity UI | | ✅ |
| C | Two tasks: backend + one combined frontend task | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen. This task owns the map screen and the shared search/filter UI.

**Q3:** [PRD-022](../prds/PRD-022-search-and-filter.md) says search and filters drive both the asset list and the map. Where should these controls appear?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Both the map screen and the `/assets` list page | ✅ | ✅ |
| B | Only the map screen's synchronized list | | |
| C | Only the `/assets` list page | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. Reusable `SearchInput`/`FilterBar` components go in the design-system package (used by two features), and this task extends the `/assets` page after [TASK-028](TASK-028-build-asset-list-and-detail.md) is Done ([ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-039](../ARCHITECTURE.md#arch-039)).

## Spec changes
None.
