// Light/dark choice (design D2 and D3 of add-theme-toggle): pure functions and the head
// script, so that node --test checks them (scripts/theme.test.mjs).

export type Theme = 'light' | 'dark'

export const themeStorageKey = 'caissio:theme'

const themeColors: Record<Theme, string> = { light: '#FBF2EB', dark: '#0B2230' }

export function storedTheme(value: string | null | undefined): Theme | null {
  return value === 'light' || value === 'dark' ? value : null
}

// The theme a press shows, and whether to keep it: a choice matching the system is forgotten,
// so that the site follows the system again.
export function nextTheme(current: Theme, systemPrefersDark: boolean): { theme: Theme, store: boolean } {
  const theme: Theme = current === 'dark' ? 'light' : 'dark'
  const systemTheme: Theme = systemPrefersDark ? 'dark' : 'light'
  return { theme, store: theme !== systemTheme }
}

// Contents of the two theme-color metas (media light, media dark).
export function themeColorContents(choice: Theme | null): Record<Theme, string> {
  if (!choice) return { ...themeColors }
  return { light: themeColors[choice], dark: themeColors[choice] }
}

// The two theme-color metas, one per media query.
export function themeColorMetas(choice: Theme | null) {
  const contents = themeColorContents(choice)
  return (['light', 'dark'] as const).map(scheme => ({
    name: 'theme-color',
    content: contents[scheme],
    media: `(prefers-color-scheme: ${scheme})`,
  }))
}

// Runs in <head> before the first paint, on every page. The head places it before the
// theme-color metas, so these follow once the document is parsed.
export const themeHeadScript = `try{var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);var c=t==="dark"?${JSON.stringify(themeColors.dark)}:${JSON.stringify(themeColors.light)};document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",c)})})}}catch(e){}`
