import { defaultCssVariablesResolver, type CSSVariablesResolver } from '@mantine/core';
import { cssVariables } from './tokens';

/**
 * Exposes the GeoAssets tokens as `--geo-*` custom properties on top of the
 * Mantine defaults. Shared values are always available; scheme-dependent
 * semantic values are emitted for the active Mantine color scheme.
 */
export const cssVariablesResolver: CSSVariablesResolver = (theme) => {
  const defaults = defaultCssVariablesResolver(theme);

  return {
    variables: { ...defaults.variables, ...cssVariables.shared },
    light: { ...defaults.light, ...cssVariables.light },
    dark: { ...defaults.dark, ...cssVariables.dark },
  };
};

export default cssVariablesResolver;
