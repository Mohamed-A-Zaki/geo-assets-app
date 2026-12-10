# Meridian — design system

Meridian is the design system for GeoAssets. It gives the Platform Admin and Organization Admin spaces one visual language: shared tokens, component rules, accessibility, and RTL behavior. This folder is documentation only (Markdown); code lives under `packages/design-system/` per the project specification.

## Inputs

- **Brief:** the project specification's Meridian section (§6.7–§6.8): fixed colors, type, spacing, radius, elevation, motion, dark mapping, component priorities, map rules, accessibility.
- **TDRs:** [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md), [TDR-006](../tdrs/TDR-006-maps.md).
- **PRDs:** [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md).
- **Not decided yet:** none for this folder.

## Design principles

1. **Arabic-first, RTL-first** — every component is designed for Arabic and RTL from the start.
2. **Calm and practical** — a quiet admin surface for dense data and maps; markers and selected states stand out.
3. **Tokens are the contract** — no raw color, spacing, radius, shadow, or duration in components.
4. **Accessible by construction** — WCAG 2.2 AA targets, visible focus, color never the only signal.
5. **One system, two spaces** — Platform Admin and Organization Admin share tokens and component rules; only layout/content differ.

## How to use

1. Read [tokens.md](tokens.md) first; it is the only place values are defined.
2. Use [colors.md](colors.md), [typography.md](typography.md), [spacing-and-layout.md](spacing-and-layout.md), [shape-and-elevation.md](shape-and-elevation.md), [motion.md](motion.md), and [iconography.md](iconography.md) for usage rules.
3. Build screens from [components.md](components.md); use the Mantine component named there.
4. Follow [accessibility.md](accessibility.md) and [rtl-and-i18n.md](rtl-and-i18n.md).
5. Wire the tokens with [framework-mapping.md](framework-mapping.md); do not duplicate values.
6. For a quick reference, use the [Meridian Usage Guide](usage-guide.md).

## Files

| File | Purpose | Conditional? |
|---|---|---|
| [README.md](README.md) | This file: inputs, principles, index, decision log, pending | — |
| [usage-guide.md](usage-guide.md) | One-page Meridian usage guide (spec §6.8.14) | — |
| [tokens.md](tokens.md) | All values: primitive, semantic, component, light/dark | — |
| [colors.md](colors.md) | Palette roles, state/status/map/data-viz usage, do/don't | — |
| [typography.md](typography.md) | Families, scale, weights, Arabic rules, mono | — |
| [spacing-and-layout.md](spacing-and-layout.md) | Spacing, density, grid, breakpoints, page patterns | — |
| [shape-and-elevation.md](shape-and-elevation.md) | Radius, borders, shadows, z-index | — |
| [motion.md](motion.md) | Durations, easing, reduced motion | Included (spec defines motion) |
| [iconography.md](iconography.md) | Tabler Icons: sizes, stroke, color, mirroring | Included (icons are used) |
| [components.md](components.md) | Component specifications | — |
| [accessibility.md](accessibility.md) | WCAG AA, contrast results, focus, targets, keyboard | — |
| [rtl-and-i18n.md](rtl-and-i18n.md) | RTL setup, logical properties, LTR isolation, locale | Included (Arabic-only MVP) |
| [framework-mapping.md](framework-mapping.md) | Mantine v9 + Tailwind v4 token mapping | — |

Skipped: none — every conditional file is required by the brief (Arabic/RTL, motion tokens, icons).

## Token tiers

- **Primitive:** fixed signature/neutral/status/map/data-viz colors, alpha values, generated 50…900 scales, typography, spacing, radius, elevation, motion, layout.
- **Semantic:** 50 purpose tokens (background, text, border, action, status, map, focus), each with light and dark values.
- **Component:** 118 tokens for the 19 documented components.
All values are defined once in [tokens.md](tokens.md).

## Decision log

| ID | Decision (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="ds-001"></a>DS-001 | Signature palette (Deep Teal, Signal Blue, Amber) is fixed | Stated | Approved | Provided by the project specification (Meridian brief); no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-002"></a>DS-002 | Neutral palette (Ink, Slate, Border, Cloud, Surface) is fixed | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-003"></a>DS-003 | Status palette (Success, Warning, Danger, Info) is fixed | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-004"></a>DS-004 | Map palette (Water, Land, Boundary, Asset, Selected, Cluster) is fixed | Stated | Approved | Provided by the project specification; no options were offered | [TDR-006](../tdrs/TDR-006-maps.md) | 2026-12-10 |
| <a id="ds-005"></a>DS-005 | Data-viz palette and series order are fixed | Stated | Approved | Provided by the project specification; no options were offered | [TDR-006](../tdrs/TDR-006-maps.md) | 2026-12-10 |
| <a id="ds-006"></a>DS-006 | Generated 50…900 scales for every color; base color at step 600; generated steps tagged | Default | Approved | Assumed default (Mantine needs 10 shades; the spec allows documented generated tints); confirmed by the user in the summary | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-007"></a>DS-007 | Interactive borders use a stronger neutral than the decorative Border token | Default | Approved | Assumed default from WCAG UI contrast; confirmed by the user in the summary | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-008"></a>DS-008 | Semantic color roles and light mappings | Derived | Approved | Derived from [TDR-003](../tdrs/TDR-003-ui-and-styling.md) and the Meridian brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-009"></a>DS-009 | Dark semantic mappings with generated dark surfaces; dark values ready, light is default | Derived | Approved | Derived from the brief's dark mapping; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-010"></a>DS-010 | Color usage rules: never color-only; no white on Amber/Warning; no Amber as small text; no raw Success/Warning as small text | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-011"></a>DS-011 | UI typeface is Tajawal; technical values use a system monospace stack | Open | Approved | A ⭐ IBM Plex Sans Arabic + IBM Plex Mono; B IBM Plex Sans Arabic + system mono; C Not decided yet; ✅ user typed: Tajawal (UI), system mono default | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-012"></a>DS-012 | Type scale, weights, and line heights follow the brief's suggested set | Derived | Approved | Derived from the brief's type scale; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-013"></a>DS-013 | Arabic typography rules: no letter-spacing, generous line-height, ar-EG, mono isolation | Derived | Approved | Derived from the RTL/typography brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-014"></a>DS-014 | Spacing scale built on the base spacing unit | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-015"></a>DS-015 | Radius scale sm/md/lg/xl/full | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-016"></a>DS-016 | Elevation scale shadow.0…3, Ink-derived, with dark variants | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-017"></a>DS-017 | Breakpoints, containers, and multi-column grid use Mantine-aligned values | Derived | Approved | Derived from [TDR-003](../tdrs/TDR-003-ui-and-styling.md) and layout needs; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-018"></a>DS-018 | Density: comfortable forms/dialogs, compact tables/map panels | Default | Approved | Assumed default, confirmed by the user in the summary | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-019"></a>DS-019 | Motion durations and easing follow the brief; reduced motion is honored | Stated | Approved | Provided by the project specification; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-020"></a>DS-020 | Icon set is Tabler Icons (`@tabler/icons-react`) | Open | Approved | A ⭐✅ Tabler Icons; B Lucide; C Not decided yet | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-021"></a>DS-021 | Icon sizes/stroke/color and RTL mirroring rules | Derived | Approved | Derived from [TDR-003](../tdrs/TDR-003-ui-and-styling.md) and the RTL brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-022"></a>DS-022 | WCAG 2.2 AA baseline, focus, target sizes, keyboard | Derived | Approved | Derived from the brief's accessibility target; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-023"></a>DS-023 | Contrast results and mandated compliant shades for success/warning/border | Derived | Approved | Derived from the brief's contrast table, recomputed; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-024"></a>DS-024 | Focus style: ring plus offset gap, Signal Blue in light and a lighter blue in dark | Default | Approved | Assumed default from WCAG 2.2; confirmed by the user in the summary | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-025"></a>DS-025 | RTL-first: html lang/dir, Mantine DirectionProvider, logical properties | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md), [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-026"></a>DS-026 | Arabic locale ar-EG; LTR isolation for emails, URLs, IDs, coordinates | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-027"></a>DS-027 | Icon mirroring list: mirror directional icons, never the map/logos/media | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-028"></a>DS-028 | Token architecture: three tiers, dot names, `--geo-` prefix, Generated tagging | Derived | Approved | Derived from the token brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-029"></a>DS-029 | Component inventory: 14 priority components plus 5 foundational | Derived | Approved | Derived from the component brief and [FEAT-001](../features/FEAT-001-organizations-and-registration.md) screens; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md) | 2026-12-10 |
| <a id="ds-030"></a>DS-030 | Button and IconButton specifications | Derived | Approved | Derived from the component brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-031"></a>DS-031 | Input, TextInput, PasswordInput, Select, Checkbox, Switch specifications | Derived | Approved | Derived from the component brief and [FEAT-001](../features/FEAT-001-organizations-and-registration.md) forms; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md) | 2026-12-10 |
| <a id="ds-032"></a>DS-032 | Table, Card/Panel, Badge/StatusPill specifications | Derived | Approved | Derived from the component brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-033"></a>DS-033 | Toast, Alert, Empty/Loading specifications | Derived | Approved | Derived from the component brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md), [TDR-005](../tdrs/TDR-005-forms-notifications-routing.md) | 2026-12-10 |
| <a id="ds-034"></a>DS-034 | Modal, Tabs, AppShell/Sidebar, Pagination specifications | Derived | Approved | Derived from the component and RTL brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-035"></a>DS-035 | Map Control Cluster and Asset Marker specifications | Derived | Approved | Derived from the map brief; no options were offered | [TDR-006](../tdrs/TDR-006-maps.md) | 2026-12-10 |
| <a id="ds-036"></a>DS-036 | Mantine v9 theme mapping (colors, primary, fonts, spacing, radius, shadows, breakpoints, components, other) | Derived | Approved | Derived from [TDR-003](../tdrs/TDR-003-ui-and-styling.md); no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-037"></a>DS-037 | Tailwind v4 bridge via tailwind-preset-mantine v4 and `@theme` bound to `--geo-*` | Derived | Approved | Derived from [TDR-003](../tdrs/TDR-003-ui-and-styling.md) and the token brief; no options were offered | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-038"></a>DS-038 | Dark mode exposure: light default, dark tokens ready, no user toggle in the MVP | Open | Approved | A ⭐✅ Light default; dark ready; B Light/dark toggle now; C Not decided yet | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |
| <a id="ds-039"></a>DS-039 | Token/component governance: new decisions, no raw values, supersede history | Default | Approved | Assumed default, confirmed by the user in the summary | [TDR-003](../tdrs/TDR-003-ui-and-styling.md) | 2026-12-10 |

## Not approved (pending)

None. All DS decisions for this step are Approved.

### Deferred (recorded, not part of the MVP)

- Dark basemap tiles (dark mode is ready but not exposed; map tokens are scheme-independent).
- A user-facing light/dark toggle ([DS-038](#ds-038) keeps light default).
- Visited-link differentiation (visited links use the default link token).
- A brand logo/mark asset (none provided; text wordmark for now).

## Governance

- Add or change a token/component through a new DS decision in this table (next number); never renumber or reuse IDs.
- Do not edit an approved decision; record a new one and mark the old `Superseded by DS-0XX`, then update affected files and re-run the checker.
- No raw values in components; if a value is missing, add a token + decision first.
