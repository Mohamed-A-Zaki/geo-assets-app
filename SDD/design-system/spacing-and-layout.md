# Spacing and layout

Layout is **Tailwind utilities** over Mantine components, using Mantine's spacing scale and breakpoints ([DS-040](README.md#ds-040), [DS-042](README.md#ds-042)). There is no custom spacing scale.

## Spacing

- Use Mantine spacing keys (`xs`, `sm`, `md`, `lg`, `xl`) through component props (`gap`, `p`, `m`) or Tailwind spacing utilities (`p-md`, `gap-md`) generated from the theme.
- Default to Mantine's base spacing (`md`) for page and card padding; keep forms comfortable.
- Do not use arbitrary pixel values; if a gap feels wrong, move along the scale.

## Breakpoints and containers

- Use Mantine's default breakpoints (`xs`, `sm`, `md`, `lg`, `xl`), which the preset exposes to Tailwind.
- Center auth screens in a single narrow card: use a Tailwind `max-w-*` utility or Mantine `Container size="xs"`.
- Content pages use a responsive container (`Container` or `mx-auto max-w-*`) and collapse to one column below `md`.

## Page patterns

| Pattern | Layout |
|---|---|
| Auth (register/login) | Centered single card on the neutral background; title, form, secondary link |
| App shell | `AppShell` with a start-side navbar/header; content in a responsive container |
| List + detail | List/table on the start side, detail panel or route on the end side; one column below `md` |
| Dashboard | Responsive grid of `Card` stats and panels; Mantine `SimpleGrid`/`Grid` or Tailwind grid |
| Map workspace | Full-height map with an overlay control cluster and a collapsible list panel; never cover markers with fixed panels |

## Rules

- Use logical utilities/properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) for RTL.
- Keep touch targets comfortable: Mantine `md` controls by default; do not shrink primary actions below the Mantine `sm` size.
- Do not center long Arabic paragraphs; align to `start`.

## Do / Don't

- Do reuse the Mantine spacing scale for every gap and padding.
- Do keep the map area free of heavy chrome.
- Don't nest cards inside cards for depth; use background vs surface.
- Don't introduce a second grid or breakpoint set.
