<script setup lang="ts">
import type { Theme } from '~/utils/theme'
import { nextTheme, storedTheme, themeStorageKey } from '~/utils/theme'

// Light/dark toggle (add-theme-toggle, design D3 and D4). The page is prerendered without the
// visitor's choice: CSS shows the right icon before hydration, the name follows on mount.
const { t } = useI18n()
const choice = useThemeChoice()
const shownTheme = ref<Theme>('light')
const darkQuery = '(prefers-color-scheme: dark)'

function systemPrefersDark() {
  return window.matchMedia(darkQuery).matches
}

function readShownTheme(): Theme {
  return storedTheme(document.documentElement.getAttribute('data-theme')) ?? (systemPrefersDark() ? 'dark' : 'light')
}

function toggle() {
  const { theme, store } = nextTheme(readShownTheme(), systemPrefersDark())
  try {
    if (store) localStorage.setItem(themeStorageKey, theme)
    else localStorage.removeItem(themeStorageKey)
  }
  catch {
    // Blocked storage: the page still switches, the choice is not kept.
  }
  if (store) document.documentElement.setAttribute('data-theme', theme)
  else document.documentElement.removeAttribute('data-theme')
  // The browser colour follows through the head (plugins/theme.ts).
  choice.value = store ? theme : null
  shownTheme.value = theme
}

let systemQuery: MediaQueryList | null = null
const followSystem = () => {
  shownTheme.value = readShownTheme()
}

onMounted(() => {
  shownTheme.value = readShownTheme()
  systemQuery = window.matchMedia(darkQuery)
  systemQuery.addEventListener('change', followSystem)
})

onBeforeUnmount(() => systemQuery?.removeEventListener('change', followSystem))
</script>

<template>
  <button
    type="button"
    class="theme-toggle grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-button text-ink hover:bg-tint"
    :aria-label="shownTheme === 'dark' ? t('theme.toLight') : t('theme.toDark')"
    @click="toggle"
  >
    <svg aria-hidden="true" viewBox="0 0 24 24" class="icon-moon h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" /></svg>
    <svg aria-hidden="true" viewBox="0 0 24 24" class="icon-sun h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
  </button>
</template>

<style scoped>
/* The icon of the theme a press switches to: a moon on light, a sun on dark. */
.icon-sun {
  display: none;
}

:root[data-theme="dark"] .icon-sun {
  display: block;
}

:root[data-theme="dark"] .icon-moon {
  display: none;
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) .icon-sun {
    display: block;
  }

  :root:not([data-theme="light"]) .icon-moon {
    display: none;
  }
}
</style>
