# PRD-009: A user's login email is unique across the platform

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-004](PRD-004-atomic-organization-registration.md)

## Context
The spec requires user emails to be unique platform-wide so that a login email identifies exactly one account. This record states the rule and the registration behavior when it is violated.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
A user's login email is unique across the entire platform, compared case-insensitively, regardless of organization. If the admin email submitted at registration is already in use, the registration is rejected and no organization is created.

## Consequences
- One login email maps to exactly one account.
- Two organizations cannot share the same admin email.
- The organization contact email (see [PRD-008](PRD-008-organization-contact-email.md)) and a user login email are separate records; the same address may appear in both because they serve different purposes.

## Acceptance criteria
- **Given** an existing user with login email "u@example.com", **When** a registration uses "U@Example.com" as the admin email, **Then** it is rejected and no organization is created.
- **Given** a unique admin email, **When** registration succeeds, **Then** that email is stored and can be used to log in.
- **Given** an organization contact email already used by an organization, **When** the same address is used as a new admin's login email, **Then** it is allowed because these are separate records (see [PRD-008](PRD-008-organization-contact-email.md)).
