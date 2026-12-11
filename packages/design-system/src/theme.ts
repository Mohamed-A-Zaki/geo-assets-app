import { createTheme } from '@mantine/core';
import {
  borderWidth,
  breakpoints,
  colorRamps,
  colorScales,
  componentTokens,
  control,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  mantineRadius,
  mantineShadows,
  mantineSpacing,
  mantineZIndex,
  motion,
  radius,
  semanticColors,
  zIndex,
} from './tokens';

export const theme = createTheme({
  primaryColor: 'primary',
  primaryShade: { light: 8, dark: 6 },
  white: '#FFFFFF',
  black: colorRamps.neutral[900],
  colors: {
    primary: colorScales.primary,
    secondary: colorScales.secondary,
    neutral: colorScales.neutral,
    success: colorScales.success,
    warning: colorScales.warning,
    danger: colorScales.danger,
    info: colorScales.info,
    // Mantine uses `gray` for neutral surfaces and borders.
    gray: colorScales.neutral,
  },
  fontFamily: fonts.arabic,
  fontFamilyMonospace: fonts.mono,
  fontSizes: {
    xs: fontSizes.xs,
    sm: fontSizes.sm,
    md: fontSizes.md,
    lg: fontSizes.lg,
    xl: fontSizes.xl,
  },
  lineHeights: {
    xs: lineHeights.snug,
    sm: lineHeights.normal,
    md: lineHeights.normal,
    lg: lineHeights.relaxed,
    xl: lineHeights.relaxed,
  },
  fontWeights: {
    regular: fontWeights.regular,
    medium: fontWeights.medium,
    bold: fontWeights.bold,
  },
  headings: {
    fontFamily: fonts.arabic,
    fontWeight: fontWeights.bold,
    textWrap: 'wrap',
    sizes: {
      h1: { fontSize: fontSizes['4xl'], lineHeight: lineHeights.tight, fontWeight: fontWeights.bold },
      h2: { fontSize: fontSizes['3xl'], lineHeight: lineHeights.tight, fontWeight: fontWeights.bold },
      h3: { fontSize: fontSizes['2xl'], lineHeight: lineHeights.tight, fontWeight: fontWeights.bold },
      h4: { fontSize: fontSizes.xl, lineHeight: lineHeights.tight, fontWeight: fontWeights.bold },
      h5: { fontSize: fontSizes.lg, lineHeight: lineHeights.snug, fontWeight: fontWeights.medium },
      h6: { fontSize: fontSizes.md, lineHeight: lineHeights.snug, fontWeight: fontWeights.medium },
    },
  },
  spacing: mantineSpacing,
  radius: mantineRadius,
  defaultRadius: 'sm',
  shadows: mantineShadows,
  breakpoints,
  respectReducedMotion: true,
  components: {
    Button: {
      defaultProps: { radius: 'sm' },
      styles: { root: { height: control.height.md, borderRadius: radius.sm } },
    },
    ActionIcon: {
      defaultProps: { radius: 'sm' },
      styles: { root: { borderRadius: radius.sm } },
    },
    TextInput: {
      styles: { input: { height: control.height.md, borderRadius: radius.sm } },
    },
    PasswordInput: {
      styles: { input: { height: control.height.md, borderRadius: radius.sm } },
    },
    Select: {
      styles: { input: { height: control.height.md, borderRadius: radius.sm } },
    },
    Textarea: {
      styles: { input: { minHeight: control.height.md, borderRadius: radius.sm } },
    },
    Table: {
      styles: {
        th: { height: componentTokens.table.headerHeight },
        td: { height: componentTokens.table.rowHeight },
      },
    },
    Pagination: {
      styles: {
        control: {
          height: componentTokens.pagination.itemSize,
          minWidth: componentTokens.pagination.itemSize,
          borderRadius: componentTokens.pagination.radius,
        },
      },
    },
    Badge: {
      styles: { root: { borderRadius: componentTokens.badge.radius } },
    },
    Paper: {
      defaultProps: { radius: 'lg', shadow: 'xs' },
    },
    Modal: {
      defaultProps: { radius: 'lg' },
      styles: {
        content: {
          width: '100%',
          maxWidth: componentTokens.modal.width.md,
        },
      },
    },
    Tooltip: {
      defaultProps: { radius: 'md' },
    },
    NavLink: {
      styles: {
        root: {
          minHeight: componentTokens.nav.itemHeight,
          borderRadius: componentTokens.nav.radius,
        },
      },
    },
    AppShell: {
      styles: {
        navbar: { width: componentTokens.appShell.navbarWidth },
        header: { height: componentTokens.appShell.headerHeight },
      },
    },
  },
  other: {
    tokens: {
      borderWidth,
      motion,
      fontSizes,
      lineHeights,
      fontWeights,
      componentTokens,
      semanticColors,
      zIndex,
      mantineZIndex,
    },
  },
});

export default theme;
