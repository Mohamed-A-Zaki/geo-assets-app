import { describe, expect, it } from 'vitest';
import i18n, { i18nReady } from '@/shared/i18n';
import { getDirection, isLanguage } from '@/shared/i18n/direction';
import ar from '@/shared/i18n/locales/ar.json';
import en from '@/shared/i18n/locales/en.json';

function flattenKeys(value: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (entry !== null && typeof entry === 'object' && !Array.isArray(entry)) {
      return flattenKeys(entry as Record<string, unknown>, path);
    }
    return [path];
  });
}

describe('i18n foundation', () => {
  it('defaults to Arabic with an RTL direction', async () => {
    await i18nReady;

    expect(i18n.language).toBe('ar');
    expect(getDirection('ar')).toBe('rtl');
    expect(i18n.t('nav.home')).toBe(ar.nav.home);
  });

  it('switches to English with an LTR direction', async () => {
    await i18n.changeLanguage('en');

    expect(i18n.language).toBe('en');
    expect(i18n.t('nav.home')).toBe(en.nav.home);
    expect(getDirection('en')).toBe('ltr');
  });

  it('keeps the Arabic and English resources in key parity', () => {
    expect(flattenKeys(ar).sort()).toEqual(flattenKeys(en).sort());
    expect(flattenKeys(ar)).toContain('status.needs_maintenance');
    expect(flattenKeys(ar)).toContain('role.system_admin');
  });

  it('rejects unknown language codes and falls back to English', async () => {
    expect(isLanguage('ar')).toBe(true);
    expect(isLanguage('en')).toBe(true);
    expect(isLanguage('fr')).toBe(false);

    await i18n.changeLanguage('fr');

    expect(i18n.language).toBe('en');
    expect(i18n.t('nav.home')).toBe(en.nav.home);
  });
});
