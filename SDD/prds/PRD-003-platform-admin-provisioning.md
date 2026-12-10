# PRD-003: Platform Admin accounts are provisioned only by secure operational setup

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-001](PRD-001-user-roles-and-access-scope.md)

## Context
The spec states that the Platform Admin account is created securely through seed or administrative setup at deployment time, not through public organization registration. This record keeps that channel closed so an organization can never self-promote to platform staff.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
`PLATFORM_ADMIN` accounts are created only by a secure operational setup step (seed or administrative provisioning) performed when the system is prepared. They cannot be created through public organization registration or any public endpoint. Public registration always creates an `ORGANIZATION_ADMIN`, never a `PLATFORM_ADMIN`.

## Consequences
- A freshly deployed system with no provisioning step has no Platform Admin.
- The registration flow ignores or rejects any attempt to choose the role of the first account.
- Provisioning mechanics (how the seed is run) are an implementation decision recorded later, not part of this product rule.

## Acceptance criteria
- **Given** the public organization registration flow, **When** it completes successfully, **Then** the created account's role is `ORGANIZATION_ADMIN`.
- **Given** a deployment where no provisioning step has run, **When** the system is inspected, **Then** no `PLATFORM_ADMIN` account exists.
- **Given** a request to registration or any public endpoint that tries to set the role to `PLATFORM_ADMIN`, **Then** that role is ignored or rejected and no `PLATFORM_ADMIN` is created.
