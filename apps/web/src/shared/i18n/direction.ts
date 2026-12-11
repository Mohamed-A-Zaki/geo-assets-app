export type Language = 'ar' | 'en';

export const languages: readonly Language[] = ['ar', 'en'];

export function isLanguage(value: unknown): value is Language {
  return value === 'ar' || value === 'en';
}

export function getDirection(language: Language): 'rtl' | 'ltr' {
  return language === 'ar' ? 'rtl' : 'ltr';
}
