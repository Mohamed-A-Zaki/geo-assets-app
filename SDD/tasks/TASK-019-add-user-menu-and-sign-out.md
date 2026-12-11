# TASK-019: Add the user menu and sign-out

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)
- **Blocked by:** None
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-009](../prds/PRD-009-deactivated-account-loses-access.md), [TDR-004](../tdrs/TDR-004-react-vite-spa.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [ARCH-015](../ARCHITECTURE.md#arch-015)
- **Touches:** apps/web/src/features/auth/components/user-menu.tsx, apps/web/src/app/app-shell.tsx, apps/web/src/features/auth/index.ts, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/src/features/auth/__tests__/user-menu.test.tsx
- **Thread:** None
- **Issue:** [#58](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/58)

## What
Add a user menu to the application shell that shows the signed-in account and provides sign-out.

**Out of scope:** The sign-in page and route ([TASK-018](TASK-018-build-sign-in-page.md)); account management ([TASK-020](TASK-020-build-account-management-page.md)); and language switching, which the shell already provides from [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md).

## Why
[PRD-005](../prds/PRD-005-email-password-sign-in-out.md) requires the user to sign out and return to the sign-in screen. [ARCH-015](../ARCHITECTURE.md#arch-015) keeps the user menu inside the auth feature while the rebuilt shell from [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) hosts it, and [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) requires all shell controls to be localized and RTL-aware.

## How
1. Create `components/user-menu.tsx` reading the session user from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md); show the account email and its localized role label (`system_admin` / `viewer`) in a header menu, with a sign-out item.
2. Sign-out calls the `signOut` action from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), which revokes the refresh token at `POST /api/v1/auth/sign-out` ([TDR-017](../tdrs/TDR-017-access-refresh-jwt-cookies.md)); on success clear the store and navigate to `/sign-in` ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
3. On a failed sign-out request, keep the session and show a retry error rather than leaving a half-signed-out state where the cookie was not cleared.
4. Place the menu in the foreground header of `app/app-shell.tsx` from [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md), using logical spacing so it mirrors in RTL; make it keyboard reachable with a visible focus ring.
5. Add Arabic and English strings for the menu, role labels, and sign-out to `locales/ar.json` and `locales/en.json`.
6. Add tests: the menu shows the current email and localized role; sign-out success clears the session and redirects to `/sign-in`; a failed sign-out keeps the session and shows an error; the menu is keyboard operable. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).

## Acceptance criteria
- **Given** a signed-in System Admin, **When** the shell renders, **Then** the user menu shows the account email and the localized "System Admin" role ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
- **Given** a signed-in Viewer, **Then** the menu shows the localized "Viewer" role and no account-management controls appear from this menu ([PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** an authenticated user, **When** they choose sign-out and the request succeeds, **Then** the client session is cleared, the refresh token is revoked by the server, and they are sent to `/sign-in` ([PRD-005](../prds/PRD-005-email-password-sign-in-out.md)).
- **Given** the sign-out request fails, **Then** an error is shown and the session stays active so sign-out can be retried.
- **Given** Arabic and English locales, **Then** menu labels are translated and the layout mirrors in RTL.
- **Given** keyboard use, **Then** the menu can be opened, navigated, and activated without a mouse.

## Blockers
- [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) and [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) must be Done.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-11
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/web/src/features/auth/components/user-menu.tsx | Created | Header user menu showing email and localized role, with sign-out and retry error (How step 1-3) |
| apps/web/src/app/app-shell.tsx | Modified | Mounts `UserMenu` in the header control group (How step 4) |
| apps/web/src/features/auth/index.ts | Modified | Re-exports `UserMenu` (How step 4) |
| apps/web/src/shared/i18n/locales/ar.json | Modified | Arabic menu, role, and sign-out strings (How step 5) |
| apps/web/src/shared/i18n/locales/en.json | Modified | English menu, role, and sign-out strings (How step 5) |
| apps/web/src/features/auth/__tests__/user-menu.test.tsx | Created | Role labels, sign-out success/failure, English, and keyboard tests (How step 6) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Signed-in System Admin sees email and localized "System Admin" role | `user-menu.test.tsx > shows the signed-in email and localized System Admin role` | Pass |
| 2 | Signed-in Viewer sees localized "Viewer" and no account-management controls | `user-menu.test.tsx > shows the localized Viewer role and no account-management controls` | Pass |
| 3 | Successful sign-out clears session, revokes token server-side, redirects to `/sign-in` | `user-menu.test.tsx > clears the session and redirects to sign-in after a successful sign-out` (asserts `signOut` called once and store cleared) | Pass |
| 4 | Failed sign-out shows an error and keeps the session | `user-menu.test.tsx > keeps the session and shows a retry error when sign-out fails` | Pass |
| 5 | Menu labels translated; layout mirrors in RTL | `user-menu.test.tsx > translates the menu labels in English` plus Mantine `DirectionProvider` from [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) driven by `dir` | Pass |
| 6 | Keyboard: open, navigate, and activate sign-out | `user-menu.test.tsx > opens, navigates, and activates the sign-out item with the keyboard` | Pass |

Commands run: `npm run typecheck` (root, 4/4 tasks), `npm run lint` (root, 5/5 tasks), `npm test -w @geo/web` (10 files / 49 tests), and `npm run build -w @geo/web` (passed; Vite reported the existing chunk-size warning).

### Deviations
- The test harness renders the menu with `MantineProvider env="test"` so Mantine's portal dropdown is visible synchronously in jsdom; production behavior is unchanged.

### Follow-ups
None.
