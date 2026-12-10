# Database Design

## Purpose and inputs

This file defines the data model for the GeoAssets application: a single-agency asset registry with two roles, bilingual labels, map locations, one optional image per asset, and a read-only dashboard. It is derived from the Approved PRDs ([PRD-001](prds/PRD-001-user-roles-and-permissions.md) to [PRD-024](prds/PRD-024-dashboard-indicators.md)) and the Approved TDRs ([TDR-001](tdrs/TDR-001-reuse-current-stack.md) to [TDR-026](tdrs/TDR-026-leaflet-osm.md)). The database engine, ORM, migration tool, authentication model, geospatial choice, and asset-number format come from [TDR-013](tdrs/TDR-013-postgresql-postgis.md), [TDR-014](tdrs/TDR-014-typeorm-migrations.md), [TDR-015](tdrs/TDR-015-year-based-asset-number.md), [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-018](tdrs/TDR-018-argon2id-password-hashing.md), [TDR-019](tdrs/TDR-019-nestjs-guards-roles.md), [TDR-021](tdrs/TDR-021-managed-postgresql-pooling.md), and [TDR-022](tdrs/TDR-022-object-storage-images.md).

## Database at a glance

- Type and engine: relational, PostgreSQL with PostGIS ([TDR-013](tdrs/TDR-013-postgresql-postgis.md), [TDR-021](tdrs/TDR-021-managed-postgresql-pooling.md)).
- ORM / query builder / migration tool: TypeORM with versioned migrations ([TDR-014](tdrs/TDR-014-typeorm-migrations.md)).
- Key conventions: UUID v7 primary keys ([DB-002](#db-002)), `timestamptz` timestamps in UTC ([DB-010](#db-010)), no soft delete ([DB-014](#db-014)), no audit history ([DB-010](#db-010)).
- Number of tables: 5 (`users`, `refresh_tokens`, `categories`, `assets`, `asset_number_counters`).

## Data model diagram

### Relational: Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ REFRESH_TOKENS : owns
    CATEGORIES ||--o{ ASSETS : classifies

    USERS {
        uuid id PK
        text email UK
        text password_hash
        user_role role
        user_status status
        varchar language
        timestamptz created_at
        timestamptz updated_at
    }
    REFRESH_TOKENS {
        uuid id PK
        uuid user_id FK
        text token_hash UK
        uuid family_id
        uuid replaced_by_id FK
        timestamptz expires_at
        timestamptz revoked_at
        timestamptz created_at
    }
    CATEGORIES {
        uuid id PK
        text name UK
        text description
        timestamptz created_at
        timestamptz updated_at
    }
    ASSETS {
        uuid id PK
        varchar asset_number UK
        text name
        uuid category_id FK
        asset_status status
        geography location
        text notes
        text image_key
        timestamptz registered_at
        timestamptz created_at
        timestamptz updated_at
    }
    ASSET_NUMBER_COUNTERS {
        int year PK
        bigint last_value
        timestamptz updated_at
    }
```

Legend: `||--o{` one-to-many. `ASSET_NUMBER_COUNTERS` has no foreign key; it is an allocator that produces the next asset number for a year ([DB-006](#db-006)).

## Entities and relationships

| Entity | Purpose | PRD sources |
|---|---|---|
| `users` | An account with an email, a password hash, a role, an active/deactivated status, and a language preference. | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](prds/PRD-005-email-password-sign-in-out.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](prds/PRD-007-account-email-uniqueness.md), [PRD-008](prds/PRD-008-password-minimum-length.md), [PRD-009](prds/PRD-009-deactivated-account-loses-access.md) |
| `refresh_tokens` | Rotating refresh tokens issued to accounts, stored hashed with expiry and revocation state. | [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) (derived technical need) |
| `categories` | An asset classification with a unique name and an optional description. | [PRD-010](prds/PRD-010-category-fields.md), [PRD-011](prds/PRD-011-category-name-uniqueness.md), [PRD-012](prds/PRD-012-category-deletion-guard.md) |
| `assets` | A physical item with a generated number, name, category, status, location, optional image, optional notes, and registration date. | [PRD-013](prds/PRD-013-asset-fields.md), [PRD-014](prds/PRD-014-auto-generated-asset-number.md), [PRD-015](prds/PRD-015-asset-statuses.md), [PRD-016](prds/PRD-016-required-asset-location.md), [PRD-017](prds/PRD-017-one-optional-asset-image.md), [PRD-018](prds/PRD-018-automatic-registration-date.md), [PRD-019](prds/PRD-019-permanent-asset-deletion.md) |
| `asset_number_counters` | The per-year counter that allocates the six-digit part of the asset number. | [TDR-015](tdrs/TDR-015-year-based-asset-number.md) (derived technical need) |

| Relationship | Cardinality | Implemented as | Delete behavior | PRD / rule ID |
|---|---|---|---|---|
| `users` → `refresh_tokens` | 1—N, token side optional | FK `refresh_tokens.user_id` | `ON DELETE CASCADE` (users are never deleted, so this is defensive) | [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md) |
| `categories` → `assets` | 1—N, asset side mandatory | FK `assets.category_id` | `ON DELETE RESTRICT` | [PRD-012](prds/PRD-012-category-deletion-guard.md), [PRD-013](prds/PRD-013-asset-fields.md) |
| `asset_number_counters` → `assets` | conceptual 1—N per year | no FK; the counter is read inside the asset insert transaction | not applicable | [TDR-015](tdrs/TDR-015-year-based-asset-number.md) |

## Tables / collections

### `users` [DB-001]

Purpose: store accounts and their role, status, and language preference. PRD sources: [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](prds/PRD-005-email-password-sign-in-out.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](prds/PRD-007-account-email-uniqueness.md), [PRD-008](prds/PRD-008-password-minimum-length.md), [PRD-009](prds/PRD-009-deactivated-account-loses-access.md).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | No | PK | app-generated UUID v7 | [DB-002](#db-002) |
| `email` | text | No | UNIQUE, `COLLATE "C"`, CHECK length 1–254 | — | [PRD-007](prds/PRD-007-account-email-uniqueness.md): unique and case-sensitive |
| `password_hash` | text | No | — | — | Argon2id hash only ([TDR-018](tdrs/TDR-018-argon2id-password-hashing.md)); [PRD-008](prds/PRD-008-password-minimum-length.md) |
| `role` | `user_role` | No | — | — | [PRD-001](prds/PRD-001-user-roles-and-permissions.md): `system_admin` or `viewer` |
| `status` | `user_status` | No | — | `active` | [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-009](prds/PRD-009-deactivated-account-loses-access.md): active or deactivated |
| `language` | varchar(2) | No | CHECK in (`ar`, `en`) | `ar` | [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md): remembered per user |
| `created_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |
| `updated_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |

Indexes: `users_email_key` unique on `email` (case-sensitive) serves sign-in and duplicate rejection; `idx_users_status` serves account-list filtering.

### `refresh_tokens` [DB-001]

Purpose: store hashed refresh tokens for rotation and revocation. PRD sources: [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) (derived technical need).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | No | PK | app-generated UUID v7 | [DB-002](#db-002) |
| `user_id` | uuid | No | FK → `users.id` ON DELETE CASCADE | — | [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) |
| `token_hash` | text | No | UNIQUE | — | SHA-256 of the token; never store plaintext |
| `family_id` | uuid | No | — | — | Groups a rotation chain for reuse detection |
| `replaced_by_id` | uuid | Yes | FK → `refresh_tokens.id` ON DELETE SET NULL | — | Points to the token that replaced this one |
| `expires_at` | timestamptz | No | — | — | 30 days after issue ([TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md)) |
| `revoked_at` | timestamptz | Yes | — | — | Set on rotation, sign-out, deactivation, or reuse |
| `created_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |

Indexes: `refresh_tokens_token_hash_key` unique (lookup on refresh); `idx_refresh_tokens_user_id`; `idx_refresh_tokens_family_id` (revoke the family on reuse, [DB-015](#db-015)); `idx_refresh_tokens_expires_at` (cleanup).

### `categories` [DB-001]

Purpose: classify assets. PRD sources: [PRD-010](prds/PRD-010-category-fields.md), [PRD-011](prds/PRD-011-category-name-uniqueness.md), [PRD-012](prds/PRD-012-category-deletion-guard.md).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | No | PK | app-generated UUID v7 | [DB-002](#db-002) |
| `name` | text | No | UNIQUE, `COLLATE "C"`, CHECK length 1–200 | — | [PRD-011](prds/PRD-011-category-name-uniqueness.md): unique and case-sensitive |
| `description` | text | Yes | CHECK length ≤ 1000 | `NULL` | [PRD-010](prds/PRD-010-category-fields.md): optional description |
| `created_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |
| `updated_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |

Indexes: `categories_name_key` unique on `name` (case-sensitive).

### `assets` [DB-001]

Purpose: store the asset registry. PRD sources: [PRD-013](prds/PRD-013-asset-fields.md), [PRD-014](prds/PRD-014-auto-generated-asset-number.md), [PRD-015](prds/PRD-015-asset-statuses.md), [PRD-016](prds/PRD-016-required-asset-location.md), [PRD-017](prds/PRD-017-one-optional-asset-image.md), [PRD-018](prds/PRD-018-automatic-registration-date.md), [PRD-019](prds/PRD-019-permanent-asset-deletion.md).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `id` | uuid | No | PK | app-generated UUID v7 | [DB-002](#db-002) |
| `asset_number` | varchar(20) | No | UNIQUE, CHECK matches `AST-<year>-<6+ digits>` | — | [PRD-014](prds/PRD-014-auto-generated-asset-number.md); format from [TDR-015](tdrs/TDR-015-year-based-asset-number.md) |
| `name` | text | No | CHECK length 1–200 | — | [PRD-013](prds/PRD-013-asset-fields.md): required |
| `category_id` | uuid | No | FK → `categories.id` ON DELETE RESTRICT | — | [PRD-013](prds/PRD-013-asset-fields.md): exactly one category; [PRD-012](prds/PRD-012-category-deletion-guard.md) |
| `status` | `asset_status` | No | — | — | [PRD-015](prds/PRD-015-asset-statuses.md): one of three values |
| `location` | geography(Point, 4326) | No | — | — | [PRD-016](prds/PRD-016-required-asset-location.md): required; [TDR-013](tdrs/TDR-013-postgresql-postgis.md) |
| `notes` | text | Yes | CHECK length ≤ 2000 | `NULL` | [PRD-013](prds/PRD-013-asset-fields.md): optional |
| `image_key` | text | Yes | CHECK length ≤ 500 | `NULL` | [PRD-017](prds/PRD-017-one-optional-asset-image.md): at most one image; object key ([TDR-022](tdrs/TDR-022-object-storage-images.md)) |
| `registered_at` | timestamptz | No | — | `now()` | [PRD-018](prds/PRD-018-automatic-registration-date.md): set at creation, never updated |
| `created_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |
| `updated_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |

Indexes: `assets_asset_number_key` unique; `idx_assets_location` GIST on `location` (proximity and map queries); `idx_assets_category_id`; `idx_assets_status`; `idx_assets_status_category` on (`status`, `category_id`) for combined filters; `idx_assets_registered_at` on `registered_at DESC` for list ordering; `idx_assets_name_trgm` GIN on `name gin_trgm_ops` and `idx_assets_number_trgm` GIN on `asset_number gin_trgm_ops` for substring search ([DB-011](#db-011)).

### `asset_number_counters` [DB-001]

Purpose: allocate the next per-year sequence for asset numbers. PRD sources: [TDR-015](tdrs/TDR-015-year-based-asset-number.md) (derived technical need).

| Field | Type | Null | Key / constraint | Default | Notes / PRD source |
|---|---|---|---|---|---|
| `year` | integer | No | PK | — | Four-digit creation year, e.g. `2026` |
| `last_value` | bigint | No | CHECK ≥ 0 | `0` | Last allocated sequence for that year |
| `updated_at` | timestamptz | No | — | `now()` | [DB-010](#db-010) |

Allocation: inside the asset insert transaction, run `INSERT INTO asset_number_counters (year, last_value) VALUES (:year, 1) ON CONFLICT (year) DO UPDATE SET last_value = asset_number_counters.last_value + 1, updated_at = now() RETURNING last_value`. Gaps are allowed when a transaction rolls back ([DB-006](#db-006)). The unique constraint on `assets.asset_number` is the final guard.

## Enumerations and lookup values

| Name | Allowed values | Allowed transitions | PRD source |
|---|---|---|---|
| `user_role` | `system_admin`, `viewer` | Any role on edit by a System Admin; takes effect on the next authorization | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md) |
| `user_status` | `active`, `deactivated` | `active → deactivated → active`; no deletion | [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-009](prds/PRD-009-deactivated-account-loses-access.md) |
| `asset_status` | `good`, `needs_maintenance`, `out_of_service` | Any of the three on create or edit | [PRD-015](prds/PRD-015-asset-statuses.md) |
| `language` (CHECK, not an enum) | `ar`, `en` | Any time by the user | [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md) |

No lookup tables are needed; the fixed values live in PostgreSQL enum types ([DB-005](#db-005)). The three status codes map to the display labels Good / Needs Maintenance / Out of Service and their Arabic equivalents.

## Business rules and where they are enforced

| Rule (from PRD-0XX) | Enforced by | Mechanism | Decision ID |
|---|---|---|---|
| Email unique and case-sensitive ([PRD-007](prds/PRD-007-account-email-uniqueness.md)) | DB unique index | `UNIQUE (email)` on a `COLLATE "C"` column | [DB-003](#db-003) |
| Password at least 8 characters ([PRD-008](prds/PRD-008-password-minimum-length.md)) | Application | DTO validation before hashing; DB stores only the hash | [DB-017](#db-017) |
| Deactivated account loses access ([PRD-009](prds/PRD-009-deactivated-account-loses-access.md)) | Application + DB field | `users.status` checked by the auth guard; refresh tokens revoked on deactivation | [DB-015](#db-015) |
| Category name unique and case-sensitive ([PRD-011](prds/PRD-011-category-name-uniqueness.md)) | DB unique index | `UNIQUE (name)` on a `COLLATE "C"` column | [DB-004](#db-004) |
| Category deletion blocked while assets use it ([PRD-012](prds/PRD-012-category-deletion-guard.md)) | DB constraint | FK `assets.category_id ON DELETE RESTRICT` | [DB-007](#db-007) |
| Required asset name, category, status, location ([PRD-013](prds/PRD-013-asset-fields.md), [PRD-016](prds/PRD-016-required-asset-location.md)) | DB constraints | `NOT NULL` on the four columns | [DB-008](#db-008) |
| Unique generated asset number ([PRD-014](prds/PRD-014-auto-generated-asset-number.md)) | DB constraint + allocator | Unique index + per-year counter transaction | [DB-006](#db-006) |
| Asset status is one of three values ([PRD-015](prds/PRD-015-asset-statuses.md)) | DB type | PostgreSQL enum `asset_status` | [DB-005](#db-005) |
| One optional image per asset ([PRD-017](prds/PRD-017-one-optional-asset-image.md)) | Schema shape | A single nullable `image_key` column | [DB-009](#db-009) |
| Registration date set automatically and immutable ([PRD-018](prds/PRD-018-automatic-registration-date.md)) | Application + DB default | `registered_at DEFAULT now()`; no update path exposes it | [DB-010](#db-010) |
| Asset deletion is permanent ([PRD-019](prds/PRD-019-permanent-asset-deletion.md)) | Application | Hard `DELETE`; no soft-delete column; related image object removed by the app | [DB-014](#db-014) |
| Map and proximity within 50 m ([PRD-020](prds/PRD-020-map-display-and-status-distinction.md), [PRD-023](prds/PRD-023-proximity-duplicate-warning.md)) | Application query | PostGIS `ST_DWithin(location, :point, 50)` on the GIST index | [DB-008](#db-008) |
| Search by name/number and filter by status/category ([PRD-022](prds/PRD-022-search-and-filter.md)) | Application query + indexes | `ILIKE` on trigram indexes; equality on status/category | [DB-011](#db-011), [DB-012](#db-012) |
| Dashboard totals by category and status ([PRD-024](prds/PRD-024-dashboard-indicators.md)) | Application query | `COUNT`/`GROUP BY` computed on read; categories `LEFT JOIN` assets for zeros | [DB-013](#db-013) |
| Both roles see all agency data ([PRD-002](prds/PRD-002-single-agency-data-visibility.md)) | Application | No tenant or owner column; any authenticated account can read | [DB-001](#db-001) |

## Conventions

- IDs: UUID v7, generated by the API (or by `uuidv7()` where the managed PostgreSQL version provides it); stored as `uuid` [[DB-002](#db-002)].
- Naming: `snake_case`, plural table names, singular column names; align with `SDD/ARCHITECTURE.md` once it exists [[DB-001](#db-001)].
- Timestamps: `timestamptz` stored in UTC; displayed in Asia/Riyadh; `registered_at` is a business field and is never updated [[DB-010](#db-010)].
- Money: not applicable to this product.
- Soft delete: none. Assets and categories are hard-deleted subject to the restrict rule; accounts are only deactivated [[DB-007](#db-007), [DB-014](#db-014)].
- Audit/history: the PRDs do not require an audit trail; only `created_at` and `updated_at` are kept [[DB-010](#db-010)].
- Nullability: required fields are `NOT NULL`; `description`, `notes`, and `image_key` are nullable.
- Case sensitivity: `email` and category `name` use `COLLATE "C"` so values that differ only by letter case are distinct [[DB-003](#db-003), [DB-004](#db-004)].
- Enumerations: PostgreSQL enum types for `user_role`, `user_status`, and `asset_status` [[DB-005](#db-005)].
- Text limits: email ≤ 254, user-facing names ≤ 200, description ≤ 1000, notes ≤ 2000, image key ≤ 500, asset number ≤ 20 [[DB-017](#db-017)].

## Indexes and main queries

| Query / access pattern (from PRDs) | Index or key that serves it | Table |
|---|---|---|
| Sign in by exact email ([PRD-005](prds/PRD-005-email-password-sign-in-out.md), [PRD-007](prds/PRD-007-account-email-uniqueness.md)) | `users_email_key` unique | `users` |
| List and filter accounts by status ([PRD-006](prds/PRD-006-system-admin-manages-accounts.md)) | `idx_users_status` | `users` |
| Refresh-token lookup and rotation ([TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md)) | `refresh_tokens_token_hash_key` unique; `idx_refresh_tokens_family_id` | `refresh_tokens` |
| Delete a category only when unused ([PRD-012](prds/PRD-012-category-deletion-guard.md)) | FK `assets.category_id` restrict | `assets` |
| Search by name or number ([PRD-022](prds/PRD-022-search-and-filter.md)) | `idx_assets_name_trgm`, `idx_assets_number_trgm` GIN trigram | `assets` |
| Filter by status and category ([PRD-022](prds/PRD-022-search-and-filter.md)) | `idx_assets_status_category`, `idx_assets_category_id`, `idx_assets_status` | `assets` |
| Proximity within 50 m and map display ([PRD-020](prds/PRD-020-map-display-and-status-distinction.md), [PRD-023](prds/PRD-023-proximity-duplicate-warning.md)) | `idx_assets_location` GIST | `assets` |
| List assets newest first ([PRD-018](prds/PRD-018-automatic-registration-date.md)) | `idx_assets_registered_at` | `assets` |
| Dashboard totals ([PRD-024](prds/PRD-024-dashboard-indicators.md)) | `idx_assets_status_category`; categories `LEFT JOIN` assets | `assets`, `categories` |
| Asset number uniqueness ([PRD-014](prds/PRD-014-auto-generated-asset-number.md)) | `assets_asset_number_key` unique | `assets` |

## Data lifecycle and retention

- Accounts: created by a System Admin, edited, deactivated, and reactivated; never deleted ([PRD-006](prds/PRD-006-system-admin-manages-accounts.md)). Language preference updates with the account.
- Refresh tokens: issued at sign-in, rotated on refresh, revoked on sign-out, deactivation, or reuse. Expired rows are cleaned up by a job that is not yet scheduled (deferred).
- Categories: created and edited; permanently deleted only when no asset references them ([PRD-012](prds/PRD-012-category-deletion-guard.md)).
- Assets: created, edited, and permanently deleted ([PRD-019](prds/PRD-019-permanent-asset-deletion.md)); the app removes the stored image object when the image or the asset is removed.
- Asset number counters: one row per year, kept to preserve the sequence; a new year starts a new row.
- Backups and retention: not yet decided (see the Deferred decisions in the TDR README).

## Security and privacy of data

- Passwords are stored only as Argon2id hashes, never plaintext ([TDR-018](tdrs/TDR-018-argon2id-password-hashing.md)).
- Refresh tokens are stored only as SHA-256 hashes; the plaintext token exists only in the `httpOnly` cookie ([TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md)).
- Email addresses are personal data; account management is limited to System Admins ([PRD-006](prds/PRD-006-system-admin-manages-accounts.md)). All signed-in users can read assets ([PRD-002](prds/PRD-002-single-agency-data-visibility.md)).
- Role and status checks are enforced by the API on every request ([TDR-019](tdrs/TDR-019-nestjs-guards-roles.md)); the database does not use row-level security.
- Image objects live in object storage; their access policy (public URL vs signed URL) is deferred ([TDR-022](tdrs/TDR-022-object-storage-images.md)).
- No secrets are stored in the database.

## Migrations and seed data

- Migrations are TypeORM migrations ([TDR-014](tdrs/TDR-014-typeorm-migrations.md)). Required extensions: `postgis` ([TDR-013](tdrs/TDR-013-postgresql-postgis.md)) and `pg_trgm` ([DB-011](#db-011)).
- UUID v7 values are generated by the API, or by `uuidv7()` when the managed PostgreSQL version supports it ([DB-002](#db-002)).
- The first System Admin is created by a one-time setup script that reads the email and password from environment variables; no account data is committed in a migration ([DB-016](#db-016)).
- Roles, statuses, and languages are enum or check values, not seed rows.
- No SQL, migration, or seed files are written by this design file.

## Decision log

| ID | Decision (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="db-001"></a>DB-001 | Five tables: `users`, `refresh_tokens`, `categories`, `assets`, `asset_number_counters` | Derived from PRDs and TDRs; no options were offered | Approved | Derived | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [PRD-010](prds/PRD-010-category-fields.md), [PRD-013](prds/PRD-013-asset-fields.md), [TDR-013](tdrs/TDR-013-postgresql-postgis.md), [TDR-015](tdrs/TDR-015-year-based-asset-number.md), [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) | 2026-12-10 |
| <a id="db-002"></a>DB-002 | Primary keys are UUID v7 | Open | Approved | A ⭐✅ UUID v7; B UUID v4; C bigint identity; D Not decided yet | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [TDR-001](tdrs/TDR-001-reuse-current-stack.md) | 2026-12-10 |
| <a id="db-003"></a>DB-003 | Email is unique and case-sensitive via `COLLATE "C"` | Derived from [PRD-007](prds/PRD-007-account-email-uniqueness.md); no options were offered | Approved | Derived | [PRD-007](prds/PRD-007-account-email-uniqueness.md) | 2026-12-10 |
| <a id="db-004"></a>DB-004 | Category name is unique and case-sensitive via `COLLATE "C"` | Derived from [PRD-011](prds/PRD-011-category-name-uniqueness.md); no options were offered | Approved | Derived | [PRD-011](prds/PRD-011-category-name-uniqueness.md) | 2026-12-10 |
| <a id="db-005"></a>DB-005 | Roles and statuses are PostgreSQL enum types | Open | Approved | A ⭐✅ PostgreSQL ENUM; B text + CHECK; C lookup tables; D Not decided yet | [PRD-001](prds/PRD-001-user-roles-and-permissions.md), [PRD-015](prds/PRD-015-asset-statuses.md) | 2026-12-10 |
| <a id="db-006"></a>DB-006 | Asset numbers use a per-year counter transaction and gaps are allowed | Derived from [TDR-015](tdrs/TDR-015-year-based-asset-number.md); gap handling was chosen | Approved | A ⭐✅ Allow gaps; B Gapless; C Not decided yet | [PRD-014](prds/PRD-014-auto-generated-asset-number.md), [TDR-015](tdrs/TDR-015-year-based-asset-number.md) | 2026-12-10 |
| <a id="db-007"></a>DB-007 | A category cannot be deleted while assets reference it | Derived from [PRD-012](prds/PRD-012-category-deletion-guard.md); no options were offered | Approved | Derived | [PRD-012](prds/PRD-012-category-deletion-guard.md) | 2026-12-10 |
| <a id="db-008"></a>DB-008 | Location is a required `geography(Point,4326)` with a GIST index | Derived from [PRD-016](prds/PRD-016-required-asset-location.md) and [TDR-013](tdrs/TDR-013-postgresql-postgis.md); no options were offered | Approved | Derived | [PRD-016](prds/PRD-016-required-asset-location.md), [PRD-020](prds/PRD-020-map-display-and-status-distinction.md), [PRD-023](prds/PRD-023-proximity-duplicate-warning.md), [TDR-013](tdrs/TDR-013-postgresql-postgis.md) | 2026-12-10 |
| <a id="db-009"></a>DB-009 | An asset stores at most one optional `image_key` | Derived from [PRD-017](prds/PRD-017-one-optional-asset-image.md) and [TDR-022](tdrs/TDR-022-object-storage-images.md); no options were offered | Approved | Derived | [PRD-017](prds/PRD-017-one-optional-asset-image.md), [TDR-022](tdrs/TDR-022-object-storage-images.md) | 2026-12-10 |
| <a id="db-010"></a>DB-010 | Timestamps are UTC `timestamptz`; no audit history or soft delete | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [PRD-018](prds/PRD-018-automatic-registration-date.md), [PRD-019](prds/PRD-019-permanent-asset-deletion.md), [TDR-014](tdrs/TDR-014-typeorm-migrations.md) | 2026-12-10 |
| <a id="db-011"></a>DB-011 | Name and number search uses `pg_trgm` GIN indexes | Open | Approved | A ⭐✅ pg_trgm GIN; B simple `ILIKE`; C full-text search; D Not decided yet | [PRD-022](prds/PRD-022-search-and-filter.md), [TDR-016](tdrs/TDR-016-server-side-pagination.md) | 2026-12-10 |
| <a id="db-012"></a>DB-012 | Assets are paginated with `page`/`limit` and a total count | Derived from [PRD-022](prds/PRD-022-search-and-filter.md) and [TDR-016](tdrs/TDR-016-server-side-pagination.md); no options were offered | Approved | Derived | [PRD-022](prds/PRD-022-search-and-filter.md), [TDR-016](tdrs/TDR-016-server-side-pagination.md) | 2026-12-10 |
| <a id="db-013"></a>DB-013 | Dashboard totals are computed on read with `GROUP BY` | Derived from [PRD-024](prds/PRD-024-dashboard-indicators.md); no options were offered | Approved | Derived | [PRD-024](prds/PRD-024-dashboard-indicators.md) | 2026-12-10 |
| <a id="db-014"></a>DB-014 | Asset deletion is a hard delete with no restore | Derived from [PRD-019](prds/PRD-019-permanent-asset-deletion.md); no options were offered | Approved | Derived | [PRD-019](prds/PRD-019-permanent-asset-deletion.md) | 2026-12-10 |
| <a id="db-015"></a>DB-015 | Refresh tokens rotate; reusing a revoked token revokes its family | Derived from [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md); reuse handling was chosen | Approved | A ⭐✅ Revoke the family; B revoke the token only; C no detection; D Not decided yet | [PRD-009](prds/PRD-009-deactivated-account-loses-access.md), [TDR-017](tdrs/TDR-017-access-refresh-jwt-cookies.md) | 2026-12-10 |
| <a id="db-016"></a>DB-016 | The first System Admin is seeded from environment variables | Open | Approved | A ⭐✅ Environment-variable seed; B migration seed; C manual SQL; D Not decided yet | [PRD-006](prds/PRD-006-system-admin-manages-accounts.md), [TDR-014](tdrs/TDR-014-typeorm-migrations.md) | 2026-12-10 |
| <a id="db-017"></a>DB-017 | Text limits and nullable optional fields follow the values in this file | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [PRD-010](prds/PRD-010-category-fields.md), [PRD-013](prds/PRD-013-asset-fields.md), [PRD-017](prds/PRD-017-one-optional-asset-image.md) | 2026-12-10 |
| <a id="db-018"></a>DB-018 | The interface language is stored per account (`ar` default, `en` switch) | Derived from [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md); no options were offered | Approved | [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md) | [PRD-003](prds/PRD-003-arabic-default-bilingual-interface.md) | 2026-12-10 |

## Not approved (pending)

None. Every decision in this file is Approved, and none is Blocked.
