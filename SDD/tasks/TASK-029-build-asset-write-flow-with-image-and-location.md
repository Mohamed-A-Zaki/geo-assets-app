# TASK-029: Build the asset create, edit, and delete flow with image and map location

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Kind:** Build
- **Depends on:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-028](TASK-028-build-asset-list-and-detail.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md)
- **Blocked by:** [TASK-027](TASK-027-build-asset-api-and-image-storage.md), [TASK-028](TASK-028-build-asset-list-and-detail.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), and [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md) must be Done.
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-010](../prds/PRD-010-category-fields.md), [PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [PRD-021](../prds/PRD-021-set-location-on-map.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-011](../tdrs/TDR-011-class-validator.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-022](../tdrs/TDR-022-object-storage-images.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-026](../tdrs/TDR-026-leaflet-osm.md), [DB-005](../DATABASE.md#db-005), [DB-008](../DATABASE.md#db-008), [DB-009](../DATABASE.md#db-009), [DB-017](../DATABASE.md#db-017), [DS-018](../design-system/README.md#ds-018), [DS-022](../design-system/README.md#ds-022), [DS-024](../design-system/README.md#ds-024), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-032](../ARCHITECTURE.md#arch-032), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/assets/api/assets-api.ts, apps/web/src/features/assets/api/use-assets.ts, apps/web/src/features/assets/components/asset-image-field.tsx, apps/web/src/features/assets/components/location-picker.tsx, apps/web/src/features/assets/components/asset-delete-dialog.tsx, apps/web/src/features/assets/components/asset-detail-modal.tsx, apps/web/src/features/assets/pages/asset-form-page.tsx, apps/web/src/features/assets/pages/assets-page.tsx, apps/web/src/features/assets/routes.tsx, apps/web/src/features/assets/index.ts, apps/web/src/app/router.tsx, apps/web/src/shared/config/index.ts, apps/web/src/shared/config/config.test.ts, apps/web/src/main.tsx, apps/web/package.json, .env.example, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/e2e/assets.spec.ts, apps/web/src/features/assets/__tests__/
- **Thread:** None
- **Issue:** [#68](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/68)

## What
Deliver the asset write flow so a System Admin can create and edit an asset with a single image and a map-selected location, and permanently delete it.

**Out of scope:** the read list/detail data layer ([TASK-028](TASK-028-build-asset-list-and-detail.md)); the asset backend ([TASK-027](TASK-027-build-asset-api-and-image-storage.md)); map display, search/filter, proximity warning, and dashboard ([FEAT-004](../features/FEAT-004-interactive-map.md), [FEAT-005](../features/FEAT-005-dashboard.md)); multiple images, bulk import/export, and audit history.

## Why
[PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-019](../prds/PRD-019-permanent-asset-deletion.md) and [PRD-021](../prds/PRD-021-set-location-on-map.md) define the writable fields, required map location, optional image, generated number, registration date, and permanent deletion. [TDR-022](../tdrs/TDR-022-object-storage-images.md) requires one image in object storage, and [TDR-026](../tdrs/TDR-026-leaflet-osm.md) requires Leaflet/OSM for map picking. Without this screen the registry can be viewed but never populated or corrected.

## How
1. Add `leaflet`, `react-leaflet`, and `@types/leaflet` to `apps/web/package.json`; import `leaflet/dist/leaflet.css` in `apps/web/src/main.tsx`.
2. Extend `apps/web/src/shared/config/index.ts` with `VITE_MAP_TILE_URL` and `VITE_MAP_TILE_ATTRIBUTION`, defaulting to OSM-compatible raster tiles and the required attribution; add both variables to `.env.example` and cover them in `config.test.ts` ([TDR-026](../tdrs/TDR-026-leaflet-osm.md)).
3. Extend `assets-api.ts` and `use-assets.ts` from [TASK-028](TASK-028-build-asset-list-and-detail.md):
   - `createAsset(input, image?)` sends `POST /assets` as `FormData` with the fields, flat `latitude`/`longitude`, and optional `image`.
   - `updateAsset(id, input, image?, removeImage?)` sends `PATCH /assets/<id>` as `FormData`; append `removeImage=true` only when the existing image is removed and no new file is selected.
   - `deleteAsset(id)` sends `DELETE /assets/<id>` and returns void.
   - Use `http.request` with the correct method; never JSON-stringify `FormData` and never set its `Content-Type`. Add `useCreateAsset`, `useUpdateAsset`, and `useDeleteAsset`; invalidate `['assets']` and `['asset', id]` on success and surface `ApiClientError`.
4. Create `asset-image-field.tsx`:
   - Mantine `FileInput` accepting `image/jpeg,image/png,image/webp`; one file only; show the 5 MB limit and accepted types before selection ([DS-018](../design-system/README.md#ds-018)).
   - Show a preview for a newly selected file and for the existing `imageUrl`; use a translated alt text. Provide named Replace and Remove actions; selecting a new file clears the remove flag.
   - Validate type and `5 * 1024 * 1024` bytes on the client, show inline text errors, and still rely on the server as the authority ([TDR-022](../tdrs/TDR-022-object-storage-images.md)).
5. Create `location-picker.tsx`:
   - Use React Leaflet `MapContainer`, an OSM `TileLayer` from the configured URL, and a click handler that sets the marker and the controlled `{ latitude, longitude }` value ([TDR-026](../tdrs/TDR-026-leaflet-osm.md)).
   - On edit, center on the existing point and show its marker; on create, start at a sensible fixed center.
   - Render two `dir="ltr"` latitude/longitude inputs synchronized with the map as the keyboard-accessible alternative; validate latitude `-90..90` and longitude `-180..180`.
   - Require a point, show a translated error when it is missing, and never provide a way to clear an existing location ([PRD-016](../prds/PRD-016-required-asset-location.md), [PRD-021](../prds/PRD-021-set-location-on-map.md), [DS-022](../design-system/README.md#ds-022)).
   - Keep the map itself LTR and give it a translated accessible name; do not mirror the tiles.
6. Create `asset-delete-dialog.tsx`: a destructive confirmation modal that states the delete is permanent, calls `useDeleteAsset`, shows a success notification, closes, and refreshes the list. On failure keep the modal open with an error. Only a System Admin can open it ([PRD-019](../prds/PRD-019-permanent-asset-deletion.md)).
7. Create `asset-form-page.tsx` for `/assets/new` and `/assets/:id/edit`:
   - Use Mantine `useForm`; create and edit share the form. On edit load `useAssetQuery(id)` and populate it. Show `assetNumber` and `registeredAt` as read-only text; never render editable number/date fields ([PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
   - Fields: required name (trimmed, 1-200), required searchable category `Select` from `useCategoryOptions`, required status `Select` with the three labels, required location picker, optional notes `Textarea` with a 2000-character counter, and the optional image field.
   - If no categories exist, show an empty state with a link to `/categories` and disable Save; otherwise Save calls create/update with the single multipart request described above ([PRD-010](../prds/PRD-010-category-fields.md), [PRD-017](../prds/PRD-017-one-optional-asset-image.md)).
   - Map `VALIDATION_ERROR`, `CATEGORY_NOT_FOUND`, `ASSET_NOT_FOUND`, `INVALID_IMAGE_TYPE`, `IMAGE_TOO_LARGE`, `INVALID_IMAGE_CHANGE`, and `IMAGE_STORAGE_ERROR` to inline fields or a form-level error; show success notifications and navigate to `/assets`.
   - Gate the page to System Admin. A Viewer who navigates directly is redirected to `/assets`; the API still enforces 403 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
8. Add the write actions without changing the read-only behavior from [TASK-028](TASK-028-build-asset-list-and-detail.md):
   - On `assets-page.tsx`, show an Add asset button only to System Admin and add admin Edit and Delete actions to each row/card or to the detail modal.
   - Replace the read-only detail modal's missing actions with admin Edit and Delete; keep the modal read-only for Viewers and for the fields themselves.
   - Add the delete dialog and refresh the list after success.
9. Add `/assets/new` and `/assets/:id/edit` to `routes.tsx` and `index.ts`, and mount them in `app/router.tsx` under the protected branch; keep `/assets` as the list route. Add feature i18n keys for the form, image, map, validation, delete, notifications, read-only number/date, no-categories state, and action labels in both `ar.json` and `en.json`.
10. Tests:
    - API client tests: multipart field names, `image`, `removeImage`, method, no JSON content type, error propagation, and cache invalidation.
    - Component tests: create with required fields only; missing name/category/status/location; number/date not editable; edit load; image preview/replace/remove; invalid image type and size; map click and coordinate inputs; delete confirmation; Viewer sees no write controls and is redirected from the form; mobile layout, Arabic/English labels, and RTL.
    - Add `apps/web/e2e/assets.spec.ts` covering a System Admin creating an asset with a map location, editing it, and deleting it; use the coordinate inputs where map-tile loading would make the browser test flaky. Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web`.

## Acceptance criteria
- **Given** a System Admin submits name, category, status, and a map location with no image or notes, **Then** the asset is created, its number and registration date are assigned and shown read-only, and the list refreshes ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
- **Given** a missing required field, **Then** the form blocks submission and identifies the field; **Given** a missing location or an attempt to clear it, **Then** the save is rejected ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-016](../prds/PRD-016-required-asset-location.md)).
- **Given** a map click or the synchronized coordinate inputs, **Then** the selected point is stored and shown on edit ([PRD-021](../prds/PRD-021-set-location-on-map.md), [TDR-026](../tdrs/TDR-026-leaflet-osm.md)).
- **Given** an optional JPEG, PNG, or WebP image up to 5 MB, **Then** it is previewed and saved in the same create/update request; replacing or removing it updates the asset and the previous object is deleted ([PRD-017](../prds/PRD-017-one-optional-asset-image.md), [TDR-022](../tdrs/TDR-022-object-storage-images.md)).
- **Given** a wrong image type, an image over 5 MB, or both a new image and removal, **Then** the error is shown and the asset is not saved with the invalid image.
- **Given** an edit, **Then** name, category, status, location, notes, and image can change, while the asset number and registration date cannot ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
- **Given** a System Admin confirms permanent deletion, **Then** the asset disappears from the list, cannot be restored, and its image is removed ([PRD-019](../prds/PRD-019-permanent-asset-deletion.md)).
- **Given** a Viewer, **Then** no Add, Edit, or Delete action is visible, direct form routes redirect, and the API returns 403 for writes ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** categories span more than one API page, **Then** the category select contains every category; **Given** no categories, **Then** an empty state links to Categories and Save is disabled ([PRD-010](../prds/PRD-010-category-fields.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** Arabic or English and a mobile viewport, **Then** the form, map, and image controls are localized, RTL-correct, and free of horizontal page scrolling ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md)).
- **Given** the web workspace, **When** `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web` run, **Then** all pass.

## Blockers
- [TASK-027](TASK-027-build-asset-api-and-image-storage.md) must be Done for the multipart asset endpoints and image storage.
- [TASK-028](TASK-028-build-asset-list-and-detail.md) must be Done for the list, detail modal, data layer, and category lookup.
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) must be Done for the authenticated client, session role, and route guard.
- [TASK-025](TASK-025-add-web-category-api-and-query-hooks.md) must be Done for the category select.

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

**Outcome:** Approved: option C chosen. This task owns the write UI and its image/location components; the backend and read side are separate.

**Q2:** Where should the asset location picker be built, given the [FEAT-003](../features/FEAT-003-asset-management.md)/[FEAT-004](../features/FEAT-004-interactive-map.md) ownership conflict?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Build map picker in [FEAT-003](../features/FEAT-003-asset-management.md) | ✅ | ✅ |
| B | Coordinates now, map in [FEAT-004](../features/FEAT-004-interactive-map.md) | | |
| C | Move [PRD-021](../prds/PRD-021-set-location-on-map.md) first | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The picker is built here and [FEAT-004](../features/FEAT-004-interactive-map.md) reuses it; [PRD-021](../prds/PRD-021-set-location-on-map.md) and [TDR-026](../tdrs/TDR-026-leaflet-osm.md) are unchanged.

**Q3:** Which object-storage implementation should the [FEAT-003](../features/FEAT-003-asset-management.md) tasks target?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | S3-compatible + MinIO | ✅ | ✅ |
| B | Vercel Blob | | |
| C | Defer image upload | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The web only consumes the public `imageUrl` returned by [TASK-027](TASK-027-build-asset-api-and-image-storage.md).

**Q5:** When should an asset image be uploaded relative to saving the asset?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Save asset, then upload | ✅ | |
| B | Upload image first | | |
| C | Single multipart request | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: option C chosen. The form sends the fields and optional image in one create/update request; removal uses `removeImage=true`.

**Q6:** How should uploaded asset images be served?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Public bucket URL | ✅ | ✅ |
| B | Private bucket + signed URLs | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. The image field previews the stable public URL returned by the API.

## Spec changes
[FEAT-003](../features/FEAT-003-asset-management.md) and [FEAT-004](../features/FEAT-004-interactive-map.md) in-scope lines were updated so the asset-form location picker is built in [FEAT-003](../features/FEAT-003-asset-management.md) and reused by [FEAT-004](../features/FEAT-004-interactive-map.md). The [PRD-021](../prds/PRD-021-set-location-on-map.md) decision and [TDR-026](../tdrs/TDR-026-leaflet-osm.md) are unchanged.
