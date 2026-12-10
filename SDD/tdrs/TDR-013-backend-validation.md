# TDR-013: Validate backend input with class-validator and a global ValidationPipe

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-007](../prds/PRD-007-organization-name-uniqueness.md), [PRD-008](../prds/PRD-008-organization-contact-email.md), [PRD-009](../prds/PRD-009-user-email-uniqueness.md)

## Context
Registration and every write endpoint must reject invalid or extra fields on the server, because the backend is the final authority and frontend validation is only a UX aid. The spec fixes `class-validator` + `class-transformer` with a global `ValidationPipe`. This decision records backend input validation.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Define DTO classes with `class-validator` rules and use `class-transformer` to convert payloads to DTO instances. Configure a global `ValidationPipe` with `whitelist: true`, `forbidNonWhitelisted: true`, and `transform: true`, so unknown properties are rejected and types are converted. Business rules that cannot be expressed as decorators (uniqueness, tenant ownership) are enforced in services on top of database constraints.

## Options considered
### Option A: class-validator + class-transformer + global ValidationPipe (chosen)
- Pros: declarative DTO rules, automatic stripping/rejection, NestJS-native; matches the spec.
- Cons: decorator-heavy DTOs; async cross-field rules need custom validators or service checks.
### Option B: Zod schemas
- Pros: ergonomic TypeScript-first validation.
- Cons: not the NestJS default wiring and duplicates types. Why not: the spec fixes class-validator.
### Option C: Manual validation in services
- Pros: full control, no dependencies.
- Cons: repetitive and error-prone. Why not: easy to miss fields and inconsistent errors.

## Consequences
- Positive: consistent server-side validation; extra fields rejected uniformly.
- Negative / trade-offs we accept: uniqueness and ownership still need service checks and DB constraints.
- Follow-ups: DTO design per endpoint; a global exception filter to format validation errors into the response envelope.

## Verification
A request with a missing required field or an unknown property is rejected with a clear error; valid payloads are transformed and accepted; business-rule violations are rejected by services.

## Revisit when
Validation needs from the frontend and backend diverge enough to warrant a shared schema library.
