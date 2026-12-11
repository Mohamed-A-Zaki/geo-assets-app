import type { MantineColorsTuple } from '@mantine/core';

/**
 * GeoAssets design tokens: the single source of every design value.
 * See SDD/design-system/tokens.md. Never copy these values into app code.
 */

export type ColorScaleName =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

/** A full 11-step primitive ramp. Steps 50-900 form the Mantine tuple; 950 is CSS-only. */
export interface ColorRamp {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
}

/** Primitive color ramps (SDD/design-system/tokens.md, "Color scales"). */
export const colorRamps: Record<ColorScaleName, ColorRamp> = {
  primary: {
    50: '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    300: '#93C5FD',
    400: '#60A5FA',
    500: '#3B82F6',
    600: '#2563EB',
    700: '#1D4ED8',
    800: '#1E40AF',
    900: '#1E3A8A',
    950: '#172554',
  },
  secondary: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#14B8A6',
    600: '#0D9488',
    700: '#0F766E',
    800: '#115E59',
    900: '#134E4A',
    950: '#042F2E',
  },
  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
    950: '#020617',
  },
  success: {
    50: '#F0FDF4',
    100: '#DCFCE7',
    200: '#BBF7D0',
    300: '#86EFAC',
    400: '#4ADE80',
    500: '#22C55E',
    600: '#16A34A',
    700: '#15803D',
    800: '#166534',
    900: '#14532D',
    950: '#052E16',
  },
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
    950: '#451A03',
  },
  danger: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
    950: '#450A0A',
  },
  info: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9',
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
    950: '#082F49',
  },
};

/** Builds the ten-step Mantine tuple from steps 50-900; step 950 stays CSS-only. */
function toMantineTuple(ramp: ColorRamp): MantineColorsTuple {
  return [
    ramp[50],
    ramp[100],
    ramp[200],
    ramp[300],
    ramp[400],
    ramp[500],
    ramp[600],
    ramp[700],
    ramp[800],
    ramp[900],
  ];
}

export const colorScales: Record<ColorScaleName, MantineColorsTuple> = {
  primary: toMantineTuple(colorRamps.primary),
  secondary: toMantineTuple(colorRamps.secondary),
  neutral: toMantineTuple(colorRamps.neutral),
  success: toMantineTuple(colorRamps.success),
  warning: toMantineTuple(colorRamps.warning),
  danger: toMantineTuple(colorRamps.danger),
  info: toMantineTuple(colorRamps.info),
};

/** Spacing primitives on a 4px base unit. */
export const spacing = {
  '0': '0',
  '1': '4px',
  '2': '8px',
  '3': '12px',
  '4': '16px',
  '5': '20px',
  '6': '24px',
  '7': '28px',
  '8': '32px',
  '9': '36px',
  '10': '40px',
  '11': '44px',
  '12': '48px',
  '14': '56px',
  '16': '64px',
  '20': '80px',
  '24': '96px',
} as const;

/** Mantine's five-key spacing scale mapped onto the 4px ramp. */
export const mantineSpacing = {
  xs: spacing['1'],
  sm: spacing['2'],
  md: spacing['4'],
  lg: spacing['6'],
  xl: spacing['8'],
} as const;

export const radius = {
  none: '0',
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  full: '9999px',
} as const;

/** Mantine's five-key radius scale (badge/avatar pills use `radius.full` directly). */
export const mantineRadius = {
  xs: radius.xs,
  sm: radius.sm,
  md: radius.md,
  lg: radius.lg,
  xl: radius.xl,
} as const;

export const borderWidth = {
  thin: '1px',
  thick: '2px',
} as const;

export const shadows = {
  0: 'none',
  1: '0 1px 2px rgb(2 6 23 / 0.05)',
  2: '0 2px 4px rgb(2 6 23 / 0.07)',
  3: '0 4px 8px rgb(2 6 23 / 0.09)',
  4: '0 8px 16px rgb(2 6 23 / 0.12)',
} as const;

/** Mantine's five-key shadow scale mapped onto shadow.1-shadow.4. */
export const mantineShadows = {
  xs: shadows[1],
  sm: shadows[2],
  md: shadows[3],
  lg: shadows[4],
  xl: shadows[4],
} as const;

export const motion = {
  duration: {
    instant: '0ms',
    fast: '100ms',
    normal: '150ms',
    slow: '200ms',
    slower: '250ms',
  },
  easing: {
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
    decelerate: 'cubic-bezier(0, 0, 0, 1)',
    accelerate: 'cubic-bezier(0.3, 0, 1, 1)',
  },
} as const;

export const zIndex = {
  base: 0,
  sticky: 100,
  dropdown: 200,
  overlay: 300,
  modal: 400,
  toast: 500,
  tooltip: 600,
} as const;

/** Mantine's five-key layer scale mapped onto the z-index tokens. */
export const mantineZIndex = {
  app: zIndex.base,
  modal: zIndex.modal,
  popover: zIndex.dropdown,
  overlay: zIndex.overlay,
  max: zIndex.tooltip,
} as const;

export const breakpoints = {
  xs: '36em',
  sm: '48em',
  md: '62em',
  lg: '75em',
  xl: '88em',
} as const;

export const layout = {
  container: {
    max: '1600px',
    narrow: '720px',
    form: '560px',
  },
  navbarWidth: '240px',
  headerHeight: '56px',
  contentPaddingX: {
    mobile: '16px',
    desktop: '24px',
  },
  contentPaddingY: '24px',
} as const;

export const control = {
  height: {
    xs: '24px',
    sm: '28px',
    md: '32px',
    lg: '36px',
    xl: '40px',
  },
  touchTarget: '44px',
} as const;

export const icon = {
  size: {
    sm: '16px',
    md: '20px',
    lg: '24px',
  },
} as const;

export const fonts = {
  arabic: '"Tajawal", "Noto Sans Arabic", "Segoe UI", system-ui, sans-serif',
  latin: '"Roboto", "Segoe UI", system-ui, sans-serif',
  mono: '"Roboto Mono", "SFMono-Regular", Consolas, monospace',
} as const;

export const fontSizes = {
  xs: '12px',
  sm: '14px',
  md: '16px',
  lg: '19px',
  xl: '23px',
  '2xl': '28px',
  '3xl': '33px',
  '4xl': '40px',
  '5xl': '48px',
} as const;

export const fontWeights = {
  regular: '400',
  medium: '500',
  bold: '700',
} as const;

export const lineHeights = {
  tight: '1.2',
  snug: '1.35',
  normal: '1.5',
  relaxed: '1.65',
  loose: '1.8',
} as const;

/** Component tokens (SDD/design-system/tokens.md, "Component tokens"). */
export const componentTokens = {
  button: {
    height: { sm: control.height.sm, md: control.height.md, lg: control.height.lg },
    paddingX: { sm: spacing['3'], md: spacing['4'], lg: spacing['5'] },
    radius: radius.sm,
    gap: spacing['2'],
  },
  input: {
    height: { sm: control.height.sm, md: control.height.md, lg: control.height.lg },
    paddingX: spacing['3'],
    radius: radius.sm,
  },
  field: {
    labelGap: spacing['1'],
    errorGap: spacing['1'],
  },
  table: {
    rowHeight: control.height.md,
    headerHeight: control.height.md,
    cellPaddingX: spacing['3'],
    cellPaddingY: spacing['1'],
  },
  card: {
    padding: spacing['4'],
    radius: radius.lg,
    shadow: shadows[1],
  },
  modal: {
    width: { sm: '400px', md: '560px', lg: '720px' },
    radius: radius.lg,
    padding: spacing['6'],
  },
  toast: {
    width: '360px',
    radius: radius.md,
    padding: spacing['3'],
  },
  badge: {
    height: { sm: '20px', md: '24px' },
    paddingX: spacing['2'],
    radius: radius.full,
  },
  pagination: {
    itemSize: control.height.md,
    radius: radius.sm,
  },
  nav: {
    itemHeight: control.height.md,
    itemPaddingX: spacing['3'],
    radius: radius.sm,
  },
  map: {
    marker: { size: '24px', selectedSize: '32px' },
    popup: { maxWidth: '280px', radius: radius.md },
  },
  appShell: {
    navbarWidth: layout.navbarWidth,
    headerHeight: layout.headerHeight,
    contentMaxWidth: layout.container.max,
    contentPaddingX: layout.contentPaddingX.desktop,
    contentPaddingY: layout.contentPaddingY,
  },
  emptyState: {
    padding: spacing['12'],
    iconSize: '48px',
  },
  skeleton: {
    radius: radius.sm,
  },
  dropzone: {
    minHeight: '160px',
    radius: radius.lg,
  },
  statCard: {
    padding: spacing['4'],
    valueSize: fontSizes['3xl'],
  },
} as const;

export interface SemanticColors {
  bg: {
    page: string;
    surface: string;
    surfaceMuted: string;
    overlay: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    subtle: string;
    inverse: string;
    link: string;
  };
  border: {
    default: string;
    strong: string;
    focus: string;
  };
  action: {
    primary: { bg: string; bgHover: string; bgActive: string; text: string };
    secondary: { bg: string; bgHover: string; text: string };
    ghost: { bgHover: string };
    danger: { bg: string; bgHover: string; text: string };
  };
  disabled: { bg: string; text: string };
  selection: { bg: string };
  status: {
    success: { fg: string; bg: string; border: string };
    warning: { fg: string; bg: string; border: string };
    danger: { fg: string; bg: string; border: string };
    info: { fg: string; bg: string; border: string };
  };
}

/** Semantic tokens per color scheme (SDD/design-system/tokens.md, "Semantic tokens"). */
export const semanticColors: { light: SemanticColors; dark: SemanticColors } = {
  light: {
    bg: {
      page: colorRamps.neutral[50],
      surface: '#FFFFFF',
      surfaceMuted: colorRamps.neutral[100],
      overlay: 'rgb(2 6 23 / 0.5)',
    },
    text: {
      primary: colorRamps.neutral[900],
      secondary: colorRamps.neutral[700],
      muted: colorRamps.neutral[600],
      subtle: colorRamps.neutral[500],
      inverse: '#FFFFFF',
      link: colorRamps.primary[700],
    },
    border: {
      default: colorRamps.neutral[300],
      strong: colorRamps.neutral[400],
      focus: colorRamps.primary[600],
    },
    action: {
      primary: {
        bg: colorRamps.primary[800],
        bgHover: colorRamps.primary[900],
        bgActive: colorRamps.primary[950],
        text: '#FFFFFF',
      },
      secondary: {
        bg: colorRamps.secondary[700],
        bgHover: colorRamps.secondary[800],
        text: '#FFFFFF',
      },
      ghost: { bgHover: colorRamps.neutral[100] },
      danger: {
        bg: colorRamps.danger[700],
        bgHover: colorRamps.danger[800],
        text: '#FFFFFF',
      },
    },
    disabled: { bg: colorRamps.neutral[200], text: colorRamps.neutral[600] },
    selection: { bg: colorRamps.primary[100] },
    status: {
      success: {
        fg: colorRamps.success[700],
        bg: colorRamps.success[50],
        border: colorRamps.success[200],
      },
      warning: {
        fg: colorRamps.warning[700],
        bg: colorRamps.warning[50],
        border: colorRamps.warning[200],
      },
      danger: {
        fg: colorRamps.danger[700],
        bg: colorRamps.danger[50],
        border: colorRamps.danger[200],
      },
      info: {
        fg: colorRamps.info[700],
        bg: colorRamps.info[50],
        border: colorRamps.info[200],
      },
    },
  },
  dark: {
    bg: {
      page: colorRamps.neutral[950],
      surface: colorRamps.neutral[900],
      surfaceMuted: colorRamps.neutral[800],
      overlay: 'rgb(0 0 0 / 0.6)',
    },
    text: {
      primary: colorRamps.neutral[50],
      secondary: colorRamps.neutral[300],
      muted: colorRamps.neutral[400],
      subtle: colorRamps.neutral[500],
      inverse: colorRamps.neutral[950],
      link: colorRamps.primary[400],
    },
    border: {
      default: colorRamps.neutral[700],
      strong: colorRamps.neutral[600],
      focus: colorRamps.primary[400],
    },
    action: {
      primary: {
        bg: colorRamps.primary[600],
        bgHover: colorRamps.primary[700],
        bgActive: colorRamps.primary[800],
        text: '#FFFFFF',
      },
      secondary: {
        bg: colorRamps.secondary[700],
        bgHover: colorRamps.secondary[800],
        text: '#FFFFFF',
      },
      ghost: { bgHover: colorRamps.neutral[800] },
      danger: {
        bg: colorRamps.danger[600],
        bgHover: colorRamps.danger[700],
        text: '#FFFFFF',
      },
    },
    disabled: { bg: colorRamps.neutral[800], text: colorRamps.neutral[500] },
    selection: { bg: colorRamps.primary[900] },
    status: {
      success: {
        fg: colorRamps.success[400],
        bg: colorRamps.success[950],
        border: colorRamps.success[800],
      },
      warning: {
        fg: colorRamps.warning[400],
        bg: colorRamps.warning[950],
        border: colorRamps.warning[800],
      },
      danger: {
        fg: colorRamps.danger[400],
        bg: colorRamps.danger[950],
        border: colorRamps.danger[800],
      },
      info: {
        fg: colorRamps.info[400],
        bg: colorRamps.info[950],
        border: colorRamps.info[800],
      },
    },
  },
};

type CssVariableMap = Record<`--${string}`, string>;

function kebabCase(name: string): string {
  return name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

/** Flattens a nested token object to `--geo-*` custom properties. */
function flatten(value: unknown, prefix: string[] = [], out: CssVariableMap = {}): CssVariableMap {
  if (typeof value === 'string' || typeof value === 'number') {
    out[`--geo-${prefix.map(kebabCase).join('-')}`] = String(value);
    return out;
  }

  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      flatten(child, [...prefix, key], out);
    }
  }

  return out;
}

/** Primitive color ramps as CSS variables, including the CSS-only 950 steps. */
const scaleVariables: CssVariableMap = Object.fromEntries(
  (Object.keys(colorRamps) as ColorScaleName[]).flatMap((name) =>
    (Object.entries(colorRamps[name]) as [string, string][]).map(
      ([step, value]) => [`--geo-color-${name}-${step}`, value] as const,
    ),
  ),
) as CssVariableMap;

const sharedVariables: CssVariableMap = {
  ...scaleVariables,
  ...flatten(spacing, ['space']),
  ...flatten(radius, ['radius']),
  ...flatten(borderWidth, ['border', 'width']),
  ...flatten(shadows, ['shadow']),
  ...flatten(motion, ['motion']),
  ...flatten(zIndex, ['z-index']),
  ...flatten(breakpoints, ['breakpoint']),
  ...flatten(layout, ['layout']),
  ...flatten(control, ['control']),
  ...flatten(icon, ['icon']),
  ...flatten(fonts, ['font', 'family']),
  ...flatten(fontSizes, ['font', 'size']),
  ...flatten(fontWeights, ['font', 'weight']),
  ...flatten(lineHeights, ['font', 'line-height']),
  ...flatten(componentTokens),
};

export const cssVariables = {
  shared: sharedVariables,
  light: flatten(semanticColors.light, ['color']),
  dark: flatten(semanticColors.dark, ['color']),
} as const;

export const tokens = {
  colorRamps,
  colorScales,
  semanticColors,
  spacing,
  mantineSpacing,
  radius,
  mantineRadius,
  borderWidth,
  shadows,
  mantineShadows,
  motion,
  zIndex,
  mantineZIndex,
  breakpoints,
  layout,
  control,
  icon,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  components: componentTokens,
  cssVariables,
} as const;

export type DesignTokens = typeof tokens;
