interface LocaleWithOgLocale {
  code: string
  language?: string
  ogLocale?: unknown
}

// The i18n module writes og:locale as the locale's language with "_" for "-" (`fr`, `pt_BR`);
// maps each such value to the locale's Open Graph locale (`fr_FR`, `pt_BR`).
export function ogLocaleByModuleValue(locales: readonly LocaleWithOgLocale[]): Map<string, string> {
  return new Map(locales
    .filter((locale): locale is LocaleWithOgLocale & { ogLocale: string } => typeof locale.ogLocale === 'string')
    .map(locale => [(locale.language ?? locale.code).replace(/-/g, '_'), locale.ogLocale]))
}
