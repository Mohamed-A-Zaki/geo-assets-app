# TDR-011: Validate API input with class-validator and class-transformer

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-006](../prds/PRD-006-system-admin-manages-accounts.md), [PRD-010](../prds/PRD-010-category-fields.md), [PRD-013](../prds/PRD-013-asset-fields.md), [TDR-009](TDR-009-nestjs-backend.md)

## Context
The API accepts payloads for sign-in, account management, categories, and assets. Invalid or unexpected input must be rejected at the boundary before it reaches business logic, and the client needs field-level error details.

## Options offered and your choice
**Assumption:** class-validator + class-transformer is the validation approach of the reused stack. Assumed default, confirmed by the user in the summary.

## Decision
Use class-validator and class-transformer on request DTOs with a global `ValidationPipe` configured with `whitelist: true`, `forbidNonWhitelisted: true`, and `transform: true`. Validation failures return HTTP 400 with a stable error code and field details.

## Options considered
### Option A: class-validator + class-transformer (chosen)
- Pros: native NestJS integration; declarative rules; existing code.
- Cons: decorator-heavy DTOs.
### Option B: Zod
- Pros: TypeScript-first schema inference.
- Cons: extra integration layer with NestJS.
### Option C: Manual validation
- Pros: no dependency.
- Cons: repetitive and easy to miss cases.

## Consequences
- Positive: consistent validation and safe DTOs.
- Negative / trade-offs we accept: DTOs and rules must be kept aligned with the PRDs.
- Follow-ups: server rules remain authoritative over client validation.

## Verification
Invalid payloads return 400 with field details, and unknown fields are rejected rather than silently stored.

## Revisit when
The API needs schema sharing with the client or validation rules become too complex for decorators.
