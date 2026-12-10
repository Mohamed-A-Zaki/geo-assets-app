# PRD-003: Arabic-default bilingual interface

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-005](PRD-005-email-password-sign-in-out.md)

## Context
The system is used inside Saudi Arabia and must support both Arabic and English on desktop and mobile browsers.

## Options offered and your choice
**Question:** What is the default language of the application?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Arabic by default with an English switch, remembered per user | ✅ | ✅ |
| B | Follow the browser language | | |
| C | English by default with an Arabic switch | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
The interface is available in Arabic and English. Arabic is the default with a right-to-left layout, and a language switch changes the whole interface to English with a left-to-right layout. The chosen language is remembered for the signed-in user on later visits.

## Consequences
Every label, message, and status name must exist in both languages. Layouts must work in both directions.

## Acceptance criteria
- **Given** a first-time visitor, **When** the application opens, **Then** it is shown in Arabic with a right-to-left layout.
- **Given** a signed-in user, **When** they switch to English, **Then** the interface is shown in English with a left-to-right layout.
- **Given** a user who switched to English, **When** they sign in again later, **Then** the interface opens in English.
