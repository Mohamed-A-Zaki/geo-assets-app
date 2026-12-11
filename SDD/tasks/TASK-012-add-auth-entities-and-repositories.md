# TASK-012: Add auth entities and repositories

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md)
- **Blocked by:** None
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-007](../prds/PRD-007-account-email-uniqueness.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-014](../tdrs/TDR-014-typeorm-migrations.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-018](../tdrs/TDR-018-argon2id-password-hashing.md), [TDR-025](../tdrs/TDR-025-backend-testing.md), [DB-001](../DATABASE.md#db-001), [DB-002](../DATABASE.md#db-002), [DB-003](../DATABASE.md#db-003), [DB-005](../DATABASE.md#db-005), [DB-010](../DATABASE.md#db-010), [DB-015](../DATABASE.md#db-015), [DB-017](../DATABASE.md#db-017), [DB-018](../DATABASE.md#db-018), [ARCH-013](../ARCHITECTURE.md#arch-013), [ARCH-016](../ARCHITECTURE.md#arch-016), [ARCH-017](../ARCHITECTURE.md#arch-017), [ARCH-018](../ARCHITECTURE.md#arch-018), [ARCH-021](../ARCHITECTURE.md#arch-021)
- **Touches:** apps/api/src/modules/auth/entities/user.entity.ts, apps/api/src/modules/auth/entities/refresh-token.entity.ts, apps/api/src/modules/auth/user.repository.ts, apps/api/src/modules/auth/refresh-token.repository.ts, apps/api/src/modules/auth/auth.module.ts, apps/api/src/modules/auth/index.ts, apps/api/src/app.module.ts, apps/api/package.json
- **Thread:** None
- **Issue:** [#51](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/51)

## What
Map the `users` and `refresh_tokens` tables to TypeORM entities and repositories owned by a minimal auth module.

**Out of scope:** The schema migration itself ([TASK-005](TASK-005-add-authentication-database-migration.md)); password hashing, tokens, and session endpoints ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)); account endpoints ([TASK-015](TASK-015-add-account-management-endpoints.md)); guards ([TASK-014](TASK-014-add-jwt-auth-and-roles-guards.md)); and the seed ([TASK-016](TASK-016-add-first-admin-seed.md)).

## Why
[DB-001](../DATABASE.md#db-001) and [DB-015](../DATABASE.md#db-015) define the `users` and `refresh_tokens` tables, and [TDR-014](../tdrs/TDR-014-typeorm-migrations.md) maps entities to that schema. [ARCH-017](../ARCHITECTURE.md#arch-017) and [ARCH-018](../ARCHITECTURE.md#arch-018) place entities and repositories per module, while [ARCH-013](../ARCHITECTURE.md#arch-013) keeps them owned by auth. Without this task the session and account services would have no typed data access.

## How
1. Add the `uuid` package (v7 support) to `apps/api/package.json`; [DB-002](../DATABASE.md#db-002) requires application-generated UUID v7 keys. Add a `generateUuidV7()` helper under `apps/api/src/modules/auth/entities/uuid.ts` that calls `uuid`'s `v7()`.
2. Create `apps/api/src/modules/auth/entities/user.entity.ts` with `@Entity({ name: 'users' })`: `id` uuid primary key assigned via `generateUuidV7()` on insert ([DB-002](../DATABASE.md#db-002)); `email` text with `select` enabled and no column redefinition of the `COLLATE "C"` unique index owned by the migration ([DB-003](../DATABASE.md#db-003)); `passwordHash` as `password_hash text` with `select: false`; `role` as the `user_role` enum (`UserRole` from `@geo/shared-types`, enum name `user_role`, [DB-005](../DATABASE.md#db-005)); `status` as the `user_status` enum default `active` ([DB-005](../DATABASE.md#db-005)); `language` `varchar(2)` default `ar` with a check for `ar`/`en` matching [DB-018](../DATABASE.md#db-018); `createdAt` and `updatedAt` as `timestamptz` ([DB-010](../DATABASE.md#db-010)).
3. Create `apps/api/src/modules/auth/entities/refresh-token.entity.ts` with `@Entity({ name: 'refresh_tokens' })`: `id` uuid primary key (v7), `userId` mapped to `user_id` with a many-to-one relation to `User` `ON DELETE CASCADE`, `tokenHash` (`token_hash text`, unique index from the migration), `familyId` (`family_id uuid`), `replacedById` (`replaced_by_id uuid NULL`) with a self-referencing many-to-one relation `ON DELETE SET NULL`, `expiresAt` and `revokedAt` (`timestamptz`, `revoked_at` nullable), and `createdAt` ([DB-015](../DATABASE.md#db-015), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)).
4. Create `apps/api/src/modules/auth/user.repository.ts` as an `@Injectable()` wrapper around TypeORM's `Repository<User>` with methods `findById`, `findByEmail` (exact, case-sensitive lookup matching [DB-003](../DATABASE.md#db-003)), `findByEmailWithPassword` (adds `password_hash` via `addSelect`), `list({ page, limit, status })` returning rows and total in [TDR-016](../tdrs/TDR-016-server-side-pagination.md) order (`created_at ASC` or an explicit stable order), `create`, and `save`. Follow the per-module repository anatomy in [ARCH-018](../ARCHITECTURE.md#arch-018).
5. Create `apps/api/src/modules/auth/refresh-token.repository.ts` with `create`, `findByHash`, `findById`, `revoke(id, at)`, and `revokeFamily(familyId, at)`; hashing stays out of the repository ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)).
6. Create `apps/api/src/modules/auth/auth.module.ts` with `TypeOrmModule.forFeature([User, RefreshToken])` and the two repository providers, and export the module and repositories from `apps/api/src/modules/auth/index.ts` ([ARCH-012](../ARCHITECTURE.md#arch-012)).
7. Register `AuthModule` in `apps/api/src/app.module.ts` imports so `autoLoadEntities` picks up the entities.
8. Add tests covering the entity metadata against the [DB-001](../DATABASE.md#db-001)/[DB-015](../DATABASE.md#db-015) column names, UUID v7 format, and the case-sensitive `findByEmail` behavior; run `npm run typecheck` and `npm test -w @geo/api`.

## Acceptance criteria
- **Given** the TypeORM metadata for the auth module, **When** it is read, **Then** `User` maps to `users` and `RefreshToken` maps to `refresh_tokens` with the column and relation names in [DB-001](../DATABASE.md#db-001) and [DB-015](../DATABASE.md#db-015).
- **Given** a new `User` without an `id`, **When** it is persisted, **Then** its `id` matches the UUID v7 format (`xxxxxxxx-xxxx-7xxx-yxxx-xxxxxxxxxxxx`) per [DB-002](../DATABASE.md#db-002).
- **Given** two users whose emails differ only by letter case, **When** `findByEmail` looks up the exact stored value, **Then** only the exactly matching row is returned ([DB-003](../DATABASE.md#db-003)).
- **Given** a stored refresh token, **When** `revokeFamily` is called, **Then** every token with that `family_id` is revoked ([DB-015](../DATABASE.md#db-015)).
- **Given** the workspace, **When** `npm run typecheck` and `npm test -w @geo/api` run, **Then** both pass.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered. The UUID v7 generator library (`uuid` v7) is an implementation detail forced by [DB-002](../DATABASE.md#db-002).

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/api/src/modules/auth/entities/uuid.ts` | Created | `generateUuidV7()` wraps `uuid`'s `v7()` (How 1, [DB-002](../DATABASE.md#db-002)) |
| `apps/api/src/modules/auth/entities/user.entity.ts` | Created | `User` mapped to `users`, with a `@BeforeInsert` UUID v7 id and the language check (How 2) |
| `apps/api/src/modules/auth/entities/refresh-token.entity.ts` | Created | `RefreshToken` mapped to `refresh_tokens` with the cascade user relation and self-referencing `replacedBy` (How 3) |
| `apps/api/src/modules/auth/user.repository.ts` | Created | Exact `findByEmail`, password-adding lookup, paginated `list`, `create`, and `save` (How 4) |
| `apps/api/src/modules/auth/refresh-token.repository.ts` | Created | `create`, `findByHash`, `findById`, `revoke`, and `revokeFamily` (How 5) |
| `apps/api/src/modules/auth/auth.module.ts` | Created | `TypeOrmModule.forFeature([User, RefreshToken])` plus the two repository providers (How 6) |
| `apps/api/src/modules/auth/index.ts` | Created | Public entry exporting `AuthModule` and the repositories (How 6, [ARCH-012](../ARCHITECTURE.md#arch-012)) |
| `apps/api/src/app.module.ts` | Updated | Registers `AuthModule` so `autoLoadEntities` picks up the entities (How 7) |
| `apps/api/package.json` | Updated | Adds `uuid` (v7) for application-generated keys (How 1) |
| `apps/api/src/modules/auth/auth-repositories.test.ts` | Created | Metadata, UUID v7, exact email lookup, and `revokeFamily` tests (How 8) |
| `package-lock.json` | Updated | Lockfile for the new `uuid` dependency |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | `User` and `RefreshToken` map to `users`/`refresh_tokens` with the [DB-001](../DATABASE.md#db-001)/[DB-015](../DATABASE.md#db-015) column and relation names | `auth-repositories.test.ts > auth entity metadata` (both metadata tests) | Pass |
| 2 | A new `User` without an `id` persists with a UUID v7 | Live check: saved user id `01a26346-f876-723a-8015-6b4610dac1f9` matched the v7 regex; unit test also checks the generator | Pass |
| 3 | Two emails differing only by case are looked up exactly | Live check: `findByEmail('Mixed@Example.com')` and `findByEmail('mixed@example.com')` returned their own rows; unit test asserts the email is not normalized | Pass |
| 4 | `revokeFamily` revokes every token with the same `family_id` | Live check: both tokens in the family had `revokedAt` set; unit test asserts the `update` filter | Pass |
| 5 | `npm run typecheck` and `npm test -w @geo/api` pass | Root `npm run typecheck` → 4/4; `npm test -w @geo/api` → 4 files / 11 tests; `npm run lint` → 5/5 | Pass |

Also: `npm run build -w @geo/api` passes, and booting the compiled API against a throwaway PostGIS database returned `GET /api/v1/health` → `200 {"data":{"status":"ok"}}`, confirming `AuthModule` wiring.

Commands run: `npm run typecheck`, `npm run lint`, `npm run build -w @geo/api`, `npm test -w @geo/api`, plus a temporary live script against a throwaway `postgis/postgis:17-3.7` container on port 55432 (removed afterwards).

### Deviations
- The task was moved from `Blocked` to `Ready` first because both dependencies ([TASK-005](TASK-005-add-authentication-database-migration.md), [TASK-011](TASK-011-add-shared-auth-and-account-types.md)) were Done.
- Added `apps/api/src/modules/auth/auth-repositories.test.ts`, which was not listed in `Touches`, because How 8 requires tests.
- `uuid` also updates the root `package-lock.json`; `npm install` reports two pre-existing high-severity advisories in the `@nestjs/cli`→`minimatch` dev chain, unrelated to this task.
- The live database checks used a throwaway `postgis/postgis:17-3.7` container; it and its volume were removed.

### Follow-ups
- [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-015](TASK-015-add-account-management-endpoints.md), and [TASK-016](TASK-016-add-first-admin-seed.md) consume these repositories; the seed can use `generateUuidV7()`/`User`.
- [TASK-009](TASK-009-add-api-test-database.md) adds the shared test database for repeatable integration tests; the current tests are metadata/mock-based plus this manual live check.
