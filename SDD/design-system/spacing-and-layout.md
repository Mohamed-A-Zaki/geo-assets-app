# Spacing and layout

Calm, data-dense admin surfaces built from the approved spacing scale in [tokens.md](tokens.md#4-spacing-radius-sizing).

## Spacing

- `space.1` is the base unit; all padding, gaps, and margins come from the `space.*` scale.
- Exceptions require a documented DS decision; do not use arbitrary pixel values.
- Table and map panels may use compact density tokens; forms and dialogs stay comfortable.

## Density

| Context | Row / control tokens |
|---|---|
| Forms, dialogs, auth | `control.height.md`; comfortable table tokens |
| Data tables, map side panels | `density.table.*.compact` |
| Icon buttons / map controls | `control.height.sm`…`lg`; map controls `target.map` |

## Grid and containers

- `grid.columns` is 12; gutter is `grid.gutter`; content max width is `grid.max-content`.
- Container tiers: `container.sm`, `container.md`, `container.lg`, `container.xl`, `container.full`.
- Auth screens use a centered card capped at `container.auth`.
- Breakpoints: `breakpoint.xs`, `breakpoint.sm`, `breakpoint.md`, `breakpoint.lg`, `breakpoint.xl` (Mantine-aligned; see [framework-mapping.md](framework-mapping.md)).

## Page patterns

| Pattern | Layout |
|---|---|
| Auth (register/login) | Centered `background.canvas`; single surface card at `container.auth`; logo/title, form, secondary link |
| App shell | `AppShell` with start-side sidebar (`nav.*`) + header; content uses `container.full` with `space.6` padding |
| List + detail | Table/list on the start side, detail panel or route on the end side; collapse to one column below `breakpoint.md` |
| Dashboard | Responsive grid of `Card` stats + chart/table panels; 12-column grid |
| Map workspace | Full-height map with overlay control cluster and a collapsible asset list panel; never cover markers with fixed panels |

## Rules

- Page section spacing: `space.6` between major sections, `space.4` inside cards, `space.2`–`space.3` between related controls.
- Use logical properties (`padding-inline`, `margin-block`, `inset-inline-start`) — never `left`/`right` for layout.
- Touch targets: minimum `target.min`; map controls at least `target.map`.
- Do not center long Arabic paragraphs; use `text-align: start`.

## Do / Don't

- Do reuse `space.*` for every gap and padding.
- Do keep the map area free of heavy chrome.
- Don't nest cards inside cards for depth; use `background.canvas` vs `background.surface`.
- Don't introduce a second grid or breakpoint set.
