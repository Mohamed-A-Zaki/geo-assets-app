# TASK-011: Add shared authentication and account API types

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](../prds/PRD-007-account-email-uniqueness.md), [PRD-008](../prds/PRD-008-password-minimum-length.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [DB-002](../DATABASE.md#db-002), [DB-005](../DATABASE.md#db-005), [DB-017](../DATABASE.md#db-017), [DB-018](../DATABASE.md#db-018), [ARCH-036](../ARCHITECTURE.md#arch-036)
- **Touches:** packages/shared-types/src/auth.ts, packages/shared-types/src/index.ts
- **Thread:** None
- **Issue:** [#50](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/50)

## What
Define the shared, hand-written TypeScript contracts for authentication and account management that both the API and the web app consume.

**Out of scope:** NestJS DTO classes with class-validator and Swagger decorators ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-015](TASK-015-add-account-management-endpoints.md)), and HTTP calls or client stores ([TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md)).

## Why
[ARCH-036](../ARCHITECTURE.md#arch-036) keeps the API contract types hand-written in `packages/shared-types`, and the sign-in, session, and account shapes are shared by the SPA and the API ([TDR-010](../tdrs/TDR-010-rest-contract-envelope.md)). Without one shared definition, the web client and the API would each invent the account and session shape and drift from [DB-017](../DATABASE.md#db-017) and [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md).

## How
1. Create `packages/shared-types/src/auth.ts` with these exports:
   - `export type UserRole = 'system_admin' | 'viewer';` ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [DB-005](../DATABASE.md#db-005))
   - `export type UserStatus = 'active' | 'deactivated';` ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [DB-005](../DATABASE.md#db-005))
   - `export type Language = 'ar' | 'en';` ([DB-018](../DATABASE.md#db-018))
   - `export interface AuthUser { id: string; email: string; role: UserRole; status: UserStatus; language: Language; }`
   - `export interface SignInRequest { email: string; password: string; }`
   - `export interface AccountSummary { id: string; email: string; role: UserRole; status: UserStatus; language: Language; }`
   - `export interface CreateAccountRequest { email: string; role: UserRole; password: string; }`
   - `export interface UpdateAccountRequest { email?: string; role?: UserRole; }`
   - `export interface UpdateAccountStatusRequest { status: UserStatus; }`
   - `export interface UpdateLanguageRequest { language: Language; }`
   - `export interface AccountListQuery { page?: number; limit?: number; status?: UserStatus; }` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md))
   - `export interface PageMeta { page: number; limit: number; total: number; totalPages: number; }` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md))
   - `export interface Paginated<T> { data: T[]; meta: PageMeta; }` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md))
2. Re-export everything from `packages/shared-types/src/index.ts` next to the existing envelope types, without changing `ApiSuccess`, `ApiError`, or `ApiResponse`.
3. Keep string limits out of these types; the API DTOs enforce the [DB-017](../DATABASE.md#db-017) lengths.
4. Run `npm run typecheck` and `npm run lint` from the project root.

## Acceptance criteria
- **Given** an import from `@geo/shared-types`, **When** the module loads, **Then** `UserRole`, `UserStatus`, `Language`, `AuthUser`, `SignInRequest`, `AccountSummary`, `CreateAccountRequest`, `UpdateAccountRequest`, `UpdateAccountStatusRequest`, `UpdateLanguageRequest`, `AccountListQuery`, `PageMeta`, and `Paginated<T>` are exported.
- **Given** a variable of type `UserRole`, **When** it is assigned a value other than `'system_admin'` or `'viewer'`, **Then** `npm run typecheck` reports a type error.
- **Given** a variable of type `Language`, **When** it is assigned a value other than `'ar'` or `'en'`, **Then** `npm run typecheck` reports a type error.
- **Given** the existing workspace, **When** `npm run typecheck` runs after the change, **Then** both apps compile and the existing envelope types are unchanged.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `packages/shared-types/src/auth.ts` | Created | Defines `UserRole`, `UserStatus`, `Language`, `AuthUser`, `SignInRequest`, `AccountSummary`, `CreateAccountRequest`, `UpdateAccountRequest`, `UpdateAccountStatusRequest`, `UpdateLanguageRequest`, `AccountListQuery`, `PageMeta`, and `Paginated<T>` (How 1) |
| `packages/shared-types/src/index.ts` | Updated | Re-exports the auth contract from the package root with `export * from './auth.js';`; `ApiSuccess`, `ApiError`, and `ApiResponse` are unchanged (How 2) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | All 13 names are exported from `@geo/shared-types` | Temporary probe importing every name from `./index.js` and assigning valid values typechecked clean (probe removed afterwards) | Pass |
| 2 | A `UserRole` value other than `'system_admin'`/`'viewer'` is a type error | Probe `const badRole: UserRole = 'owner';` → `TS2322: Type '"owner"' is not assignable to type 'UserRole'` | Pass |
| 3 | A `Language` value other than `'ar'`/`'en'` is a type error | Probe `const badLanguage: Language = 'fr';` → `TS2322: Type '"fr"' is not assignable to type 'Language'` | Pass |
| 4 | The whole workspace still compiles and the envelope types are unchanged | `npm run typecheck` → 4/4 packages successful; `npm run lint` → 5/5 packages successful | Pass |

Text limits are not encoded in these types; the API DTOs enforce [DB-017](../DATABASE.md#db-017) (How 3).

### Deviations
- Re-export uses `./auth.js` (not `./auth`) because the API compiles with `moduleResolution: NodeNext`, which requires the explicit extension; the web app's Bundler resolution and Vite accept it too.
- The two temporary probes used for acceptance 1-3 were deleted; no extra files remain.

### Follow-ups
- [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-015](TASK-015-add-account-management-endpoints.md), and [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) consume these types.
- [TASK-022](TASK-022-add-shared-category-api-types.md) depends on this task.
