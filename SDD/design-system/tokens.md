# Meridian tokens

The single source of truth for every value in the design system. Other files refer to tokens by name and never repeat a raw value. Hex colors, sizes, durations, shadows, and z-index values appear here only.

- **Naming:** lowercase, dot-separated, stable. Semantic names describe purpose, not appearance.
- **Tiers:** primitive (`color.scale.teal.600`) -> semantic (`action.primary.background`) -> component (`button.primary.background`). Components use semantic or component tokens, never primitives directly.
- **CSS variables (implementation):** every public token becomes `--geo-<token-with-dashes>`, e.g. `action.primary.background` -> `--geo-action-primary-background` (see [framework-mapping.md](framework-mapping.md)).
- **Generated values:** tints/shades marked **G** are derived from a fixed primitive; they are documented, not new brand colors.

## 1. Primitive color — fixed palette

### Signature (Stated, fixed)

| Token | Value |
|---|---|
| `color.signature.deep-teal` | `#0E7C7B` |
| `color.signature.signal-blue` | `#2D6CDF` |
| `color.signature.amber` | `#F2A65A` |

### Neutrals (Stated, fixed)

| Token | Value |
|---|---|
| `color.neutral.ink` | `#0B1F2A` |
| `color.neutral.slate` | `#5C6B73` |
| `color.neutral.border` | `#D9E1E6` |
| `color.neutral.cloud` | `#F7F9FA` |
| `color.neutral.surface` | `#FFFFFF` |

### Status (Stated, fixed)

| Token | Value |
|---|---|
| `color.status.success` | `#3F8F5B` |
| `color.status.warning` | `#C97A1A` |
| `color.status.danger` | `#C93C2C` |
| `color.status.info` | `{color.signature.signal-blue}` |

### Map (Stated, fixed)

| Token | Value |
|---|---|
| `color.map.water` | `#B9DDE8` |
| `color.map.land` | `#E8DCC8` |
| `color.map.boundary` | `{color.neutral.slate}` |
| `color.map.asset` | `{color.signature.deep-teal}` |
| `color.map.selected` | `{color.signature.amber}` |
| `color.map.cluster` | `{color.signature.signal-blue}` |

### Data visualization (Stated, fixed order)

| Token | Value |
|---|---|
| `color.viz.1` | `{color.signature.signal-blue}` |
| `color.viz.2` | `{color.signature.deep-teal}` |
| `color.viz.3` | `{color.signature.amber}` |
| `color.viz.4` | `#7A5195` |
| `color.viz.5` | `#5B8C5A` |
| `color.viz.6` | `#E4572E` |
| `color.viz.7` | `#6C8EBF` |
| `color.viz.8` | `#B08968` |

### Alpha (Default)

| Token | Value |
|---|---|
| `color.alpha.ink.50` | `rgb(11 31 42 / 0.50)` |
| `color.alpha.ink.60` | `rgb(11 31 42 / 0.60)` |
| `color.alpha.white.10` | `rgb(255 255 255 / 0.10)` |

## 2. Generated color scales (G)

Each scale runs 50 (lightest) -> 900 (darkest). Step 600 is the fixed base color; every other step is **G**. Mantine reads the ten steps `50,100,200,300,400,500,600,700,800,900` as its 10-shade tuple (index 0-9).

| Step | `color.scale.teal` | `color.scale.blue` | `color.scale.amber` | `color.scale.success` | `color.scale.warning` | `color.scale.danger` |
|---|---|---|---|---|---|---|
| 50 | `#F3F8F8` G | `#F4F8FD` G | `#FEFBF7` G | `#F5F9F7` G | `#FCF8F4` G | `#FCF5F4` G |
| 100 | `#E7F2F2` G | `#EAF0FC` G | `#FEF6EE` G | `#ECF4EF` G | `#FAF2E8` G | `#FAECEA` G |
| 200 | `#CAE2E2` G | `#D1DFF8` G | `#FCEBDB` G | `#D5E6DB` G | `#F3E2CD` G | `#F3D4D1` G |
| 300 | `#A3CDCD` G | `#AFC7F3` G | `#FADDC0` G | `#B6D4C1` G | `#EACCA8` G | `#EAB5AF` G |
| 400 | `#73B3B2` G | `#85AAEC` G | `#F7CB9F` G | `#90BEA0` G | `#E0B27A` G | `#E08E85` G |
| 500 | `#399493` G | `#5386E5` G | `#F4B678` G | `#62A379` G | `#D39243` G | `#D35F52` G |
| 600 | `{color.signature.deep-teal}` | `{color.signature.signal-blue}` | `{color.signature.amber}` | `{color.status.success}` | `{color.status.warning}` | `{color.status.danger}` |
| 700 | `#0C6867` G | `#265BBB` G | `#CB8B4C` G | `#35784C` G | `#A96616` G | `#A93225` G |
| 800 | `#0A5756` G | `#1F4C9C` G | `#A9743F` G | `#2C6440` G | `#8D5512` G | `#8D2A1F` G |
| 900 | `#084444` G | `#193B7B` G | `#855B32` G | `#234F32` G | `#6F430E` G | `#6F2118` G |

### Neutral scale (mix of fixed stops and G values)

| Step | Value |
|---|---|
| `color.scale.neutral.0` | `{color.neutral.surface}` |
| `color.scale.neutral.50` | `{color.neutral.cloud}` |
| `color.scale.neutral.100` | `#EEF2F4` G |
| `color.scale.neutral.200` | `{color.neutral.border}` |
| `color.scale.neutral.300` | `#C3CDD3` G |
| `color.scale.neutral.350` | `#AAB7BE` G |
| `color.scale.neutral.400` | `#9AA9B1` G |
| `color.scale.neutral.450` | `#7C8B93` G |
| `color.scale.neutral.500` | `{color.neutral.slate}` |
| `color.scale.neutral.600` | `#41525B` G |
| `color.scale.neutral.700` | `#2E414B` G |
| `color.scale.neutral.800` | `#23353F` G |
| `color.scale.neutral.900` | `{color.neutral.ink}` |

## 3. Typography

| Token | Value |
|---|---|
| `font.family.ui` | `"Tajawal", "Segoe UI", system-ui, -apple-system, sans-serif` |
| `font.family.mono` | `ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace` |
| `font.size.12` | `12px` |
| `font.size.14` | `14px` |
| `font.size.16` | `16px` |
| `font.size.20` | `20px` |
| `font.size.24` | `24px` |
| `font.size.30` | `30px` |
| `font.size.36` | `36px` |
| `font.size.48` | `48px` |
| `font.weight.regular` | `400` |
| `font.weight.medium` | `500` |
| `font.weight.bold` | `700` |
| `line-height.tight` | `1.25` |
| `line-height.heading` | `1.3` |
| `line-height.body` | `1.6` |
| `line-height.caption` | `1.5` |
| `letter-spacing.normal` | `0` |

Tajawal ships weights 200, 300, 400, 500, 700, 800, 900; there is no 600, so emphasis uses `font.weight.bold`. The mono family is a system stack (safe default; an IBM Plex Mono package can replace it without changing token names).

## 4. Spacing, radius, sizing

| Token | Value | Token | Value |
|---|---|---|---|
| `space.0` | `0` | `space.8` | `32px` |
| `space.1` | `4px` | `space.10` | `40px` |
| `space.2` | `8px` | `space.12` | `48px` |
| `space.3` | `12px` | `space.16` | `64px` |
| `space.4` | `16px` | `space.20` | `80px` |
| `space.5` | `20px` | | |
| `space.6` | `24px` | | |

| Token | Value |
|---|---|
| `radius.sm` | `4px` |
| `radius.md` | `8px` |
| `radius.lg` | `12px` |
| `radius.xl` | `16px` |
| `radius.full` | `9999px` |

| Token | Value |
|---|---|
| `control.height.sm` | `32px` |
| `control.height.md` | `40px` |
| `control.height.lg` | `48px` |
| `target.min` | `24px` |
| `target.map` | `44px` |
| `icon.size.sm` | `16px` |
| `icon.size.md` | `20px` |
| `icon.size.lg` | `24px` |
| `icon.size.xl` | `32px` |
| `icon.stroke` | `1.75` |
| `border.width.thin` | `1px` |
| `border.width.strong` | `2px` |
| `border.width.selected` | `3px` |
| `focus.width` | `2px` |
| `focus.offset.width` | `2px` |

### Density

| Token | Value |
|---|---|
| `density.table.row.compact` | `36px` |
| `density.table.cell.x.compact` | `12px` |
| `density.table.cell.y.compact` | `8px` |
| `density.table.row.comfortable` | `48px` |
| `density.table.cell.x.comfortable` | `16px` |
| `density.table.cell.y.comfortable` | `12px` |

## 5. Elevation (Ink-derived, no new hue)

| Token | Value |
|---|---|
| `shadow.0` | `none` |
| `shadow.1` | `0 1px 2px rgb(11 31 42 / 0.06), 0 1px 3px rgb(11 31 42 / 0.10)` |
| `shadow.2` | `0 4px 12px rgb(11 31 42 / 0.10), 0 2px 4px rgb(11 31 42 / 0.06)` |
| `shadow.3` | `0 12px 32px rgb(11 31 42 / 0.16), 0 4px 8px rgb(11 31 42 / 0.08)` |
| `shadow.dark.0` | `none` |
| `shadow.dark.1` | `0 1px 2px rgb(0 0 0 / 0.30), 0 0 0 1px rgb(247 249 250 / 0.06)` |
| `shadow.dark.2` | `0 6px 16px rgb(0 0 0 / 0.35), 0 0 0 1px rgb(247 249 250 / 0.08)` |
| `shadow.dark.3` | `0 16px 40px rgb(0 0 0 / 0.45), 0 0 0 1px rgb(247 249 250 / 0.10)` |

## 6. Motion

| Token | Value |
|---|---|
| `motion.duration.fast` | `100ms` |
| `motion.duration.standard` | `180ms` |
| `motion.duration.emphasis` | `260ms` |
| `motion.duration.slow` | `320ms` |
| `motion.ease.enter` | `cubic-bezier(0, 0, 0.2, 1)` |
| `motion.ease.exit` | `cubic-bezier(0.4, 0, 1, 1)` |
| `motion.ease.standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |

## 7. Layout and layers

| Token | Value |
|---|---|
| `breakpoint.xs` | `36em` |
| `breakpoint.sm` | `48em` |
| `breakpoint.md` | `62em` |
| `breakpoint.lg` | `75em` |
| `breakpoint.xl` | `88em` |
| `container.sm` | `540px` |
| `container.md` | `720px` |
| `container.lg` | `960px` |
| `container.xl` | `1140px` |
| `container.full` | `100%` |
| `container.auth` | `420px` |
| `grid.columns` | `12` |
| `grid.gutter` | `{space.4}` |
| `grid.max-content` | `{container.xl}` |
| `z.base` | `0` |
| `z.dropdown` | `1000` |
| `z.sticky` | `1100` |
| `z.overlay` | `1300` |
| `z.modal` | `1400` |
| `z.popover` | `1500` |
| `z.toast` | `1600` |

## 8. Semantic color tokens (light / dark)

| Token | Light | Dark |
|---|---|---|
| `background.canvas` | `{color.neutral.cloud}` | `{color.neutral.ink}` |
| `background.surface` | `{color.neutral.surface}` | `{color.scale.neutral.800}` |
| `background.elevated` | `{color.neutral.surface}` | `{color.scale.neutral.700}` |
| `background.overlay` | `{color.alpha.ink.50}` | `{color.alpha.ink.60}` |
| `background.selected` | `{color.scale.teal.50}` | `{color.scale.teal.900}` |
| `text.primary` | `{color.neutral.ink}` | `{color.neutral.cloud}` |
| `text.secondary` | `{color.scale.neutral.600}` | `{color.scale.neutral.350}` |
| `text.muted` | `{color.neutral.slate}` | `{color.scale.neutral.350}` |
| `text.disabled` | `{color.scale.neutral.400}` | `{color.scale.neutral.500}` |
| `text.inverse` | `{color.neutral.surface}` | `{color.neutral.ink}` |
| `text.on-primary` | `{color.neutral.surface}` | `{color.neutral.surface}` |
| `text.on-selected` | `{color.neutral.ink}` | `{color.scale.teal.100}` |
| `text.link` | `{color.signature.signal-blue}` | `{color.scale.blue.300}` |
| `border.default` | `{color.neutral.border}` | `{color.scale.neutral.700}` |
| `border.strong` | `{color.scale.neutral.450}` | `{color.scale.neutral.400}` |
| `border.focus` | `{color.signature.signal-blue}` | `{color.scale.blue.300}` |
| `border.selected` | `{color.signature.deep-teal}` | `{color.scale.teal.300}` |
| `focus.ring` | `{border.focus}` | `{border.focus}` |
| `focus.offset` | `{background.surface}` | `{background.surface}` |
| `action.primary.background` | `{color.signature.deep-teal}` | `{color.signature.deep-teal}` |
| `action.primary.foreground` | `{color.neutral.surface}` | `{color.neutral.surface}` |
| `action.primary.hover` | `{color.scale.teal.700}` | `{color.scale.teal.700}` |
| `action.primary.active` | `{color.scale.teal.800}` | `{color.scale.teal.800}` |
| `action.primary.disabled.background` | `{color.scale.neutral.200}` | `{color.scale.neutral.700}` |
| `action.primary.disabled.foreground` | `{color.scale.neutral.500}` | `{color.scale.neutral.400}` |
| `action.primary.subtle.background` | `{color.scale.teal.50}` | `{color.scale.teal.900}` |
| `action.primary.subtle.foreground` | `{color.scale.teal.700}` | `{color.scale.teal.300}` |
| `action.danger.background` | `{color.status.danger}` | `{color.status.danger}` |
| `action.danger.foreground` | `{color.neutral.surface}` | `{color.neutral.surface}` |
| `action.danger.hover` | `{color.scale.danger.700}` | `{color.scale.danger.700}` |
| `status.success.foreground` | `{color.scale.success.700}` | `{color.scale.success.300}` |
| `status.success.background` | `{color.scale.success.50}` | `{color.scale.success.900}` |
| `status.success.icon` | `{color.scale.success.700}` | `{color.scale.success.300}` |
| `status.warning.foreground` | `{color.scale.warning.800}` | `{color.scale.warning.300}` |
| `status.warning.background` | `{color.scale.warning.100}` | `{color.scale.warning.900}` |
| `status.warning.icon` | `{color.scale.warning.800}` | `{color.scale.warning.300}` |
| `status.danger.foreground` | `{color.status.danger}` | `{color.scale.danger.300}` |
| `status.danger.background` | `{color.scale.danger.50}` | `{color.scale.danger.900}` |
| `status.danger.icon` | `{color.status.danger}` | `{color.scale.danger.300}` |
| `status.info.foreground` | `{color.signature.signal-blue}` | `{color.scale.blue.300}` |
| `status.info.background` | `{color.scale.blue.50}` | `{color.scale.blue.900}` |
| `status.info.icon` | `{color.signature.signal-blue}` | `{color.scale.blue.300}` |
| `status.neutral.foreground` | `{color.scale.neutral.600}` | `{color.neutral.cloud}` |
| `status.neutral.background` | `{color.scale.neutral.100}` | `{color.scale.neutral.700}` |
| `map.land` | `{color.map.land}` | `{color.map.land}` |
| `map.water` | `{color.map.water}` | `{color.map.water}` |
| `map.boundary` | `{color.map.boundary}` | `{color.map.boundary}` |
| `map.asset` | `{color.map.asset}` | `{color.map.asset}` |
| `map.selected` | `{color.map.selected}` | `{color.map.selected}` |
| `map.cluster` | `{color.map.cluster}` | `{color.map.cluster}` |

## 9. Component tokens

| Token | Value |
|---|---|
| `button.height.sm` | `{control.height.sm}` |
| `button.height.md` | `{control.height.md}` |
| `button.height.lg` | `{control.height.lg}` |
| `button.radius` | `{radius.md}` |
| `button.font` | `{font.size.14}` |
| `button.primary.background` | `{action.primary.background}` |
| `button.primary.foreground` | `{action.primary.foreground}` |
| `button.primary.hover` | `{action.primary.hover}` |
| `button.primary.active` | `{action.primary.active}` |
| `button.primary.disabled.background` | `{action.primary.disabled.background}` |
| `button.primary.disabled.foreground` | `{action.primary.disabled.foreground}` |
| `button.secondary.background` | `{background.surface}` |
| `button.secondary.foreground` | `{color.scale.teal.700}` |
| `button.secondary.border` | `{action.primary.background}` |
| `button.secondary.hover.background` | `{action.primary.subtle.background}` |
| `button.danger.background` | `{action.danger.background}` |
| `button.danger.foreground` | `{action.danger.foreground}` |
| `button.danger.hover` | `{action.danger.hover}` |
| `button.ghost.foreground` | `{text.secondary}` |
| `button.ghost.hover.background` | `{color.scale.neutral.100}` |
| `button.focus.ring` | `{focus.ring}` |
| `button.focus.width` | `{focus.width}` |
| `button.focus.offset` | `{focus.offset.width}` |
| `input.height.sm` | `{control.height.sm}` |
| `input.height.md` | `{control.height.md}` |
| `input.height.lg` | `{control.height.lg}` |
| `input.radius` | `{radius.md}` |
| `input.background` | `{background.surface}` |
| `input.foreground` | `{text.primary}` |
| `input.placeholder` | `{text.muted}` |
| `input.border` | `{border.strong}` |
| `input.border.focus` | `{border.focus}` |
| `input.border.error` | `{status.danger.foreground}` |
| `input.label` | `{text.secondary}` |
| `input.description` | `{text.muted}` |
| `input.error.text` | `{status.danger.foreground}` |
| `select.menu.background` | `{background.surface}` |
| `select.menu.shadow` | `{shadow.2}` |
| `select.option.selected.background` | `{background.selected}` |
| `select.option.selected.foreground` | `{text.primary}` |
| `checkbox.size` | `16px` |
| `checkbox.radius` | `{radius.sm}` |
| `checkbox.border` | `{border.strong}` |
| `checkbox.checked.background` | `{action.primary.background}` |
| `checkbox.checked.foreground` | `{text.on-primary}` |
| `switch.track.on` | `{action.primary.background}` |
| `switch.track.off` | `{color.scale.neutral.300}` |
| `switch.thumb` | `{background.surface}` |
| `table.header.background` | `{color.scale.neutral.50}` |
| `table.header.foreground` | `{text.secondary}` |
| `table.row.hover` | `{color.scale.neutral.50}` |
| `table.row.selected.background` | `{background.selected}` |
| `table.row.selected.foreground` | `{text.on-selected}` |
| `table.border` | `{border.default}` |
| `table.cell.padding.x` | `{density.table.cell.x.compact}` |
| `table.cell.padding.y` | `{density.table.cell.y.compact}` |
| `table.row.height` | `{density.table.row.compact}` |
| `table.sort.icon` | `{text.secondary}` |
| `card.background` | `{background.surface}` |
| `card.border` | `{border.default}` |
| `card.radius` | `{radius.lg}` |
| `card.shadow` | `{shadow.1}` |
| `card.padding` | `{space.4}` |
| `card.interactive.hover.border` | `{border.strong}` |
| `badge.height` | `24px` |
| `badge.radius` | `{radius.sm}` |
| `badge.padding.x` | `{space.2}` |
| `badge.font` | `{font.size.12}` |
| `toast.background` | `{background.surface}` |
| `toast.border` | `{border.default}` |
| `toast.radius` | `{radius.md}` |
| `toast.shadow` | `{shadow.3}` |
| `toast.width` | `360px` |
| `modal.background` | `{background.surface}` |
| `modal.overlay` | `{background.overlay}` |
| `modal.radius` | `{radius.xl}` |
| `modal.shadow` | `{shadow.3}` |
| `modal.padding` | `{space.6}` |
| `modal.max-width` | `560px` |
| `tabs.tab.foreground` | `{text.secondary}` |
| `tabs.tab.hover.background` | `{color.scale.teal.50}` |
| `tabs.tab.active.foreground` | `{color.scale.teal.700}` |
| `tabs.indicator` | `{color.signature.deep-teal}` |
| `map-control.size` | `{target.map}` |
| `map-control.background` | `{background.surface}` |
| `map-control.foreground` | `{text.primary}` |
| `map-control.border` | `{border.strong}` |
| `map-control.radius` | `{radius.md}` |
| `map-control.shadow` | `{shadow.2}` |
| `map-control.hover.background` | `{color.scale.neutral.50}` |
| `map-control.focus.ring` | `{focus.ring}` |
| `asset-marker.size` | `32px` |
| `asset-marker.fill` | `{color.map.asset}` |
| `asset-marker.border` | `{background.surface}` |
| `asset-marker.border.width` | `{border.width.strong}` |
| `asset-marker.selected.fill` | `{color.map.selected}` |
| `asset-marker.selected.border` | `{color.neutral.ink}` |
| `asset-marker.selected.border.width` | `{border.width.selected}` |
| `asset-marker.cluster.fill` | `{color.map.cluster}` |
| `asset-marker.cluster.foreground` | `{text.on-primary}` |
| `asset-marker.unavailable.fill` | `{color.scale.neutral.400}` |
| `nav.background` | `{background.surface}` |
| `nav.border` | `{border.default}` |
| `nav.item.foreground` | `{text.secondary}` |
| `nav.item.hover.background` | `{color.scale.neutral.50}` |
| `nav.item.active.background` | `{action.primary.subtle.background}` |
| `nav.item.active.foreground` | `{color.scale.teal.700}` |
| `nav.indicator` | `{color.signature.deep-teal}` |
| `link.foreground` | `{text.link}` |
| `link.hover.foreground` | `{color.scale.blue.700}` |
| `link.focus.ring` | `{focus.ring}` |
| `pagination.item.size` | `{control.height.sm}` |
| `pagination.item.foreground` | `{text.secondary}` |
| `pagination.item.radius` | `{radius.sm}` |
| `pagination.active.background` | `{action.primary.background}` |
| `pagination.active.foreground` | `{text.on-primary}` |
| `empty.icon.color` | `{text.muted}` |
| `loading.overlay` | `{background.overlay}` |

## 10. Adding or changing tokens

1. Reuse an existing token first; a near-duplicate needs a reason.
2. A new token or a changed value is a new DS decision (next number) in [README.md](README.md#decision-log); do not edit an approved row.
3. Generated tints/shades must be tagged **G** and traced to a fixed primitive.
4. Update [colors.md](colors.md), [components.md](components.md), and [framework-mapping.md](framework-mapping.md) together; re-run the checker.
