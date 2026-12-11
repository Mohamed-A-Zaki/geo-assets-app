# TASK-002: Add the bilingual i18next and RTL foundation

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [DS-007](../design-system/README.md#ds-007), [DS-020](../design-system/README.md#ds-020), [ARCH-026](../ARCHITECTURE.md#arch-026), [DB-018](../DATABASE.md#db-018)
- **Touches:** apps/web/src/shared/i18n/, apps/web/package.json
- **Thread:** None
- **Issue:** [#41](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/41)

## What
Add the i18next foundation with Arabic-default and English resources for shared shell strings.

**Out of scope:** Per-account language persistence and sign-in or account copy ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)), and feature-specific translation keys (their feature tasks).

## Why
[PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) makes Arabic the default with an English switch and an RTL layout, [TDR-008](../tdrs/TDR-008-i18next-rtl.md) chooses i18next and react-i18next, and [ARCH-026](../ARCHITECTURE.md#arch-026) places the setup in `shared/i18n`. Without this, the shell and every feature would hardcode strings and direction instead of translating them.

## How
1. Add `i18next` and `react-i18next` to `apps/web/package.json`.
2. Create `apps/web/src/shared/i18n/index.ts` that initializes i18next with `initReactI18next`, `lng: 'ar'`, `fallbackLng: 'en'`, `supportedLngs: ['ar', 'en']`, and `interpolation.escapeValue: false`; import `ar.json` and `en.json`.
3. Create `apps/web/src/shared/i18n/locales/ar.json` and `en.json` with the same keys and author both languages now. The minimum keys are `app.name`, `app.tagline`, `nav.home`, `nav.assets`, `nav.categories`, `nav.map`, `nav.dashboard`, `nav.accounts`, `nav.mainLabel`, `nav.skipToContent`, `language.label`, `language.arabic`, `language.english`, `theme.label`, `theme.light`, `theme.dark`, `theme.system`, `common.save`, `common.cancel`, `common.delete`, `common.edit`, `common.create`, `common.search`, `common.clear`, `common.loading`, `common.error`, `common.retry`, `status.good`, `status.needs_maintenance`, `status.out_of_service`, `account.active`, `account.deactivated`, `role.system_admin`, and `role.viewer`.
4. Add `apps/web/src/shared/i18n/direction.ts` with `type Language = 'ar' | 'en'`, `getDirection(language): 'rtl' | 'ltr'`, and `isLanguage(value): value is Language`.
5. Add `apps/web/src/shared/i18n/i18n.test.ts` covering the Arabic default, the English switch, key parity between the two resource files, and the direction helper.
6. Do not wire the app providers or app shell here; [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) and [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) do that.

## Acceptance criteria
- **Given** a fresh import with no stored language, **When** i18n initializes, **Then** `i18n.language` is `ar` and `getDirection('ar')` is `rtl`.
- **Given** `i18n.changeLanguage('en')`, **Then** `t('nav.home')` returns the English value, `getDirection('en')` is `ltr`, and every key in `ar.json` exists in `en.json` and vice versa.
- **Given** an unknown language code, **When** it is passed to `isLanguage`, **Then** it returns `false`; an unsupported `changeLanguage` falls back to English.
- **Given** the resource files, **When** scanned, **Then** no foundation shell string is hardcoded outside the resources (the shell itself is wired in [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)).

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** Where should the Arabic and English strings for foundation screens come from?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Author both now using the PRD glossary and standard MSA | ✅ | ✅ |
| B | English first, Arabic marked TODO | | |
| C | Add keys only; fill both languages later | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. Feature tasks add their own keys and copy later.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/web/package.json` | Updated | Added `i18next` and `react-i18next` (How 1) |
| `apps/web/src/shared/i18n/index.ts` | Created | Initializes i18next with `initReactI18next`, `lng: 'ar'`, `fallbackLng: 'en'`, `supportedLngs: ['ar', 'en']`, and `interpolation.escapeValue: false`; imports both locale files (How 2) |
| `apps/web/src/shared/i18n/locales/ar.json` | Created | Arabic resources for the 34 foundation shell keys (How 3) |
| `apps/web/src/shared/i18n/locales/en.json` | Created | English resources with the same 34 keys (How 3) |
| `apps/web/src/shared/i18n/direction.ts` | Created | `Language`, `languages`, `isLanguage`, and `getDirection` (How 4) |
| `apps/web/src/shared/i18n/i18n.test.ts` | Created | Arabic default, English switch, key parity, and unknown-language fallback (How 5) |
| `package-lock.json` | Updated | `npm install` lockfile for the two new dependencies (How 1) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Fresh import with no stored language initializes `i18n.language` to `ar` and `getDirection('ar')` to `rtl` | `i18n.test.ts > defaults to Arabic with an RTL direction` | Pass |
| 2 | `changeLanguage('en')` returns the English `nav.home`, `getDirection('en')` is `ltr`, and both files have the same keys | `i18n.test.ts > switches to English with an LTR direction` and `> keeps the Arabic and English resources in key parity` | Pass |
| 3 | An unknown code makes `isLanguage` return `false`, and an unsupported `changeLanguage` falls back to English | `i18n.test.ts > rejects unknown language codes and falls back to English` (asserts `i18n.language` becomes `en`) | Pass |
| 4 | No foundation shell string is hardcoded outside the resources | Manual: `node` scan of `index.ts`, `direction.ts`, and `i18n.test.ts` for Arabic characters returned `arabicInTs false`; all 34 How-3 keys present in both files (`missing []`). The shell itself is still hardcoded by design (How 6; wired in [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)) | Pass |

Commands run: `npm install` → added 3 packages (pre-existing Angular/Nest engine warnings only); `npm run typecheck` → 4 packages successful; `npm run typecheck -w @geo/web` → passes; `npm run lint -w @geo/web` → passes (one pre-existing "Multiple projects found" notice); `npm test -w @geo/web` → 4 files, 16 tests passed.

### Deviations
- [TDR-008](../tdrs/TDR-008-i18next-rtl.md) says the resources live in `assets/i18n/ar.json` and `assets/i18n/en.json`, while [ARCH-026](../ARCHITECTURE.md#arch-026) and this task's How place them under `apps/web/src/shared/i18n/`. Followed [ARCH-026](../ARCHITECTURE.md#arch-026) and the task (`shared/i18n/locales/`).
- Acceptance criterion 4 was checked against the i18n foundation module (`index.ts`, `direction.ts`, test) because How step 6 forbids wiring the app shell here; `app-shell.tsx` still hardcodes its Arabic strings until [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) wires it.
- Another thread created [TASK-003](TASK-003-centralize-web-api-config.md) files (`shared/config/`, `shared/api/http-client.test.ts`) in the same working tree during this run; they were not touched, and the shared `apps/web` test run included them (still green).

### Follow-ups
- Align [TDR-008](../tdrs/TDR-008-i18next-rtl.md)'s `assets/i18n/` wording with the [ARCH-026](../ARCHITECTURE.md#arch-026) `shared/i18n/` placement (task-planner owns spec edits).
- [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) and [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) must wire `@/shared/i18n` into the providers and replace the shell's hardcoded strings.
- [TDR-008](../tdrs/TDR-008-i18next-rtl.md)'s "lint check for hard-coded strings where practical" follow-up is not implemented.
