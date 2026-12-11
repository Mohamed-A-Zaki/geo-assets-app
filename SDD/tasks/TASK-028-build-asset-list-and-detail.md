# TASK-028: Build the asset list and read-only detail view

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Kind:** Build
- **Depends on:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-018](TASK-018-build-sign-in-page.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-021](TASK-021-persist-account-language-preference.md), [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), [TASK-026](TASK-026-build-category-management-page.md)
- **Blocked by:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-018](TASK-018-build-sign-in-page.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md), [TASK-021](TASK-021-persist-account-language-preference.md), [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md), and [TASK-026](TASK-026-build-category-management-page.md) must be Done.
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md)–[PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-018](../prds/PRD-018-automatic-registration-date.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [DB-010](../DATABASE.md#db-010), [DB-012](../DATABASE.md#db-012), [DB-017](../DATABASE.md#db-017), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/assets/api/assets-api.ts, apps/web/src/features/assets/api/use-assets.ts, apps/web/src/features/assets/api/use-category-options.ts, apps/web/src/features/assets/components/asset-status-badge.tsx, apps/web/src/features/assets/components/asset-detail-modal.tsx, apps/web/src/features/assets/pages/assets-page.tsx, apps/web/src/features/assets/routes.tsx, apps/web/src/features/assets/index.ts, apps/web/src/app/router.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/src/features/assets/__tests__/
- **Thread:** None
- **Issue:** [#67](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/67)

## What
Deliver the read-only asset experience: a paginated list and a detail modal for both roles, backed by the asset API and category lookup.

**Out of scope:** create, edit, and delete controls ([TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); the image field and map picker ([TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); asset API mutations ([TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); map display, search/filter, proximity warning, and dashboard ([FEAT-004](../features/FEAT-004-interactive-map.md), [FEAT-005](../features/FEAT-005-dashboard.md)).

## Why
[PRD-002](../prds/PRD-002-single-agency-data-visibility.md) requires every signed-in user to see every asset, [PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-018](../prds/PRD-018-automatic-registration-date.md) define the fields and their display, and [TDR-016](../tdrs/TDR-016-server-side-pagination.md) requires server-side pagination. [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [ARCH-015](../ARCHITECTURE.md#arch-015), and [ARCH-037](../ARCHITECTURE.md#arch-037) place the server state and screen in the assets feature; [DS-018](../design-system/README.md#ds-018) supplies the table, pagination, modal, empty, and loading patterns. Without this screen users have no way to browse the asset registry.

## How
1. Create `assets-api.ts` using the envelope-aware HTTP client from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md):
   - `listAssets({ page, limit })` calls `GET /assets?page=<page>&limit=<limit>` and returns `Paginated<Asset>` with `meta`.
   - `getAsset(id)` calls `GET /assets/<id>` and returns `Asset`.
   - Surface `ApiClientError` unchanged; do not swallow `ASSET_NOT_FOUND`.
2. Create `use-assets.ts`:
   - `useAssetsQuery(page, limit)` uses `['assets', { page, limit }]` and defaults to page 1, limit 20.
   - `useAssetQuery(id, options?)` uses `['asset', id]`, is disabled when `id` is empty, and returns the detail.
   - Do not add mutations here; [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) extends this file.
3. Create `use-category-options.ts` for the category-name lookup:
   - Call `listCategories` from [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md) with `limit=100` and loop the remaining pages until `meta.totalPages` is exhausted, so all categories are available.
   - Use the key `['categories', 'options']` and return a `Map<string, string>` of id to name and a loading flag. A missing id falls back to an em dash.
   - Rely on [TASK-026](TASK-026-build-category-management-page.md)'s `['categories']` invalidation to refresh this prefix key.
4. Create `asset-status-badge.tsx`: map `AssetStatus` to the existing `status.good`, `status.needs_maintenance`, and `status.out_of_service` keys, with the semantic status color and a decorative Tabler icon. Always render the text label; never rely on color alone ([DS-018](../design-system/README.md#ds-018)).
5. Create `assets-page.tsx` at `/assets`:
   - Fetch page state with `useAssetsQuery`; show the total, a Mantine `Table` in a `ScrollArea`, and `Pagination`.
   - Columns: asset number, name, category name, status badge, registered date, and a View action. The asset number cell uses `dir="ltr"` and aligns to the inline-end; the registered date is formatted in `Asia/Riyadh` ([DB-010](../DATABASE.md#db-010)).
   - On small screens render a card list instead of horizontal scrolling; keep the same data and the View action ([PRD-004](../prds/PRD-004-responsive-web-capacity.md), [DS-018](../design-system/README.md#ds-018)).
   - Show a loading skeleton, an empty state with a heading and explanation, and an error state with Retry. Do not show create, edit, or delete actions in this task.
6. Create `asset-detail-modal.tsx`: a read-only Mantine `Modal` opened by the View action. Show the asset number (LTR), name, category, status badge, location as latitude/longitude (LTR), registered date, notes or a “No notes” message, and the image from `imageUrl` or an image placeholder when null. The modal is available to both roles and has no write actions. Use a translated title and image alt text; trap focus and close on Escape ([DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024)).
7. Add `routes.tsx` exporting `/assets`, export it from `index.ts`, and mount it in `app/router.tsx` under the protected `RequireAuth` branch from [TASK-018](TASK-018-build-sign-in-page.md). Allow both roles.
8. Add an Assets `NavLink` in `app/app-shell.tsx` using the existing `nav.assets` key from [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), visible to both roles, following the nav pattern from [TASK-026](TASK-026-build-category-management-page.md).
9. Add i18n keys to `ar.json` and `en.json` for the page title, total count, column headers, View, previous/next, empty state, load error, detail labels, image alt, no image, no notes, coordinates, registered date, and close. Keep Arabic RTL labels and English labels in parity.
10. Tests:
    - API client tests: paths, query string, envelope, `Paginated` meta, and error propagation.
    - Component tests: list and pagination, category mapping across more than one category page, status labels, detail modal for an asset with and without an image/notes, empty state, error/retry, Viewer and System Admin both see the same list and no write controls, mobile card layout, Arabic/English labels, RTL direction, and keyboard focus.
    - Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web`.

## Acceptance criteria
- **Given** a signed-in Viewer or System Admin opens `/assets`, **Then** every asset is visible with the same data for both roles and the System Admin has no write controls in this task ([PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** more assets than the page size, **Then** the table shows one page, the total count, and working previous/next/page controls; the server order is newest registered first ([TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-012](../DATABASE.md#db-012)).
- **Given** an asset row, **Then** it shows the generated number in LTR, name, category name, status badge with text, and registered date; on mobile the same data appears as cards without horizontal page scrolling ([PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [PRD-015](../prds/PRD-015-asset-statuses.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)).
- **Given** the View action, **Then** a read-only detail modal shows all asset fields, the image or a placeholder, notes or a no-notes message, and no editable number or registration date ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-017](../prds/PRD-017-one-optional-asset-image.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
- **Given** categories span more than one API page, **Then** every category name resolves in the list and detail view ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** no assets, **Then** an empty state appears; given a failed request, **Then** an error state with Retry appears ([ARCH-034](../ARCHITECTURE.md#arch-034)).
- **Given** Arabic or English, **Then** all labels, the image alt text, and dates are localized; Arabic renders RTL and the layout remains usable ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [DB-010](../DATABASE.md#db-010)).
- **Given** the web workspace, **When** `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` run, **Then** all pass.

## Blockers
- [TASK-027](TASK-027-build-asset-api-and-image-storage.md) must be Done for the asset endpoints and shared types.
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) must be Done for the authenticated client and route guard.
- [TASK-018](TASK-018-build-sign-in-page.md) must be Done for the protected route branch.
- [TASK-019](TASK-019-add-user-menu-and-sign-out.md) must be Done before editing the app shell.
- [TASK-021](TASK-021-persist-account-language-preference.md) must be Done before editing locale files.
- [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md) must be Done for category names.
- [TASK-026](TASK-026-build-category-management-page.md) must be Done before editing the router, app shell, and locale files.

## Open questions
- None.

## Planning decisions
**Q1:** How should [FEAT-003](../features/FEAT-003-asset-management.md) be split into tasks?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Nine per-layer tasks | ✅ | |
| B | Six vertical tasks | | |
| C | Three larger tasks | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: option C chosen. This task owns the read side and its data access; [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) owns the write side.

**Q4:** How should full asset details be shown to Viewers and System Admins?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Detail modal | ✅ | ✅ |
| B | Separate detail page | | |
| C | Expandable table row | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The list opens a read-only modal; [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) adds the admin Edit and Delete actions.

## Spec changes
None.
