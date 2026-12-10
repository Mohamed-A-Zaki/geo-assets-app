# Framework mapping

How the design system is wired in **React + Vite + TypeScript**, following the `tailwind-preset-mantine` and Fontsource documentation ([TDR-021](../tdrs/TDR-021-design-system-integration.md), [DS-040](README.md#ds-040)). The build tool is Vite ([TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md)); the Vite integration of the preset is used as documented.

## Dependencies

```sh
# UI + utilities
npm install @mantine/core @mantine/hooks @mantine/form
npm install @tabler/icons-react
npm install @fontsource/tajawal

# Styling
npm install tailwindcss @tailwindcss/vite
npm install tailwind-preset-mantine
```

The preset v4 targets Tailwind v4 + Mantine v7/v8/v9.

## 1. Theme (single value source)

`packages/design-system/src/theme.ts`:

```ts
import { createTheme } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'blue',
  primaryShade: { light: 8, dark: 6 },
  defaultRadius: 'md',
  fontFamily: "'Tajawal', sans-serif",
});

export default theme;
```

This is the only place design values are set. See [tokens.md](tokens.md).

## 2. Import the preset's all-in-one stylesheet

`packages/design-system/src/styles.css`:

```css
@import 'tailwind-preset-mantine';

/* Additional Mantine package styles go after the preset, as its docs describe. */
@import '@mantine/notifications/styles.layer.css';
```

- This is the preset's recommended all-in-one import: it includes Tailwind's theme, preflight, and utilities, Mantine's core styles, and the Mantine-derived Tailwind aliases.
- Do not also import `@mantine/core/styles.css` or `tailwindcss`.
- `MantineProvider` applies the custom theme at runtime, so the current overrides (blue primary, shade 8/6, Tajawal, radius `md`) need no generated stylesheet or Vite plugin.
- If the theme later adds custom keys (custom colors, spacing, or breakpoints), add the `tailwind-preset-mantine/vite` plugin, generate the stylesheet, and import that instead.

## 3. Import the stylesheet once

App entry `apps/web/src/main.tsx`:

```ts
import '@fontsource/tajawal/400.css';
import '@fontsource/tajawal/500.css';
import '@fontsource/tajawal/700.css';

import '@geo/design-system/styles.css';

// then render
```

- Import order: font CSS first, then the design-system stylesheet, then app-specific CSS.
- Additional Mantine package styles belong after the preset; they are grouped in `styles.css` above.

## 4. MantineProvider (RTL + theme)

`apps/web/src/app/providers.tsx`:

```tsx
import { MantineProvider, DirectionProvider } from '@mantine/core';
import { theme } from '@geo/design-system';

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <DirectionProvider initialDirection="rtl">
      <MantineProvider theme={theme} defaultColorScheme="light">
        {children}
      </MantineProvider>
    </DirectionProvider>
  );
}
```

- `DirectionProvider` is required for RTL ([rtl-and-i18n.md](rtl-and-i18n.md)).
- Notifications/Modals providers are added where those features are used, with their styles imported once.

## 5. Font loading

The Fontsource weight CSS imports above are the documented way to load Tajawal; Fontsource already declares the unicode-range faces and Vite emits the files. Do not hand-import `@fontsource/tajawal/files/*.woff2?url` or add manual preload links. Do not load fonts from a third-party CDN.

## Boundaries

- `packages/design-system` exports the Mantine `theme` (and the stylesheet); it contains **no** wrapper components.
- `apps/web` renders `MantineProvider`, imports fonts and the stylesheet, and uses `@mantine/core` directly.
- Do not create a second CSS entry point or a `--geo-*` layer.

## Alternatives (rejected by TDR-021)

- PostCSS integration instead of Vite: valid per the docs, but the project uses Vite; the Vite plugin is preferred.
- CLI fallback (`npx tailwind-preset-mantine <theme>`): only if the plugin is unavailable.
- A custom `@theme` bridged to `--geo-*`: superseded ([DS-036](README.md#ds-036), [DS-037](README.md#ds-037)).
