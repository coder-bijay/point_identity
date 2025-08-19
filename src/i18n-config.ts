export const i18n = {
  defaultLocale: 'en',
  locales: ['en', 'fr', 'de', 'it', 'pt', 'es', 'ja', 'kr', 'zh'],
} as const;

export type Locale = (typeof i18n)['locales'][number];
