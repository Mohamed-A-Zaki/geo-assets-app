# RTL and internationalization

The MVP is **Arabic-only, RTL-first** ([DS-025](README.md#ds-025), [DS-026](README.md#ds-026), [DS-045](README.md#ds-045)). The layout is built for RTL from the start and is LTR-ready later.

## Document and providers

```html
<html lang="ar" dir="rtl">
```

```tsx
import { DirectionProvider } from '@mantine/core';

<DirectionProvider initialDirection="rtl">
  <MantineProvider theme={theme} defaultColorScheme="light">
    {/* app */}
  </MantineProvider>
</DirectionProvider>
```

- Set `dir="rtl"` on the document and provide Mantine's `DirectionProvider`.
- Use logical Tailwind utilities: `ms-*`/`me-*`, `ps-*`/`pe-*`, `start-*`/`end-*`, `text-start`/`text-end`, `border-s`/`border-e`.
- Avoid `left`/`right`, `ml-*`/`mr-*`, `pl-*`/`pr-*` in product UI; use logical equivalents.

## Locale

- User-facing locale: `ar-EG` for numbers, dates, plurals.
- Technical values (emails, URLs, IDs, coordinates, codes, API values) stay Latin and `dir="ltr"`; add `dir="ltr"` on an isolating element or use `unicode-bidi: isolate`.
- Leaflet and the map are geographic and must not be mirrored.
- Do not hard-code Arabic strings in components; centralize copy so it can be tuned and later translated.

## Bidirectional text

- Keep a space around inline Latin tokens inside Arabic sentences.
- Use `dir="ltr"` on `<bdi>`/spans for emails, URLs, file names, UUIDs, and coordinates.
- Test mixed Arabic/Latin lines, especially form errors and table cells.

## Directional icons

Mirror directional icons when the UI flips; never mirror non-directional icons, media, or the map ([iconography.md](iconography.md)).

## Future LTR

- Use logical properties everywhere so a future `dir="ltr"` switch needs no layout edits.
- Keep direction-dependent assets (arrows, chevrons) swappable via the icon mirroring list.

## Do / Don't

- Do set `lang`/`dir` and `DirectionProvider` at the root.
- Do use logical spacing and border utilities.
- Don't mirror the map or geographic data.
- Don't place raw Latin IDs inside Arabic text without LTR isolation.
