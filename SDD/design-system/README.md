# Design System

## Purpose and inputs

This folder defines the visual language of the GeoAssets application: a calm, official, Arabic-first bilingual interface for a single government agency, sized for 50 users and 10,000 assets. It is derived from the brief (government, calm, trustworthy; compact density; light and dark) and the Approved decisions in [TDR-004](../tdrs/TDR-004-react-vite-spa.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), and the product rules in [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-013](../prds/PRD-013-asset-fields.md), [PRD-017](../prds/PRD-017-one-optional-asset-image.md), [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), and [PRD-024](../prds/PRD-024-dashboard-indicators.md).

The code package `packages/design-system` currently contains the previous "Meridian" theme. This folder supersedes those values; the package must be migrated to the tokens in this folder in a later implementation task (see `framework-mapping.md`).

## Design principles

1. **Clear, calm, official.** Hierarchy and whitespace do the work; decoration is minimal.
2. **Accessible by construction.** Every text and UI pair meets WCAG 2.2 AA, focus is always visible, and status is never conveyed by color alone.
3. **Arabic-first and RTL-native.** Arabic is the default, Tajawal is the Arabic face, and layout uses logical properties.
4. **Compact but touch-safe.** Desktop density is compact; mobile targets remain large enough to tap.
5. **Tokens are the contract.** A value that is not a token is not part of the system.

## How to use

- `tokens.md` is the single source of every value. Never hard-code a color, size, or duration in app code.
- Use the foundation files for guidance and `components.md` for component specs.
- Use `framework-mapping.md` to map tokens onto Mantine v9 and Tailwind CSS 4.
- Change a value only through a new `DS-0XX` decision, then update `tokens.md` and the affected files.

## Files

| File | Content |
|---|---|
| `README.md` | Purpose, principles, index, decision log, pending list. |
| `tokens.md` | The single source of truth for every primitive, semantic, and component value. |
| `colors.md` | Palette roles, state colors, status colors, contrast results. |
| `typography.md` | Font families, type scale roles, weights, line heights. |
| `spacing-and-layout.md` | Spacing scale, grid, breakpoints, containers, density. |
| `shape-and-elevation.md` | Radius, borders, shadows, z-index layers. |
| `motion.md` | Durations, easings, animated interactions, reduced motion. |
| `iconography.md` | Tabler Icons, sizes, color, RTL mirroring. |
| `components.md` | Specifications for the components the product needs. |
| `accessibility.md` | Contrast, focus, targets, keyboard, screen reader, motion. |
| `rtl-and-i18n.md` | Logical properties, mirroring, Arabic typography, Hijri dates. |
| `framework-mapping.md` | Mantine v9 theme and Tailwind 4 mapping, migration notes. |

## Decision log

| ID | Decision (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="ds-001"></a>DS-001 | Visual direction is calm, official, and trustworthy | Open | Approved | A ⭐✅ Government calm/trustworthy; B Modern SaaS; C Minimal neutral; D Not decided yet | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-002"></a>DS-002 | Primary color is deep blue #1E40AF | Open | Approved | A ⭐ Deep green #006C35; B ✅ Deep blue #1E40AF; C Teal #0F766E; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-003"></a>DS-003 | Neutral palette is cool gray | Open | Approved | A ⭐✅ Cool gray; B Warm gray; C Pure gray; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-004"></a>DS-004 | Secondary color is teal #0F766E | Open | Approved | A ⭐✅ Teal #0F766E; B Gold #B45309; C Slate blue #475569; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-005"></a>DS-005 | Corner radius is small (4px base) | Open | Approved | A ⭐ Medium 8px; B ✅ Small 4px; C Large 12px; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-006"></a>DS-006 | Interface density is compact | Open | Approved | A ⭐ Comfortable; B ✅ Compact; C Spacious; D Not decided yet | [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-007"></a>DS-007 | Fonts are Tajawal for Arabic and Roboto for English | Stated | Approved | Provided by the user; no options were offered | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-008"></a>DS-008 | Light and dark themes are supported from the start | Open | Approved | A ⭐ Light only; B ✅ Light + dark; C Dark later; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-009"></a>DS-009 | Icons use Tabler Icons | Open | Approved | A ⭐✅ Tabler Icons; B Lucide; C Material Symbols; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-010"></a>DS-010 | Motion is subtle | Open | Approved | A ⭐✅ Subtle; B Minimal; C Expressive; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-011"></a>DS-011 | Elevation uses subtle shadows plus borders | Open | Approved | A ⭐✅ Subtle shadows + borders; B Borders only; C Prominent shadows; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-012"></a>DS-012 | Type scale ratio is 1.2 | Open | Approved | A ⭐ 1.25; B ✅ 1.2; C 1.333; D Not decided yet | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-013"></a>DS-013 | Arabic dates are Hijri with Latin numerals | Open | Approved | A ⭐ Gregorian + Latin numerals; B ✅ Hijri + Latin numerals; C Gregorian + Hijri; D Not decided yet | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) | 2026-12-10 |
| <a id="ds-014"></a>DS-014 | Tokens use primitive, semantic, and component tiers with dot-separated names | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-015"></a>DS-015 | Spacing uses a 4px base unit on a compact scale | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [DS-006](#ds-006) | 2026-12-10 |
| <a id="ds-016"></a>DS-016 | Accessibility baseline is WCAG 2.2 AA | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-017"></a>DS-017 | Status colors are the standard semantic set (success, warning, danger, info) | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [PRD-015](../prds/PRD-015-asset-statuses.md), [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md) | 2026-12-10 |
| <a id="ds-018"></a>DS-018 | Components are limited to the screens the PRDs require | Derived from [PRD-005](../prds/PRD-005-email-password-sign-in-out.md) to [PRD-024](../prds/PRD-024-dashboard-indicators.md); no options were offered | Approved | Derived | [PRD-013](../prds/PRD-013-asset-fields.md), [PRD-017](../prds/PRD-017-one-optional-asset-image.md), [PRD-022](../prds/PRD-022-search-and-filter.md), [PRD-024](../prds/PRD-024-dashboard-indicators.md) | 2026-12-10 |
| <a id="ds-019"></a>DS-019 | Tokens map onto Mantine v9 and Tailwind CSS 4 | Derived from [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md); no options were offered | Approved | Derived | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md) | 2026-12-10 |
| <a id="ds-020"></a>DS-020 | RTL uses logical properties and mirrors only directional icons | Derived from [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) and [TDR-008](../tdrs/TDR-008-i18next-rtl.md); no options were offered | Approved | Derived | [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md) | 2026-12-10 |
| <a id="ds-021"></a>DS-021 | Theme preference follows the OS and is stored locally, not in the database | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md) | 2026-12-10 |
| <a id="ds-022"></a>DS-022 | Mobile touch targets are at least 44 by 44 CSS pixels | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [PRD-004](../prds/PRD-004-responsive-web-capacity.md) | 2026-12-10 |
| <a id="ds-023"></a>DS-023 | Fonts load from @fontsource at weights 400, 500, and 700 | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [DS-007](#ds-007) | 2026-12-10 |
| <a id="ds-024"></a>DS-024 | Focus uses a 2px ring with a 2px offset | Assumed default, confirmed by the user in the summary | Approved | Assumed default | [DS-016](#ds-016) | 2026-12-10 |

## Not approved (pending)

None. Every decision in this folder is Approved, and none is Blocked.

## Assumed defaults

These were assumed and confirmed by the user in the summary:

- The English interface shows Gregorian dates with Latin numerals; the Arabic interface shows Hijri dates with Latin numerals ([DS-013](#ds-013)).
- The theme preference follows the operating system and is stored locally in the browser; it is not a database field ([DS-021](#ds-021)).
- The existing `packages/design-system` "Meridian" values are superseded by this folder and must be migrated in a later task.
