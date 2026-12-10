import type { MantineColorsTuple } from '@mantine/core';

/**
 * Meridian design tokens: the single source of every design value.
 * See SDD/design-system/tokens.md. Never copy these values into app code.
 */

function mixHex(from: string, to: string, amount: number): string {
  const ratio = Math.min(1, Math.max(0, amount));
  const parse = (hex: string) => {
    const value = hex.replace('#', '');
    return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
  };
  const source = parse(from);
  const target = parse(to);
  const mixed = source.map((channel, index) =>
    Math.round(channel + (target[index]! - channel) * ratio),
  );

  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`.toUpperCase();
}

/** The original Meridian anchors. Preserved exactly; generated steps never replace them. */
export const colorPrimitives = {
  brand: {
    deepTeal: '#0E7C7B',
    signalBlue: '#2D6CDF',
    amber: '#F2A65A',
  },
  neutral: {
    ink: '#0B1F2A',
    slate: '#5C6B73',
    border: '#D9E1E6',
    cloud: '#F7F9FA',
    surface: '#FFFFFF',
  },
  status: {
    success: '#3F8F5B',
    warning: '#C97A1A',
    danger: '#C93C2C',
    info: '#2D6CDF',
  },
  map: {
    water: '#B9DDE8',
    land: '#E8DCC8',
    boundary: '#5C6B73',
    asset: '#0E7C7B',
    selected: '#F2A65A',
    cluster: '#2D6CDF',
  },
  chart: ['#2D6CDF', '#0E7C7B', '#F2A65A', '#7A5195', '#5B8C5A', '#E4572E', '#6C8EBF', '#B08968'],
} as const;

const LIGHT_STEPS = [0.92, 0.84, 0.7, 0.56, 0.4, 0.22] as const;
const DARK_STEPS = [0.12, 0.24, 0.36] as const;

/** Builds the ten-step Mantine scale with the original anchor at step 600. */
function createScale(anchor: string): MantineColorsTuple {
  const lighter = LIGHT_STEPS.map((amount) => mixHex(anchor, colorPrimitives.neutral.surface, amount));
  const darker = DARK_STEPS.map((amount) => mixHex(anchor, '#000000', amount));
  return [...lighter, anchor, ...darker] as unknown as MantineColorsTuple;
}

/** Neutral scale anchored to Surface (0), Cloud (1), Border (2), Slate (5), Ink (9). */
const neutralScale = [
  colorPrimitives.neutral.surface,
  colorPrimitives.neutral.cloud,
  colorPrimitives.neutral.border,
  mixHex(colorPrimitives.neutral.border, colorPrimitives.neutral.slate, 1 / 3),
  mixHex(colorPrimitives.neutral.border, colorPrimitives.neutral.slate, 2 / 3),
  colorPrimitives.neutral.slate,
  mixHex(colorPrimitives.neutral.slate, colorPrimitives.neutral.ink, 0.2),
  mixHex(colorPrimitives.neutral.slate, colorPrimitives.neutral.ink, 0.45),
  mixHex(colorPrimitives.neutral.slate, colorPrimitives.neutral.ink, 0.7),
  colorPrimitives.neutral.ink,
] as unknown as MantineColorsTuple;

export const colorScales = {
  brand: createScale(colorPrimitives.brand.deepTeal),
  accent: createScale(colorPrimitives.brand.signalBlue),
  amber: createScale(colorPrimitives.brand.amber),
  info: createScale(colorPrimitives.status.info),
  success: createScale(colorPrimitives.status.success),
  warning: createScale(colorPrimitives.status.warning),
  danger: createScale(colorPrimitives.status.danger),
  neutral: neutralScale,
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  7: '1.75rem',
  8: '2rem',
  9: '2.25rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
} as const;

/** Mantine spacing keys use the same 4px scale. */
export const mantineSpacing = {
  xs: spacing[1],
  sm: spacing[2],
  md: spacing[4],
  lg: spacing[6],
  xl: spacing[8],
} as const;

export const radius = {
  xs: '2px',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '9999px',
} as const;

export const borderWidth = {
  thin: '1px',
  thick: '2px',
} as const;

export const shadows = {
  xs: '0 1px 2px rgb(11 31 42 / 0.06)',
  sm: '0 1px 3px rgb(11 31 42 / 0.10)',
  md: '0 4px 12px rgb(11 31 42 / 0.12)',
  lg: '0 8px 24px rgb(11 31 42 / 0.16)',
  xl: '0 16px 48px rgb(11 31 42 / 0.20)',
} as const;

export const motion = {
  duration: {
    fast: '150ms',
    base: '200ms',
    slow: '300ms',
  },
  ease: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    exit: 'cubic-bezier(0.4, 0, 1, 1)',
  },
} as const;

export const fonts = {
  sans: 'Tajawal, "Segoe UI", system-ui, sans-serif',
  mono: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
} as const;

export const fontSizes = {
  xs: '0.75rem',
  sm: '0.875rem',
  md: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  h1: '2rem',
  h2: '1.75rem',
  h3: '1.5rem',
  h4: '1.25rem',
  h5: '1.125rem',
  h6: '1rem',
} as const;

export const lineHeights = {
  xs: '1.5',
  sm: '1.6',
  md: '1.7',
  lg: '1.65',
  xl: '1.5',
  heading: '1.35',
  label: '1.4',
  caption: '1.5',
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  bold: '700',
} as const;

export const typography = {
  bodySize: 'var(--geo-font-size-md)',
  labelSize: 'var(--geo-font-size-sm)',
  captionSize: 'var(--geo-font-size-xs)',
  labelWeight: 'var(--geo-font-weight-medium)',
  captionWeight: 'var(--geo-font-weight-regular)',
} as const;

const darkSurface = mixHex(colorPrimitives.neutral.ink, colorPrimitives.neutral.surface, 0.06);
const darkSurfaceMuted = mixHex(colorPrimitives.neutral.ink, colorPrimitives.neutral.surface, 0.1);
const darkTextMuted = mixHex(colorPrimitives.neutral.ink, colorPrimitives.neutral.cloud, 0.65);
const darkBorder = mixHex(colorPrimitives.neutral.ink, colorPrimitives.neutral.surface, 0.16);

export const semanticColors = {
  light: {
    background: colorPrimitives.neutral.cloud,
    surface: colorPrimitives.neutral.surface,
    surfaceMuted: colorPrimitives.neutral.cloud,
    text: colorPrimitives.neutral.ink,
    textMuted: colorPrimitives.neutral.slate,
    border: colorPrimitives.neutral.border,
    primary: colorPrimitives.brand.deepTeal,
    primaryHover: colorScales.brand[7],
    onPrimary: colorPrimitives.neutral.surface,
    focus: colorPrimitives.brand.deepTeal,
    placeholder: colorPrimitives.neutral.slate,
    overlay: 'rgb(11 31 42 / 0.45)',
  },
  dark: {
    background: colorPrimitives.neutral.ink,
    surface: darkSurface,
    surfaceMuted: darkSurfaceMuted,
    text: colorPrimitives.neutral.cloud,
    textMuted: darkTextMuted,
    border: darkBorder,
    primary: colorScales.brand[4],
    primaryHover: colorScales.brand[3],
    onPrimary: colorPrimitives.neutral.ink,
    focus: colorScales.brand[4],
    placeholder: darkTextMuted,
    overlay: 'rgb(7 20 27 / 0.65)',
  },
} as const;

function toCssVariables(
  values: Record<string, string | number>,
  prefix: string,
): Record<`--${string}`, string> {
  return Object.fromEntries(
    Object.entries(values).map(([name, value]) => [`--${prefix}${name}`, String(value)]),
  ) as Record<`--${string}`, string>;
}

function buildSharedVariables(): Record<`--${string}`, string> {
  const brand = toCssVariables(
    {
      'color-brand-deep-teal': colorPrimitives.brand.deepTeal,
      'color-brand-signal-blue': colorPrimitives.brand.signalBlue,
      'color-brand-amber': colorPrimitives.brand.amber,
      'color-neutral-ink': colorPrimitives.neutral.ink,
      'color-neutral-slate': colorPrimitives.neutral.slate,
      'color-neutral-border': colorPrimitives.neutral.border,
      'color-neutral-cloud': colorPrimitives.neutral.cloud,
      'color-neutral-surface': colorPrimitives.neutral.surface,
      'color-success': colorPrimitives.status.success,
      'color-warning': colorPrimitives.status.warning,
      'color-danger': colorPrimitives.status.danger,
      'color-info': colorPrimitives.status.info,
      'color-selected': colorPrimitives.brand.amber,
    },
    'geo-',
  );

  const map = toCssVariables(
    Object.fromEntries(
      Object.entries(colorPrimitives.map).map(([name, value]) => [`color-map-${name}`, value]),
    ),
    'geo-',
  );

  const chart = toCssVariables(
    Object.fromEntries(
      colorPrimitives.chart.map((value, index) => [`color-chart-${index + 1}`, value]),
    ),
    'geo-',
  );

  const space = toCssVariables(
    Object.fromEntries(Object.entries(spacing).map(([step, value]) => [`space-${step}`, value])),
    'geo-',
  );

  const radii = toCssVariables(
    Object.fromEntries(Object.entries(radius).map(([name, value]) => [`radius-${name}`, value])),
    'geo-',
  );

  const borders = toCssVariables(
    Object.fromEntries(
      Object.entries(borderWidth).map(([name, value]) => [`border-width-${name}`, value]),
    ),
    'geo-',
  );

  const elevation = toCssVariables(
    Object.fromEntries(Object.entries(shadows).map(([name, value]) => [`shadow-${name}`, value])),
    'geo-',
  );

  const timings = toCssVariables(
    {
      'duration-fast': motion.duration.fast,
      'duration-base': motion.duration.base,
      'duration-slow': motion.duration.slow,
      'ease-standard': motion.ease.standard,
      'ease-exit': motion.ease.exit,
    },
    'geo-',
  );

  const type = toCssVariables(
    {
      'font-family-sans': fonts.sans,
      'font-family-mono': fonts.mono,
      'font-size-xs': fontSizes.xs,
      'font-size-sm': fontSizes.sm,
      'font-size-md': fontSizes.md,
      'font-size-lg': fontSizes.lg,
      'font-size-xl': fontSizes.xl,
      'font-size-h1': fontSizes.h1,
      'font-size-h2': fontSizes.h2,
      'font-size-h3': fontSizes.h3,
      'font-size-h4': fontSizes.h4,
      'font-size-h5': fontSizes.h5,
      'font-size-h6': fontSizes.h6,
      'line-height-xs': lineHeights.xs,
      'line-height-sm': lineHeights.sm,
      'line-height-md': lineHeights.md,
      'line-height-lg': lineHeights.lg,
      'line-height-xl': lineHeights.xl,
      'line-height-heading': lineHeights.heading,
      'line-height-label': lineHeights.label,
      'line-height-caption': lineHeights.caption,
      'font-weight-regular': fontWeights.regular,
      'font-weight-medium': fontWeights.medium,
      'font-weight-bold': fontWeights.bold,
      'typography-body-size': typography.bodySize,
      'typography-label-size': typography.labelSize,
      'typography-caption-size': typography.captionSize,
      'typography-label-weight': typography.labelWeight,
      'typography-caption-weight': typography.captionWeight,
    },
    'geo-',
  );

  return { ...brand, ...map, ...chart, ...space, ...radii, ...borders, ...elevation, ...timings, ...type };
}

function buildSemanticVariables(
  values: (typeof semanticColors)['light'] | (typeof semanticColors)['dark'],
): Record<`--${string}`, string> {
  return toCssVariables(
    Object.fromEntries(
      Object.entries(values).map(([name, value]) => [
        `color-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
        value,
      ]),
    ),
    'geo-',
  );
}

export const cssVariables = {
  shared: buildSharedVariables(),
  light: buildSemanticVariables(semanticColors.light),
  dark: buildSemanticVariables(semanticColors.dark),
} as const;

export const tokens = {
  colors: colorPrimitives,
  colorScales,
  semanticColors,
  spacing,
  mantineSpacing,
  radius,
  borderWidth,
  shadows,
  motion,
  fonts,
  fontSizes,
  lineHeights,
  fontWeights,
  typography,
  cssVariables,
} as const;

export type DesignTokens = typeof tokens;
