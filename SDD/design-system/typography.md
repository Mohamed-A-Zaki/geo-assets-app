# Typography

Arabic-first, RTL-first typography. The UI font is **Tajawal** ([DS-011](README.md#ds-011)); technical values use a system monospace stack. Everything is expressed through the Mantine theme (`fontFamily`, `fontFamilyMonospace`) and Mantine's default type scale ([DS-042](README.md#ds-042), [DS-044](README.md#ds-044)).

## Families

| Role | Theme key | Notes |
|---|---|---|
| UI (Arabic + Latin) | `fontFamily` | **Tajawal**, then system fallbacks. Covers headings, body, buttons, tables, forms. |
| Mono (codes, IDs, coordinates) | `fontFamilyMonospace` | System monospace stack; always rendered with `dir="ltr"`. |

## Type scale

Use Mantine's default scale; do not define a custom scale:

- Sizes: `xs`, `sm`, `md`, `lg`, `xl` (components) and headings `h1`–`h6`.
- Default body size: `md`.
- Weights: regular, medium (labels/emphasis), bold (headings). Tajawal has no 600; do not fake it.
- Line heights: Mantine defaults; keep generous line height for Arabic diacritics.

## Loading Tajawal with Fontsource

Self-host the font through `@fontsource/tajawal`; do not use a runtime third-party font CDN. Follow the Fontsource usage documentation:

1. Install the package in the web app:
   ```sh
   npm install @fontsource/tajawal
   ```
2. Import the weight stylesheets you use in the app entry (`apps/web/src/main.tsx`), before the application styles:
   ```ts
   import '@fontsource/tajawal/400.css';
   import '@fontsource/tajawal/500.css';
   import '@fontsource/tajawal/700.css';
   ```
3. Do not hand-import `@fontsource/tajawal/files/*.woff2?url` or build manual `<link rel="preload">` links; Fontsource's CSS already declares the unicode-range faces and Vite emits the font files. Add preloads only if a later decision calls for them.
4. Set `fontFamily: 'Tajawal, system-ui, …'` in the Mantine theme so Mantine components and Tailwind `font-sans` resolve to the same family.

Font loading belongs to the design-system task ([TASK-003](../tasks/TASK-003-design-system-foundation.md)), not a separate task ([DS-044](README.md#ds-044)).

## Arabic and mixed text

- No letter-spacing for Arabic.
- Use the `ar-EG` locale for user-facing numbers and dates; keep technical values (IDs, coordinates, codes) in Latin digits with `dir="ltr"`.
- Keep a space around inline Latin tokens; test mixed Arabic/Latin lines.
- Do not uppercase Arabic; casing applies to Latin acronyms only.

## Mono usage

- Use `fontFamilyMonospace` for UUIDs, asset codes, coordinates, API values, and code.
- Wrap these values in `dir="ltr"` (or an isolating element) so bidirectional text cannot reorder them.
- Coordinates are shown readably; GeoJSON exchange keeps `[longitude, latitude]`.

## Do / Don't

- Do use one weight step for emphasis, not three.
- Do keep headings short; Arabic headings expand, so allow wrapping.
- Don't use monospace for normal Arabic prose.
- Don't stretch or condense Tajawal.
- Don't add a custom type scale.
