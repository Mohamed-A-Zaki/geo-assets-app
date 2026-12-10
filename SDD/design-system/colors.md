# Colors

A **modern minimalistic** palette with **one blue accent**; everything else is quiet neutral. Colors come from Mantine's built-in palettes, so there is no custom color scale to maintain ([DS-041](README.md#ds-041), [TDR-021](../tdrs/TDR-021-design-system-integration.md)).

## Roles

| Role | Mantine palette / key | Use |
|---|---|---|
| Primary / accent | `blue` (`primaryColor`) | Primary buttons, links, active navigation, selected states, focus |
| Neutral surface | `gray` light steps / `dark` in dark mode | App background, cards, borders, text |
| Text | `gray` dark steps (light mode) | Body, headings, labels, muted text |
| Success | `green` | Positive status, confirmations |
| Warning | `yellow` | Caution status |
| Danger | `red` | Errors, destructive actions, validation |
| Info | `blue` | Informational messages |

Use Mantine semantics, not raw hex: `<Button color="blue">`, `<Badge color="green">`, `<Text c="dimmed">`, or Tailwind aliases generated from the theme (`bg-blue-800`, `text-gray-700`, `border-gray-300`).

## State colors

| State | Use |
|---|---|
| Hover | Mantine darkens/lightens the chosen shade automatically (`light`/`filled` variants). |
| Active / selected | `blue` with a non-color cue (icon, check, or bold label). |
| Disabled | Mantine's disabled styling (`opacity`); never rely on color alone. |
| Focus | Mantine's default focus ring (blue). Do not remove it ([accessibility.md](accessibility.md)). |
| Error | `red` text + border + icon; never color alone. |

## Status

- Pair every status color with a text label and/or an icon.
- Use `light`/`outline`/`filled` variants consistently per context; do not invent new status colors.
- Do not use red for anything other than errors/destructive actions.

## Map and data visualization

Map and chart palettes are not part of this design system yet. [FEAT-005](../features/FEAT-005-geospatial-map.md) and [TDR-006](../tdrs/TDR-006-maps.md) decide map colors; data-viz series use the Mantine palette in order until a later decision defines a set.

## Contrast

- The exact pairs are verified during implementation against WCAG 2.2 AA ([accessibility.md](accessibility.md)).
- For normal text on a light surface, use Mantine `blue` shade 8 (`bg-blue-800`) or darker; shade 6 (`bg-blue-600`, ≈3.5:1) is for large text, icons, and UI accents, not small body text.
- Filled primary controls use `primaryShade` from the theme (Mantine `blue` shade 8 in light mode) so white labels stay readable.
- Never encode meaning with color alone.

## Do / Don't

- Do let blue mark the one primary action and the active state.
- Do keep surfaces and borders neutral so content and status read clearly.
- Don't add a second accent hue.
- Don't use status colors as decoration.
- Don't hard-code hex values in components.
