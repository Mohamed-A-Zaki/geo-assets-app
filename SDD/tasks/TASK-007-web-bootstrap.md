# TASK-007: Bootstrap the React web app with providers, routing, HTTP client, and UI store

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md), [TASK-003](TASK-003-design-system-foundation.md)
- **Blocked by:** None
- **Sources:** [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [TDR-004](../tdrs/TDR-004-state-management.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [ARCH-004](../ARCHITECTURE.md#arch-004), [ARCH-009](../ARCHITECTURE.md#arch-009), [ARCH-018](../ARCHITECTURE.md#arch-018)
- **Touches:** `apps/web/index.html`, `apps/web/src/main.tsx`, `apps/web/src/app/`, `apps/web/src/shared/api/`, `apps/web/src/shared/stores/ui-store.ts`
- **Thread:** None
- **Issue:** [#19](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/19)

## What
Create the runnable React app shell with Mantine/RTL/Query/Notifications providers, routing, a typed HTTP client, and the global UI store.

**Out of scope:** the registration feature page ([TASK-012](TASK-012-registration-page.md)); auth guards and token storage ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)).

## Why
[TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md) fixes React + Vite, [TDR-003](../tdrs/TDR-003-ui-and-styling.md) Mantine, [TDR-004](../tdrs/TDR-004-state-management.md) TanStack Query + Zustand, and [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) routing and notifications. [ARCH-009](../ARCHITECTURE.md#arch-009) and [ARCH-018](../ARCHITECTURE.md#arch-018) place providers, routing, and the HTTP client in `app/` and `shared/`.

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
