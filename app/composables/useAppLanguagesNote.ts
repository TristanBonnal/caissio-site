import { isAppLocale } from '~/utils/app-locales'

// Whether the page's language is one the app lacks, so that its calls to action say which
// languages the app is in (add-german-language D2).
export function useAppLanguagesNote() {
  const { locale } = useI18n()
  return computed(() => !isAppLocale(locale.value))
}
