# TASK-030: Extend the asset API with search, map points, and proximity reads

- **Status:** Blocked
- **Date:** 2026-12-11
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Kind:** Build
- **Depends on:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md)
- **Blocked by:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md) must be Done.
- **Sources:** [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [PRD-022](../prds/PRD-022-search-and-filter.md), [PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-013](../tdrs/TDR-013-postgresql-postgis.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-008](../DATABASE.md#db-008), [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012), [ARCH-006](../ARCHITECTURE.md#arch-006), [ARCH-018](../ARCHITECTURE.md#arch-018), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-036](../ARCHITECTURE.md#arch-036)
- **Touches:** packages/shared-types/src/asset.ts, packages/shared-types/src/index.ts, apps/api/src/modules/assets/dto/, apps/api/src/modules/assets/assets.controller.ts, apps/api/src/modules/assets/assets.service.ts, apps/api/src/modules/assets/assets.repository.ts, apps/api/src/modules/assets/__tests__/, apps/api/test/
- **Thread:** None
- **Issue:** [#69](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/69)

## What
Extend the assets module so the web can search and filter the asset list, load every asset for the map, and find assets within 50 meters of a point.

**Out of scope:** the web map screen and its filters ([TASK-031](TASK-031-build-interactive-map-screen.md)); the proximity warning UI in the asset form ([TASK-032](TASK-032-add-proximity-warning-to-asset-form.md)); asset create/update/delete and image storage ([TASK-027](TASK-027-build-asset-api-and-image-storage.md)); dashboard aggregates ([FEAT-005](../features/FEAT-005-dashboard.md)).

## Why
[PRD-022](../prds/PRD-022-search-and-filter.md) requires search by name or number plus status and category filters, [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md) requires the map to show every asset, and [PRD-023](../prds/PRD-023-proximity-duplicate-warning.md) requires detecting assets within 50 meters. [DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012), and [DB-008](../DATABASE.md#db-008) define the trigram, pagination, and PostGIS indexes these reads must use, and [ARCH-006](../ARCHITECTURE.md#arch-006) places all map reads in the assets module. Without these reads the map and the proximity guard have no data source.

## How
1. Extend `packages/shared-types/src/asset.ts` and re-export from `index.ts`:
   - Add `q?: string`, `status?: AssetStatus`, and `categoryId?: string` to `AssetListQuery`.
   - Add `AssetMapPoint { id, assetNumber, name, categoryId, status, location: AssetLocation }`.
   - Add `NearbyAsset { id, assetNumber, name, location: AssetLocation }`.
2. Extend `AssetListQueryDto` (reuse it for the list and map) with `@IsOptional` `q` (trimmed string, max 200), `status` (`@IsEnum(AssetStatus)`), and `categoryId` (`@IsUUID`); keep the existing `page` and `limit` validation ([TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
3. Extend `AssetsRepository.list` to apply the filters with AND when present:
   - `q`: case-insensitive substring on `name` OR `asset_number` using `ILIKE` so the trigram indexes serve it ([DB-011](../DATABASE.md#db-011)).
   - `status`: equality on `status`; `categoryId`: equality on `category_id` ([DB-011](../DATABASE.md#db-011), [DB-012](../DATABASE.md#db-012)).
   - Keep `registered_at DESC, id DESC` ordering and `skip`/`take` pagination.
4. Add `AssetsRepository.listMapPoints(filters)` returning all matching rows without pagination, selecting `id`, `asset_number`, `name`, `category_id`, `status`, and `location`, ordered by `id` for a stable result.
5. Add `AssetsRepository.findNearby({ latitude, longitude, excludeId? })` that runs the [DB-008](../DATABASE.md#db-008) query `ST_DWithin(location, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, 50)`, excludes `excludeId` when present, and selects `id`, `asset_number`, `name`, and `location`. Exactly 50 meters must count as nearby ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [TDR-013](../tdrs/TDR-013-postgresql-postgis.md)).
6. Add `AssetsService.listPoints(filters)` and `AssetsService.findNearby(point, excludeId?)` that validate coordinates (`latitude -90..90`, `longitude -180..180`) and map rows to `AssetMapPoint[]` / `NearbyAsset[]` with a `{ latitude, longitude }` location ([ARCH-021](../ARCHITECTURE.md#arch-021)).
7. Add the routes to `assets.controller.ts` under the [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) envelope, **declared before `GET /assets/:id`** so they are not captured as an id:
   - `GET /api/v1/assets/map` accepts the shared list filters and returns `{ data: AssetMapPoint[] }`.
   - `GET /api/v1/assets/proximity` accepts required `latitude` and `longitude` plus optional `excludeId`, and returns `{ data: NearbyAsset[] }`.
   - Both are readable by every authenticated role; no session returns 401 ([PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
   - Document both routes for Swagger ([TDR-012](../tdrs/TDR-012-openapi-swagger.md)).
8. Tests:
   - Unit tests for the filter builders, coordinate validation, and row mapping.
   - Integration tests against the [TASK-009](TASK-009-add-api-test-database.md) database: substring search on name and number (case-insensitive), status and category filters, combined filters, clearing filters, map returns every matching asset, proximity at 40 m and exactly 50 m matches while 60 m does not, `excludeId` excludes the edited asset, invalid coordinates/status/categoryId return `400 VALIDATION_ERROR`, and both roles can read while no session returns 401.
   - Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** `GET /api/v1/assets` with `q`, `status`, and `categoryId`, **Then** only assets matching all provided filters are returned, and clearing them returns every asset ([PRD-022](../prds/PRD-022-search-and-filter.md)).
- **Given** a partial asset name or number in `q`, **Then** matching assets are returned case-insensitively ([PRD-022](../prds/PRD-022-search-and-filter.md), [DB-011](../DATABASE.md#db-011)).
- **Given** `GET /api/v1/assets/map` with filters, **Then** every matching asset is returned with `id`, `assetNumber`, `name`, `categoryId`, `status`, and `location`, without pagination ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md)).
- **Given** `GET /api/v1/assets/proximity` at a point 40 m and exactly 50 m from an asset, **Then** that asset is returned; at 60 m it is not; with `excludeId` the edited asset is omitted ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [DB-008](../DATABASE.md#db-008)).
- **Given** invalid coordinates, an invalid status, or a malformed category id, **Then** the API returns `400 VALIDATION_ERROR` with field details ([TDR-011](../tdrs/TDR-011-class-validator.md)).
- **Given** a Viewer or System Admin, **Then** both can call the read routes; without a session every route returns 401 ([PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** the API workspace, **When** `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, and `npm run test:e2e -w @geo/api` run, **Then** all pass.

## Blockers
- [TASK-027](TASK-027-build-asset-api-and-image-storage.md) must be Done for the assets module, entities, repository, controller, shared types, and test database.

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

**Outcome:** Approved: option B chosen. This task is the single backend task; the map screen and proximity UI are [TASK-031](TASK-031-build-interactive-map-screen.md) and [TASK-032](TASK-032-add-proximity-warning-to-asset-form.md).

**Q2:** The map must show every asset (up to 10,000) but list pagination maxes at 100. How should the map load all markers?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Dedicated lightweight map endpoint | ✅ | ✅ |
| B | Client loops the paginated list | | |
| C | Load only the current viewport | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. `GET /api/v1/assets/map` returns all matching assets without pagination ([PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [ARCH-006](../ARCHITECTURE.md#arch-006)).

**Q4:** What should the dedicated map endpoint return for each asset?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Return popup fields | ✅ | ✅ |
| B | Return points only, fetch details on click | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. The map endpoint returns `id`, `assetNumber`, `name`, `categoryId`, `status`, and `location`.

**Q5:** What query parameters and matching rule should the asset list and map endpoints share for [PRD-022](../prds/PRD-022-search-and-filter.md)?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | `q` + `status` + `categoryId`, substring name/number | ✅ | ✅ |
| B | `name` + `assetNumber` + `status` + `categoryId` | | |
| C | Full-text search across fields | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. `q` is a case-insensitive substring on name OR asset number; filters combine with AND and apply to both `/assets` and `/assets/map`.

**Q6:** When and how should the proximity confirmation happen in the asset form?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Warning modal on location set, confirm then Save | ✅ | ✅ |
| B | Check and confirm on Save | | |
| C | Inline warning on set, confirm at Save | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The proximity endpoint is called as soon as the location is set; the warning UI is built in [TASK-032](TASK-032-add-proximity-warning-to-asset-form.md).

## Spec changes
None.
