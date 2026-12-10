# TDR-008: Use i18next and react-i18next for Arabic and English with RTL

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-004](TDR-004-react-vite-spa.md)

## Context
The interface is Arabic by default with an English switch, and Arabic requires a right-to-left layout. The remembered preference applies per user and must survive sign-out and reloads.

## Options offered and your choice
**Question:** How do we handle translation between Arabic and English?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | i18next + react-i18next | ✅ | ✅ |
| B | Custom internal dictionary | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Use i18next with react-i18next. Translation resources live in `assets/i18n/ar.json` and `assets/i18n/en.json`. Arabic is the default, the chosen language is stored with the user preference, and the document `dir` and Mantine direction switch between `rtl` and `ltr`.

## Options considered
### Option A: i18next + react-i18next (chosen)
- Pros: mature; interpolation and pluralization; lazy loading; RTL support.
- Cons: adds configuration and key management.
### Option B: Custom dictionary
- Pros: no dependency.
- Cons: no pluralization, interpolation, or tooling; reinvents i18next.
### Option C: Not decided yet
- Pros: none now.
- Cons: blocks the bilingual requirement.

## Consequences
- Positive: consistent bilingual UI with RTL.
- Negative / trade-offs we accept: every user-facing string must go through translation keys.
- Follow-ups: add a lint check for hard-coded strings where practical.

## Verification
Switching between Arabic and English updates the text and layout direction without a reload, and the choice persists after signing out and back in.

## Revisit when
More languages or locale-specific formatting (dates, numbers) require a broader i18n setup.
