import { createTheme } from '@mantine/core';
import {
  borderWidth,
  colorPrimitives,
  colorScales,
  fontSizes,
  fontWeights,
  fonts,
  lineHeights,
  mantineSpacing,
  motion,
  radius,
  shadows,
  typography,
} from './tokens';

export const theme = createTheme({
  primaryColor: 'brand',
  primaryShade: { light: 6, dark: 4 },
  white: colorPrimitives.neutral.surface,
  black: colorPrimitives.neutral.ink,
  colors: {
    brand: colorScales.brand,
    accent: colorScales.accent,
    amber: colorScales.amber,
    info: colorScales.info,
    success: colorScales.success,
    warning: colorScales.warning,
    danger: colorScales.danger,
    gray: colorScales.neutral,
    // Mantine aliases resolve to the Meridian roles.
    blue: colorScales.info,
    green: colorScales.success,
    yellow: colorScales.warning,
    red: colorScales.danger,
    teal: colorScales.brand,
  },
  fontFamily: fonts.sans,
  fontFamilyMonospace: fonts.mono,
  fontSizes: {
    xs: fontSizes.xs,
    sm: fontSizes.sm,
    md: fontSizes.md,
    lg: fontSizes.lg,
    xl: fontSizes.xl,
  },
  lineHeights: {
    xs: lineHeights.xs,
    sm: lineHeights.sm,
    md: lineHeights.md,
    lg: lineHeights.lg,
    xl: lineHeights.xl,
  },
  fontWeights: {
    regular: fontWeights.regular,
    medium: fontWeights.medium,
    bold: fontWeights.bold,
  },
  headings: {
    fontFamily: fonts.sans,
    fontWeight: fontWeights.bold,
    textWrap: 'wrap',
    sizes: {
      h1: { fontSize: fontSizes.h1, lineHeight: '1.3', fontWeight: fontWeights.bold },
      h2: { fontSize: fontSizes.h2, lineHeight: '1.3', fontWeight: fontWeights.bold },
      h3: { fontSize: fontSizes.h3, lineHeight: lineHeights.heading, fontWeight: fontWeights.bold },
      h4: { fontSize: fontSizes.h4, lineHeight: lineHeights.heading, fontWeight: fontWeights.bold },
      h5: { fontSize: fontSizes.h5, lineHeight: lineHeights.label, fontWeight: fontWeights.medium },
      h6: { fontSize: fontSizes.h6, lineHeight: lineHeights.label, fontWeight: fontWeights.medium },
    },
  },
  spacing: mantineSpacing,
  radius,
  defaultRadius: 'md',
  shadows,
  respectReducedMotion: true,
  other: {
    tokens: {
      borderWidth,
      motion,
      typography,
      mapColors: colorPrimitives.map,
      chartColors: colorPrimitives.chart,
    },
  },
});

export default theme;
