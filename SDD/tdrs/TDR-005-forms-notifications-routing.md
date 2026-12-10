# TDR-005: Use React Router, Mantine Form, and Mantine Notifications for app plumbing

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-002](TDR-002-frontend-framework-and-build.md), [TDR-021](TDR-021-design-system-integration.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md)

## Context
The web app needs client-side routing with protected routes, forms with client-side validation, and user-facing success/error notifications. The spec fixes React Router for navigation, `@mantine/form` for forms, and `@mantine/notifications` for notifications. This decision records these three pieces of app plumbing, which work together in the React app shell.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use React Router for client-side navigation and route protection, `@mantine/form` (9.x) for form state and client-side validation, and `@mantine/notifications` (9.x) for success, error, and warning messages. Frontend validation improves UX but never replaces backend validation. Notifications CSS is imported after the preset per the integration rules.

## Options considered
### Option A: React Router + Mantine Form + Mantine Notifications (chosen)
- Pros: one coherent Mantine-based stack, accessible components, less custom code; matches the spec.
- Cons: tightly coupled to Mantine conventions.
### Option B: TanStack Router + React Hook Form + a toast library
- Pros: powerful typing and form performance.
- Cons: more libraries and a different pattern than the spec. Why not: the spec fixes React Router and the Mantine packages.
### Option C: Hand-rolled routing, forms, and toasts
- Pros: no dependencies.
- Cons: high effort and easy accessibility mistakes. Why not: reinvents solved problems.

## Consequences
- Positive: consistent forms and notifications, protected routing, less custom UI code.
- Negative / trade-offs we accept: client validation must mirror backend rules without duplicating business logic.
- Follow-ups: route guard tied to auth state; shared validation rules kept in sync with backend DTOs.

## Verification
Protected routes redirect unauthenticated users; a form shows field errors via `@mantine/form`; a success or error action shows a notification.

## Revisit when
Routing or form needs exceed these libraries, or a Mantine major upgrade changes their APIs.
