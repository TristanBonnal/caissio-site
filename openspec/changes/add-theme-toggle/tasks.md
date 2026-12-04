# Tasks

## 1. Theme logic

- [x] 1.1 Write `scripts/theme.test.mjs` first (stored choice read, invalid value ignored, blocked storage leaves the system theme, `nextTheme` stores a choice against the system and forgets one matching it, the head script sets `data-theme` and `theme-color` with fake `document`/`localStorage`), and see it fail with `npm test`
- [x] 1.2 Write `app/utils/theme.ts` (storage key, `nextTheme`, head script source) and verify `npm test` passes

## 2. Colours follow the chosen theme

- [x] 2.1 Rewrite the colours in `main.css` as `light-dark()` values with `color-scheme` on `:root` and `[data-theme]`, and convert the dark tweaks of `HeroSection.vue` and `FinalCta.vue`; verify in a browser that light and dark systems still render exactly as before (screenshots of the home page, both themes, before and after)
- [x] 2.2 Inject the head script through `app.head.script` and make `theme-color` follow it; verify with a stored `dark` on a light system that the first frame is dark (DevTools performance trace or a throttled reload) and that `npm run build:release` writes the script's hash in `.output/apache-csp.conf`

## 3. Toggle in the header

- [x] 3.1 Add the toggle button (both icons, CSS-picked, accessible name from `theme.toDark`/`theme.toLight` in the four locales) beside the language menu; verify at 320, 375 and 1440 px that it shows, fits, switches at once, survives a reload and that switching back to the system's theme removes `caissio:theme` from local storage
- [x] 3.2 Verify keyboard focus ring, the name read by the accessibility tree in French and English, and WCAG AA contrast of the icon in both themes (2026-12-04: icon 12.5:1 light, 13.7:1 dark; the site-wide focus ring, #D99B7F on #FBF2EB, is 2.1:1 in light, below the 3:1 of "Contrast", for every control: reported, not changed here)

## 4. Privacy page

- [x] 4.1 Add the theme choice to the sentence listing what the browser remembers, in the four `content/pages/*/privacy.md`, with the page's update date; verify `npm run check:content` passes and the four pages read naturally

## 5. Integration

- [x] 5.1 Lint, typecheck and `nuxt generate` green; home, a blog article, privacy and What's new pages checked in a browser at 375 px and 1440 px in both themes, with no console error and no CSP violation
