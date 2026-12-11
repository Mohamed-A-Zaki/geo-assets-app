# TASK-021: Persist the account language preference

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-authentication-and-roles.md)
- **Kind:** Build
- **Depends on:** [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)
- **Blocked by:** None
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [DB-018](../DATABASE.md#db-018), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/auth/api/use-account-language.ts, apps/web/src/features/auth/index.ts, apps/web/src/app/app-shell.tsx, apps/web/src/features/auth/__tests__/account-language.test.tsx
- **Thread:** None
- **Issue:** [#60](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/60)

## What
Persist a signed-in user's language choice to their account and apply the stored language when the session is restored.

**Out of scope:** The backend language column and endpoint ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)); the signed-out local language preference and document direction ([TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)); and translating feature copy (each feature's tasks).

## Why
[PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) requires Arabic by default with English available, and [DB-018](../DATABASE.md#db-018) stores a language preference per account so it follows the user across devices. [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) only keeps the switch in the browser before sign-in; this task completes [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) by syncing the choice to `users.language` through `PATCH /api/v1/auth/me` ([ARCH-026](../ARCHITECTURE.md#arch-026)).

## How
1. Create `features/auth/api/use-account-language.ts` exposing `setLanguage(language)`: apply `i18n.changeLanguage` and the [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) local persistence immediately, then, when the session is authenticated, call `updateLanguage` from [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md) against `PATCH /auth/me` ([TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md)); on success store the returned user language, on failure revert the language and surface an error notification.
2. In the same hook, apply the account's stored language once the session user is available: if `user.language` differs from `i18n.language`, change language and direction without re-posting ([TDR-008](../tdrs/TDR-008-i18next-rtl.md), [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
3. Make no `PATCH` request for an anonymous visitor; the switch stays local as in [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), and the sign-in page keeps the local preference until the account loads.
4. Replace the language menu handling in `app/app-shell.tsx` from [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) so it calls `setLanguage` from this hook instead of `i18n.changeLanguage` directly, keeping the existing menu labels and accessibility.
5. Export the hook from `features/auth/index.ts` ([ARCH-010](../ARCHITECTURE.md#arch-010)).
6. Add tests: a signed-in user switching language posts `{ "language": "en" }` and updates `document.dir`; a failed update reverts the language; an anonymous switch sends no request; a restored session with `language: "en"` applies English and LTR. Run `npm run typecheck`, `npm run lint`, and `npm test -w @geo/web` ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).

## Acceptance criteria
- **Given** a signed-in user, **When** they switch to English, **Then** the UI changes immediately, `PATCH /api/v1/auth/me` is sent with `{ "language": "en" }`, and the choice is saved to the account ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [DB-018](../DATABASE.md#db-018)).
- **Given** the language update fails, **Then** the language reverts to the previous value and an error is shown, leaving the stored account value unchanged.
- **Given** an anonymous visitor, **When** they switch language, **Then** no request is sent and the choice stays local ([TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)).
- **Given** a new session for an account stored as English, **When** the session is restored, **Then** the interface becomes English and LTR without an extra write.
- **Given** the account is Arabic, **Then** the interface returns to Arabic and RTL and Arabic remains the default for new accounts ([DB-018](../DATABASE.md#db-018)).
- **Given** the shell language menu, **Then** it still meets the [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) accessibility and RTL requirements.

## Blockers
- [TASK-013](TASK-013-add-session-endpoints-with-jwt-cookies.md), [TASK-017](TASK-017-add-web-auth-session-client-and-route-guard.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md), and [TASK-020](TASK-020-build-account-management-page.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** How should the interface let a signed-in user change their language preference?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Reuse the existing language switcher and persist via `PATCH /api/v1/auth/me` | ✅ | ✅ |
| B | A separate language control inside account settings only | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen; the language update route is `PATCH /api/v1/auth/me`.

## Spec changes
None.
