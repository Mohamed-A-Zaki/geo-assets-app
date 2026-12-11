# TASK-027: Deliver the asset backend with numbering and optional image storage

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Kind:** Build
- **Depends on:** [TASK-008](TASK-008-add-asset-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md), [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), [TASK-023](TASK-023-add-category-entity-and-repository.md)
- **Blocked by:** [TASK-008](TASK-008-add-asset-database-migration.md), [TASK-009](TASK-009-add-api-test-database.md), [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md), and [TASK-023](TASK-023-add-category-entity-and-repository.md) must be Done.
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-002](../prds/PRD-002-single-agency-data-visibility.md), [PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md)–[TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-022](../tdrs/TDR-022-object-storage-images.md), [TDR-023](../tdrs/TDR-023-docker-compose-local.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-001](../DATABASE.md#db-001), [DB-004](../DATABASE.md#db-004)–[DB-012](../DATABASE.md#db-012), [DB-014](../DATABASE.md#db-014), [DB-017](../DATABASE.md#db-017), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-012](../ARCHITECTURE.md#arch-012)–[ARCH-014](../ARCHITECTURE.md#arch-014), [ARCH-016](../ARCHITECTURE.md#arch-016)–[ARCH-019](../ARCHITECTURE.md#arch-019), [ARCH-021](../ARCHITECTURE.md#arch-021), [ARCH-028](../ARCHITECTURE.md#arch-028), [ARCH-030](../ARCHITECTURE.md#arch-030), [ARCH-032](../ARCHITECTURE.md#arch-032)–[ARCH-036](../ARCHITECTURE.md#arch-036)
- **Touches:** packages/shared-types/src/asset.ts, packages/shared-types/src/index.ts, apps/api/src/modules/assets/, apps/api/src/app.module.ts, apps/api/src/config/env.validation.ts, apps/api/src/config/app-config.service.ts, apps/api/package.json, docker-compose.yml, .env.example, apps/api/.env.example
- **Thread:** None
- **Issue:** [#66](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/66)

## What
Deliver the asset backend API so a System Admin can create, read, update, and delete assets with their generated number, required location, and optional image.

**Out of scope:** the web asset client and screens ([TASK-028](TASK-028-build-asset-list-and-detail.md), [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); map display, search/filter, proximity warning, and dashboard queries ([FEAT-004](../features/FEAT-004-interactive-map.md), [FEAT-005](../features/FEAT-005-dashboard.md)); category CRUD ([TASK-024](TASK-024-add-category-crud-endpoints.md)); multiple images, audit history, soft delete, and production provider selection beyond the S3-compatible adapter.

## Why
[PRD-013](../prds/PRD-013-asset-fields.md)–[PRD-019](../prds/PRD-019-permanent-asset-deletion.md) define the asset fields, generated number, statuses, required location, optional image, registration date, and permanent deletion. [TDR-015](../tdrs/TDR-015-year-based-asset-number.md) and [DB-006](../DATABASE.md#db-006) require a transactional per-year number, while [TDR-022](../tdrs/TDR-022-object-storage-images.md) requires object storage and [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md) requires server-side role enforcement. Without this backend the web screens have no authoritative data or validation.

## How
1. Add `packages/shared-types/src/asset.ts` and re-export it from `packages/shared-types/src/index.ts`:
   - `export type AssetStatus = 'good' | 'needs_maintenance' | 'out_of_service'`.
   - `AssetLocation { latitude: number; longitude: number }` and `Asset { id, assetNumber, name, categoryId, status, location, notes: string | null, imageUrl: string | null, registeredAt, createdAt, updatedAt }`.
   - `CreateAssetRequest`, `UpdateAssetRequest`, and `AssetListQuery { page?, limit? }`; reuse `Paginated<Asset>` from `auth.ts`.
2. Create `apps/api/src/modules/assets/entities/asset.entity.ts` mapping `assets` exactly as [DB-001](../DATABASE.md#db-001) and [DB-008](../DATABASE.md#db-008)–[DB-010](../DATABASE.md#db-010): `id` UUID v7 in `@BeforeInsert`, `assetNumber`, `name`, `categoryId` (`category_id`, plain column), `status`, `location` as a PostGIS `geography(Point,4326)` GeoJSON point, nullable `notes`, nullable `imageKey`, `registeredAt` (`@CreateDateColumn`), `createdAt`, and `updatedAt`. Do not add a TypeORM relation to the category entity; [ARCH-013](../ARCHITECTURE.md#arch-013) forbids cross-module entity imports.
3. Create `entities/asset-number-counter.entity.ts` for `asset_number_counters` and `assets.repository.ts`:
   - `list({ page, limit })` returns `{ rows, total }` ordered by `registered_at DESC, id DESC` with `skip`/`take`.
   - `findById(id)`, `update`, `delete`, and `createWithNumber(input)`.
   - `createWithNumber` runs inside one `DataSource.transaction`: run the exact `DB-006` counter statement, format `AST-<UTC creation year>-<sequence padded to at least 6 digits>`, insert the asset, and return it. Let gaps happen on rollback; map a `23505` on `asset_number` to `409 ASSET_NUMBER_TAKEN`.
4. Create `assets.service.ts` with the business rules:
   - Trim `name` and reject blank; enforce 1-200 characters; notes optional, trimmed, at most 2000, and stored as `null` when blank.
   - Validate the category through the exported `CategoriesRepository.findById` from [TASK-023](TASK-023-add-category-entity-and-repository.md); missing category returns `400 CATEGORY_NOT_FOUND`.
   - Validate status against the three values and location latitude `-90..90`, longitude `-180..180`.
   - On create, generate the asset id and object key before upload; set `registered_at` through the database default and never accept it from input.
   - On update, allow only `name`, `categoryId`, `status`, `location`, and `notes`; never update `assetNumber`, `registeredAt`, or `id`. If either coordinate is supplied, require both; an update can change but never clear the location.
5. Add `dto/` request DTOs with class-validator/class-transformer ([TDR-011](../tdrs/TDR-011-class-validator.md)): `CreateAssetDto` has flat `latitude`/`longitude` fields for multipart, `UpdateAssetDto` makes the same fields optional plus `removeImage`, and `AssetListQueryDto` validates `page >= 1` and `limit` `1..100` with defaults 1 and 20 ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
6. Add `assets.controller.ts` under `/api/v1/assets` with the envelope from [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md):
   - `GET /assets` and `GET /assets/:id` for both authenticated roles; list returns `Paginated<Asset>` and get returns one asset.
   - `POST /assets` and `PATCH /assets/:id` are System Admin only and accept `multipart/form-data` with the fields plus an optional `image`; `PATCH` also accepts `removeImage=true`. Use one request for fields and image.
   - `DELETE /assets/:id` is System Admin only, returns 204, and permanently deletes the row.
   - Return `401` without a session, `403` for Viewer writes, `404 ASSET_NOT_FOUND` for a missing id, and `400 VALIDATION_ERROR` with field details for invalid input. Document the multipart routes for Swagger ([TDR-012](../tdrs/TDR-012-openapi-swagger.md)).
7. Add `dto/asset-image.pipe.ts` and `storage/`:
   - Accept only `image/jpeg`, `image/png`, and `image/webp`; reject other types with `400 INVALID_IMAGE_TYPE`.
   - Enforce exactly 5 MB (`5 * 1024 * 1024` bytes) with `413 IMAGE_TOO_LARGE`; use an in-memory upload buffer and a slightly higher Multer hard limit so the stable error is returned for the 5 MB boundary.
   - Define `AssetImageStorage` with `upload(key, buffer, contentType)`, `remove(key)`, and `publicUrl(key)`.
   - Implement `S3AssetImageStorage` with `@aws-sdk/client-s3`, path-style addressing for MinIO, keys under `assets/<assetId>/<uuid-v7>.<ext>`, and the public URL base from configuration. Store only `image_key` in the database ([DB-009](../DATABASE.md#db-009)).
8. Add the S3/MinIO configuration to `apps/api/src/config` and both `.env.example` files: `S3_ENDPOINT`, `S3_REGION`, `S3_BUCKET`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, and `S3_PUBLIC_URL`. Add a MinIO service and a one-shot bucket initializer to `docker-compose.yml`; create the bucket and make it public-read, persist its data in a volume, and pass the API the Docker-internal endpoint plus the browser-facing public URL. Do not use `ACL` headers; the bucket policy grants read access.
9. Handle image lifecycle: on create upload before the database insert and remove the uploaded object if the insert fails; on replace upload the new object, save the new key, then remove the old object; on `removeImage` clear the key and remove the object; on asset delete remove the row and then remove the object, logging `ASSET_IMAGE_CLEANUP_FAILED` without failing the delete if cleanup fails. Reject `image` and `removeImage=true` in the same request with `400 INVALID_IMAGE_CHANGE`.
10. Tests:
    - Unit tests for the entity metadata, DTO validation, number formatting/rollback, image type/size pipe, storage key/public URL, and the S3 adapter with a mocked client.
    - API integration tests against the [TASK-009](TASK-009-add-api-test-database.md) database with a fake `AssetImageStorage`: 401/403, create with required fields only, first number `AST-<year>-000001`, two creates get different numbers, list pagination and newest-first order, get, update, immutable number/date, missing location, invalid status, missing category, permanent delete, image upload/replace/remove, invalid type, over-5 MB, image URL, and object cleanup on delete.
    - Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, and `npm run test:e2e -w @geo/api`.

## Acceptance criteria
- **Given** a fresh counter for the current UTC year, **When** the first asset is created, **Then** its number is `AST-<year>-000001`; a second create receives a different increasing number ([TDR-015](../tdrs/TDR-015-year-based-asset-number.md), [DB-006](../DATABASE.md#db-006)).
- **Given** a System Admin creates an asset with name, category, status, and location, **Then** it is saved without an image or notes, and `registered_at` is set automatically ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
- **Given** missing name, category, status, or location, **Then** the API rejects the request with `400 VALIDATION_ERROR` and identifies the field ([PRD-013](../prds/PRD-013-asset-fields.md), [PRD-016](../prds/PRD-016-required-asset-location.md)).
- **Given** an invalid status, invalid coordinates, a missing category, or a status outside the three values, **Then** the request is rejected ([PRD-015](../prds/PRD-015-asset-statuses.md)).
- **Given** an update, **Then** the number and registration date cannot change; a request that tries to clear the location is rejected ([PRD-014](../prds/PRD-014-auto-generated-asset-number.md), [PRD-018](../prds/PRD-018-automatic-registration-date.md)).
- **Given** a JPEG, PNG, or WebP image up to 5 MB on create or update, **Then** it is stored, `image_key` is saved, and the response returns its public URL; replacing or removing it deletes the previous object ([PRD-017](../prds/PRD-017-one-optional-asset-image.md), [TDR-022](../tdrs/TDR-022-object-storage-images.md)).
- **Given** an image that is not JPEG/PNG/WebP or is over 5 MB, **Then** the upload is rejected with `INVALID_IMAGE_TYPE` or `IMAGE_TOO_LARGE` and no asset or object is left behind.
- **Given** a Viewer, **Then** reads succeed and every create, update, and delete returns 403; without a session every route returns 401 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
- **Given** a paginated list, **Then** `page`/`limit` return the correct slice, `meta.total` and `meta.totalPages`, and newest-registered first ([TDR-016](../tdrs/TDR-016-server-side-pagination.md), [DB-012](../DATABASE.md#db-012)).
- **Given** an asset with and without an image, **When** a System Admin deletes it, **Then** the row is gone, its image object is removed, and a second get/delete returns `404 ASSET_NOT_FOUND` ([PRD-019](../prds/PRD-019-permanent-asset-deletion.md), [DB-014](../DATABASE.md#db-014)).
- **Given** the API workspace, **When** `npm run typecheck`, `npm run lint`, `npm test -w @geo/api`, and `npm run test:e2e -w @geo/api` run, **Then** all pass.

## Blockers
- [TASK-008](TASK-008-add-asset-database-migration.md) must be Done for the `assets` and counter tables.
- [TASK-009](TASK-009-add-api-test-database.md) must be Done for the integration database.
- [TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md) must be Done for the guards and `@Roles` decorator.
- [TASK-023](TASK-023-add-category-entity-and-repository.md) must be Done for category validation.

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

**Outcome:** Approved: option C chosen. The backend is one task; the web read and write flows are [TASK-028](TASK-028-build-asset-list-and-detail.md) and [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md).

**Q3:** Which object-storage implementation should the [FEAT-003](../features/FEAT-003-asset-management.md) tasks target?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | S3-compatible + MinIO | ✅ | ✅ |
| B | Vercel Blob | | |
| C | Defer image upload | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The API uses a provider-neutral S3 adapter; local Compose runs MinIO with a public-read bucket.

**Q5:** When should an asset image be uploaded relative to saving the asset?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Save asset, then upload | ✅ | |
| B | Upload image first | | |
| C | Single multipart request | | ✅ |
| D | Not decided yet | | |

**Outcome:** Approved: option C chosen. `POST /assets` and `PATCH /assets/:id` accept the fields and optional image in one multipart request; removal uses `removeImage=true`.

**Q6:** How should uploaded asset images be served?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Public bucket URL | ✅ | ✅ |
| B | Private bucket + signed URLs | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen. The bucket is public-read with unguessable object keys, and the API returns a stable public URL.

## Spec changes
None.
