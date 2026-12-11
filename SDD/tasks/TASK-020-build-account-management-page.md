# TASK-020: Build the account management page

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-015](TASK-015-add-account-management-endpoints.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-019](TASK-019-add-user-menu-and-sign-out.md)
- **Blocked by:** None
- **Sources:** [PRD-001](../prds/PRD-001-user-roles-and-permissions.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-007](../prds/PRD-007-account-email-uniqueness.md), [PRD-008](../prds/PRD-008-password-minimum-length.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md), [TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [DS-018](../design-system/README.md#ds-018), [DS-024](../design-system/README.md#ds-024), [DB-005](../DATABASE.md#db-005), [DB-018](../DATABASE.md#db-018), [ARCH-005](../ARCHITECTURE.md#arch-005), [ARCH-015](../ARCHITECTURE.md#arch-015), [ARCH-031](../ARCHITECTURE.md#arch-031), [ARCH-034](../ARCHITECTURE.md#arch-034)
- **Touches:** apps/web/src/features/auth/pages/accounts-page.tsx, apps/web/src/features/auth/components/account-form-modal.tsx, apps/web/src/features/auth/components/account-status-dialog.tsx, apps/web/src/features/auth/components/require-role.tsx, apps/web/src/features/auth/api/account-api.ts, apps/web/src/features/auth/api/use-accounts.ts, apps/web/src/features/auth/routes.tsx, apps/web/src/features/auth/index.ts, apps/web/src/app/router.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/src/features/auth/__tests__/accounts.test.tsx
- **Thread:** None
- **Issue:** [#59](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/59)

## What
Build the System Admin-only account management screen: a paginated account list, create and edit dialogs, and deactivate/reactivate confirmation.

**Out of scope:** The account endpoints ([TASK-015](TASK-015-add-account-management-endpoints.md)); permanent deletion, password reset, and password changes on edit (not provided by [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md) for this feature); the sign-in page ([TASK-018](TASK-018-build-sign-in-page.md)); and account language switching ([TASK-021](TASK-021-persist-account-language-preference.md)).

## Why
[PRD-006](../prds/PRD-006-system-admin-manages-accounts.md) requires a System Admin to create, edit, deactivate, and reactivate accounts and forbids permanent deletion, and [PRD-001](../prds/PRD-001-user-roles-and-permissions.md) requires a Viewer to see neither management controls nor manage accounts. Account screens live in `features/auth` per [ARCH-005](../ARCHITECTURE.md#arch-005) and [ARCH-006](../ARCHITECTURE.md#arch-006) and use the [TASK-015](TASK-015-add-account-management-endpoints.md) routes.

## How
1. Create `features/auth/api/account-api.ts` calling `GET /users`, `POST /users`, `PATCH /users/:id`, and `PATCH /users/:id/status`; type them with the shared `AccountSummary`, `Paginated`, `CreateAccountRequest`, `UpdateAccountRequest`, and `UpdateAccountStatusRequest` types and read pagination from `meta` ([TDR-016](../tdrs/TDR-016-server-side-pagination.md), [ARCH-034](../ARCHITECTURE.md#arch-034)).
2. Create `features/auth/api/use-accounts.ts` with TanStack Query: a list query keyed by page/limit/status and mutations that invalidate the list after create, edit, and status change ([TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md)).
3. Create `pages/accounts-page.tsx`: a data table with email, localized role, localized status, and row actions, plus server-driven pagination from `meta`, a status filter, an empty state, and a "Create account" button ([TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
4. Create `components/account-form-modal.tsx` in create and edit modes: email and role fields, and a password field only in create mode with a client-side 8-character minimum ([PRD-008](../prds/PRD-008-password-minimum-length.md)). In edit mode show no password field. Map the API's duplicate-email field error onto the email input ([PRD-007](../prds/PRD-007-account-email-uniqueness.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md)). Use Mantine forms and notifications ([TDR-007](../tdrs/TDR-007-mantine-form-notifications.md)).
5. Create `components/account-status-dialog.tsx` with a confirmation for deactivate ("the account loses access and its sessions end immediately") and reactivate ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).
6. Create the `/accounts` route in `features/auth/routes.tsx` and add it to `app/router.tsx` under `RequireAuth`, wrapped in `components/require-role.tsx` for `system_admin`; a Viewer who reaches it sees a "not allowed" state, and the API still enforces 403 ([TDR-019](../tdrs/TDR-019-nestjs-guards-roles.md)).
7. Add an Accounts `NavLink` to the navbar in `app/app-shell.tsx` using `nav.accounts`, rendered only when the session user is a System Admin; add Arabic and English strings for the page, dialogs, and errors to `shared/i18n/locales/ar.json` and `en.json` ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
8. Add RTL Vitest tests: the list renders with pagination, create rejects a 7-character password and accepts 8, the duplicate-email error shows on the email field, a different-case email succeeds, edit has no password field, deactivate/reactivate confirmation updates the status, no delete action exists, and a Viewer has no Accounts nav and is blocked from `/accounts`. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).

## Acceptance criteria
- **Given** a System Admin on `/accounts`, **When** the page loads, **Then** accounts are listed with email, role, and status and paginated with the server `page`, `limit`, `total`, and `totalPages` ([PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [TDR-016](../tdrs/TDR-016-server-side-pagination.md)).
- **Given** the create dialog, **When** a password of 7 characters is entered, **Then** submission is blocked; 8 characters or more succeeds and the account appears in the list ([PRD-008](../prds/PRD-008-password-minimum-length.md)).
- **Given** an existing email, **When** the same email is created, **Then** the email field shows a duplicate error; a different-case spelling is accepted ([PRD-007](../prds/PRD-007-account-email-uniqueness.md)).
- **Given** the edit dialog, **Then** it exposes email and role only, with no password field, and saving updates the row.
- **Given** a deactivate or reactivate action, **When** it is confirmed, **Then** the row status updates and the deactivated account can no longer sign in ([PRD-009](../prds/PRD-009-deactivated-account-loses-access.md)).
- **Given** any account row, **Then** no permanent delete control exists ([PRD-006](../prds/PRD-006-system-admin-manages-accounts.md)).
- **Given** a Viewer, **Then** the Accounts navigation is absent, `/accounts` shows a not-allowed state, and the API returns 403 ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** Arabic and English locales, **Then** all page and dialog strings are translated and the table and layout mirror in RTL.

## Blockers
- [TASK-015](TASK-015-add-account-management-endpoints.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), and [TASK-019](TASK-019-add-user-menu-and-sign-out.md) must be Done.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-11
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/web/src/features/auth/api/account-api.ts | Created | `GET /users`, `POST /users`, `PATCH /users/:id`, and `PATCH /users/:id/status` typed with the shared account contracts, pagination read from `meta` (How step 1) |
| apps/web/src/features/auth/api/use-accounts.ts | Created | List query keyed by page/limit/status and create/edit/status mutations that invalidate the account list (How step 2) |
| apps/web/src/features/auth/pages/accounts-page.tsx | Created | Account table with email, localized role/status, row actions, server pagination, status filter, empty state, and "Create account" (How step 3) |
| apps/web/src/features/auth/components/account-form-modal.tsx | Created | Create/edit dialog with email and role, create-only password with 8-character minimum, and duplicate-email field mapping (How step 4) |
| apps/web/src/features/auth/components/account-status-dialog.tsx | Created | Deactivate/reactivate confirmation describing lost access and ended sessions (How step 5) |
| apps/web/src/features/auth/components/require-role.tsx | Created | Role gate with a not-allowed state for `/accounts` (How step 6) |
| apps/web/src/features/auth/components/accounts-nav-link.tsx | Created | Feature-owned Accounts `NavLink`, rendered only for a System Admin (How step 7; added for the lint boundary, see Deviations) |
| apps/web/src/features/auth/routes.tsx | Modified | Adds `/accounts` and the guarded `accountsRoute` (How step 6) |
| apps/web/src/features/auth/index.ts | Modified | Re-exports the page, route, role gate, and nav link (How step 6) |
| apps/web/src/app/router.tsx | Modified | Mounts `accountsRoute` under the authenticated `AppShellLayout` (How step 6) |
| apps/web/src/app/app-shell.tsx | Modified | Renders `AccountsNavLink` in the navbar; removes the inline admin check (How step 7) |
| apps/web/src/shared/i18n/locales/ar.json | Modified | Arabic page, table, dialog, status, error, and not-allowed strings (How step 7) |
| apps/web/src/shared/i18n/locales/en.json | Modified | English equivalents (How step 7) |
| apps/web/src/features/auth/__tests__/accounts.test.tsx | Created | List/pagination, password length, duplicate email, case-insensitive email, edit without password, deactivate/reactivate, no delete, and role/nav tests (How step 8) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Accounts listed with email, role, and status, paginated from server `page`/`limit`/`total`/`totalPages` | `accounts.test.tsx > lists accounts with localized role and status and server pagination` | Pass |
| 2 | 7-character password blocked; 8 characters succeeds and the account appears | `accounts.test.tsx > blocks a 7-character password and creates the account with 8 characters` | Pass |
| 3 | Duplicate email shows on the email field; a different-case spelling is accepted | `accounts.test.tsx > shows the duplicate-email error on the email field` and `> accepts the same email in a different letter case` | Pass |
| 4 | Edit exposes email and role only, no password field, and saving updates the row | `accounts.test.tsx > edits an account with email and role only, and no password field` | Pass |
| 5 | Confirmed deactivate/reactivate updates the row; deactivated account cannot sign in | `accounts.test.tsx > deactivates an account after confirmation and updates the row` and `> reactivates an account after confirmation and updates the row`; sign-in rejection covered by the [TASK-015](TASK-015-add-account-management-endpoints.md) API tests | Pass |
| 6 | No permanent delete control on any account row | `accounts.test.tsx > offers no delete action for any account` | Pass |
| 7 | Viewer has no Accounts nav, `/accounts` shows not-allowed, API returns 403 | `accounts.test.tsx > hides the Accounts navigation from a Viewer` and `> blocks a Viewer from /accounts with a not-allowed state`; `apps/api/test/accounts.e2e.test.ts` returns 403 for a Viewer | Pass |
| 8 | Arabic and English strings translated; table and layout mirror in RTL | `accounts` blocks added to `ar.json` and `en.json`; `accounts.test.tsx > lists accounts with localized role and status and server pagination` asserts `i18n.dir() === 'rtl'` | Pass |

Commands run: `npm run typecheck` (root, 4/4 tasks), `npm run lint -w @geo/web` (passed; only the existing multiple-tsconfig notice), `npm test -w @geo/web` (11 files / 61 tests), and `npm run build -w @geo/web` (passed; Vite reported the existing chunk-size warning).

### Deviations
- Added `components/accounts-nav-link.tsx`, which was not in `Touches`, so the app shell and the auth tests share one feature-owned nav link; the feature test previously imported `app/app-shell.tsx`, which the `boundaries/dependencies` lint rule forbids.
- Both dialogs set `transitionProps={{ duration: 0 }}` so their content mounts synchronously in jsdom, matching the user menu from [TASK-019](TASK-019-add-user-menu-and-sign-out.md); production behavior is unchanged apart from skipping the open animation.

### Follow-ups
None.
