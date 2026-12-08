// The languages of the app's interface and notes (add-german-language D2, D5). The site
// speaks more: its pages in another language say so next to each Play Store button.
export const appLocales = ['fr', 'en', 'es', 'pt-br']

export function isAppLocale(locale: string) {
  return appLocales.includes(locale)
}
