import { isAppLocale } from '~/utils/app-locales'

// What's new exists in the languages the app ships notes in (add-german-language D5);
// from any other language, its link leads to the English page.
export function useWhatsNewPath() {
  const { locale } = useI18n()
  const localePath = useLocalePath()
  return computed(() => localePath('/whats-new', isAppLocale(locale.value) ? locale.value : 'en'))
}
