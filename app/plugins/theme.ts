import { storedTheme, themeColorMetas } from '~/utils/theme'

// The browser colour (theme-color metas), declared here only so that one set exists: the
// system's pair when prerendered, then the visitor's choice, which the head script applied
// before the first paint and the toggle changes (add-theme-toggle).
export default defineNuxtPlugin(() => {
  const choice = useThemeChoice()
  if (import.meta.client) choice.value = storedTheme(document.documentElement.getAttribute('data-theme'))
  useHead({ meta: () => themeColorMetas(choice.value) })
})
