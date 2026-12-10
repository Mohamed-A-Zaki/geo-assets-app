# TASK-007: Bootstrap the React web app with providers, routing, HTTP client, and UI store

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md)
- **Blocked by:** None
- **Sources:** [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [TDR-021](../tdrs/TDR-021-design-system-integration.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-004](../ARCHITECTURE.md#arch-004), [ARCH-022](../ARCHITECTURE.md#arch-022), [ARCH-009](../ARCHITECTURE.md#arch-009), [ARCH-018](../ARCHITECTURE.md#arch-018)
- **Touches:** `apps/web/index.html`, `apps/web/src/main.tsx`, `apps/web/src/app/`, `apps/web/src/shared/api/`, `apps/web/src/shared/stores/ui-store.ts`
- **Thread:** None
- **Issue:** [#19](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/19)

## What
Create the runnable React app shell with Mantine/RTL/Query/Notifications providers, routing, a typed HTTP client, and the global UI store.

**Out of scope:** the registration feature page ([TASK-012](TASK-012-registration-page.md)); auth guards and token storage ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)).

## Why
[TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md) fixes React + Vite, [TDR-021](../tdrs/TDR-021-design-system-integration.md) Mantine + Tailwind, [TDR-004](../tdrs/TDR-004-state-management.md) TanStack Query + Zustand, and [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) routing and notifications. [ARCH-009](../ARCHITECTURE.md#arch-009) and [ARCH-018](../ARCHITECTURE.md#arch-018) place providers, routing, and the HTTP client in `app/` and `shared/`.

## How
1. Create the Vite React-TS app entry (`index.html`, `src/main.tsx`) and `src/app/app.tsx` composition root.
2. Wrap the app with `MantineProvider` (theme from `@geo/design-system`), RTL `DirectionProvider`, `QueryClientProvider`, and `Notifications`.
3. Add routing with a `/` redirect and a `/register` placeholder route owned by the feature folder ([ARCH-009](../ARCHITECTURE.md#arch-009)).
4. Create `shared/api/http-client.ts` that calls the API, unwraps the [TDR-018](../tdrs/TDR-018-api-response-format.md) envelope, and throws a typed error carrying field errors.
5. Create `shared/stores/ui-store.ts` (Zustand) for global UI state such as the notifications/modal flags; keep server state in TanStack Query.
6. Add `app/app-shell.tsx` for the shared layout and confirm the placeholder route renders in RTL.

## Acceptance criteria
- **Given** the dev server runs, **When** the user visits `/register`, **Then** the shell renders with RTL direction and Mantine styling.
- **Given** the API returns an error envelope, **When** the HTTP client handles it, **Then** it throws a typed error exposing the field errors.
- **Given** the UI store value changes, **When** a consumer reads it, **Then** the consumer re-renders without prop drilling.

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
- **Result:** Done (Vite app renders `/register` in RTL with Mantine; the typed HTTP client and UI store are verified)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/web/index.html` | Created | Vite entry with `lang="ar"` and `dir="rtl"`. |
| `apps/web/vite.config.ts` | Created | React + Tailwind plugins, `@/` alias, root `.env` directory, dev/preview ports. |
| `apps/web/src/main.tsx` | Created | React root, design-system global CSS, notifications CSS. |
| `apps/web/src/vite-env.d.ts` | Created | Vite client types and `VITE_API_URL`. |
| `apps/web/src/app/app.tsx` | Created | Composition root. |
| `apps/web/src/app/providers.tsx` | Created | Mantine, RTL direction, Query, and Notifications providers. |
| `apps/web/src/app/router.tsx` | Created | `/` redirect and `/register` route. |
| `apps/web/src/app/app-shell.tsx` | Created | Shared AppShell with header, start-side navbar, skip link, and outlet. |
| `apps/web/src/shared/api/query-client.ts` | Created | TanStack Query client defaults. |
| `apps/web/src/shared/api/http-client.ts` | Created | Typed envelope client and `ApiClientError` with field errors. |
| `apps/web/src/shared/stores/ui-store.ts` | Created | Zustand sidebar/modal UI state. |
| `apps/web/src/features/organizations/pages/register-page.tsx` | Created | Placeholder registration page for the route (replaced in [TASK-012](TASK-012-registration-page.md)). |
| `apps/web/src/index.ts` | Deleted | Removed the pre-bootstrap placeholder entry. |
| `apps/web/package.json` | Modified | React/Vite/Mantine/Router/Query/Zustand deps and `dev`/`build`/`preview` scripts. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given the dev server runs, When the user visits `/register`, Then the shell renders with RTL direction and Mantine styling | Ran `npm run dev -w @geo/web`; headless Chrome DOM at both the local dev server and the Docker `web` container showed `<html lang="ar" dir="rtl" data-mantine-color-scheme="light">`, the Arabic page title, navigation landmark, `aria-current="page"`, and the skip link; `/` redirected to `/register`. | Pass |
| 2 | Given the API returns an error envelope, When the HTTP client handles it, Then it throws a typed error exposing the field errors | Temporary `tsx` check with a stub `fetch` returning a `400` error envelope: the client threw `ApiClientError` with `status=400`, `code=VALIDATION_ERROR`, and `fieldErrors.contactEmail`; a `{ data }` envelope unwrapped correctly. Temporary file removed. | Pass |
| 3 | Given the UI store value changes, When a consumer reads it, Then the consumer re-renders without prop drilling | A store subscriber received the `sidebarOpened` change after `toggleSidebar()`; the AppShell reads the same selector without props; modal open/close state also updated. | Pass |

Commands run: `npm run typecheck -w @geo/web`, `npm run lint -w @geo/web`, `npm run build -w @geo/web` (Vite build passed with a >500 kB chunk warning), `npm run dev -w @geo/web`, headless Chrome DOM checks, a temporary HTTP-client/store script, and the full Docker Compose stack checks. All passed.

### Deviations
- The placeholder page is imported directly from `features/organizations/pages/` because the current `eslint-plugin-boundaries` policy also blocks same-feature imports through a feature `index.ts`; the public feature barrel is deferred to [TASK-012](TASK-012-registration-page.md).
- Vite reports a >500 kB main chunk; code splitting is a follow-up, not required by this task.

### Follow-ups
- The design system is reworked after this task by [TASK-003](TASK-003-design-system-foundation.md), which now owns the provider/stylesheet and Tajawal wiring; this task no longer depends on the old design-system implementation.
- Replace the placeholder with the real registration page and add the feature public barrel in [TASK-012](TASK-012-registration-page.md); consider a config fix so same-feature imports through the barrel are allowed.
- Add client tests and route/store tests in [TASK-008](TASK-008-testing-setup.md).
- Add bundle code splitting when more feature routes land.
