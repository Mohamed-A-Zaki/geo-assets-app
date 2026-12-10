# TDR-007: Use Mantine Form and Mantine Notifications for forms and feedback

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-005](../prds/PRD-005-email-password-sign-in-out.md), [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-013](../prds/PRD-013-asset-fields.md), [TDR-005](TDR-005-mantine-tailwind-ui.md)

## Context
The app has several forms (sign-in, account create/edit, category create/edit, asset create/edit) and needs inline validation plus success and error feedback. The UI already uses Mantine.

## Options offered and your choice
**Assumption:** Mantine Form + Mantine Notifications is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use Mantine Form for client-side form state and field validation, and Mantine Notifications for success and error toasts. The server remains the source of truth for validation and returns field errors that the form displays.

## Options considered
### Option A: Mantine Form + Notifications (chosen)
- Pros: consistent with the UI library; minimal setup; existing code.
- Cons: less ecosystem tooling than dedicated form libraries.
### Option B: React Hook Form
- Pros: popular and flexible.
- Cons: another styling integration layer with Mantine.
### Option C: Formik
- Pros: mature.
- Cons: slower updates and more boilerplate.

## Consequences
- Positive: consistent form behavior and feedback.
- Negative / trade-offs we accept: server error mapping must be kept in sync with field names.
- Follow-ups: none.

## Verification
Each form shows field-level errors and a success or error notification, including server-side validation failures.

## Revisit when
Form requirements outgrow Mantine Form or a shared form abstraction is needed.
