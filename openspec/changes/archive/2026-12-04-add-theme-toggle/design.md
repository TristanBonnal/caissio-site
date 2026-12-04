# Design

## Context

The colours live as custom properties on `:root` in `app/assets/css/main.css`, with a `@media (prefers-color-scheme: dark)` block overriding them. Two components carry their own dark tweak the same way (`HeroSection.vue`: reflection opacity; `FinalCta.vue`: card border). The `theme-color` meta pair in `nuxt.config.ts` uses `media` queries. The site is prerendered and served with a strict Content-Security-Policy whose inline-script hashes `scripts/build-csp.mjs` computes from the built HTML, so any inline script is allowed once built. The site already keeps two choices in `localStorage` (language banner dismissed, measurement opt-out), and the privacy page lists them.

## Goals / Non-Goals

**Goals:**
- One source of truth for each colour: no second copy of the dark palette for "chosen dark".
- No flash of the wrong theme, including on the first page of a visit with a stored choice.
- The resolution logic (stored choice vs system) tested with `node --test`, like the measurement rules.

**Non-Goals:**
- Syncing the choice across tabs while they are open (the next page load picks it up).

## Decisions

### D1. Colours declared once with `light-dark()`, the theme set through `color-scheme`
Each colour becomes `--c-canvas: light-dark(#fbf2eb, #0b2230)`, and so on. `:root` keeps `color-scheme: light dark` (the system decides); `:root[data-theme="light"]` sets `color-scheme: light` and `:root[data-theme="dark"]` sets `color-scheme: dark`. The two component tweaks become `light-dark()` values too. Without JavaScript no attribute is set and the system decides, as the spec asks. The two component tweaks are not colours (a reflection opacity) or must not change the light layout (the final card has no border in light, and a transparent one would add 2 px), so they use `:root[data-theme="dark"]` plus the dark media query on `:root:not([data-theme="light"])`. Tailwind's Lightning CSS lowers `light-dark()` into `--lightningcss-light/dark` variables switched by `color-scheme`, including the `[data-theme]` rules, so the theme also works in browsers without `light-dark()`.
- Rejected: keeping the media block and adding a `[data-theme="dark"]` copy of it, which duplicates 15 colours and lets the copies drift; and having the script always set the attribute and dropping the media query, which breaks the no-JavaScript case.
- `light-dark()` is Baseline since May 2024 (Chrome 123, Firefox 120, Safari 17.5). Older browsers get no colour at all, which is worse than the wrong theme: see Risks.

### D2. A blocking inline script in `<head>` applies the stored choice
A script of a few lines in the head reads `localStorage['caissio:theme']` (`light` or `dark`), and when present sets `data-theme` on `<html>` at once and the `theme-color` metas' content at `DOMContentLoaded` (the head renders sync scripts before the metas). It sits in a `try` so that blocked storage leaves the system theme. Its source is one exported string in `app/utils/theme.ts`, injected through `app.head.script`, so `build:csp` hashes it like any inline script.
- Rejected: a Nuxt client plugin, which runs after hydration and so after first paint: a visible flash on every page of a visitor who chose against their system; and `@nuxtjs/color-mode`, a module and runtime code for what fits in a few lines.

### D2b. The browser colour through the head
The two `theme-color` metas are declared once, in a universal plugin, as a function of a shared state (`useThemeChoice`): the system's pair when prerendered, the visitor's choice once the client starts. The toggle changes the state and the head follows, page after page.
- Rejected: declaring them in `nuxt.config.ts` and setting their content from the toggle, which the client head overwrote on hydration and navigation; and keyed metas in both places, which the client could not match with the prerendered tags and doubled.

### D3. Two states, forgetting a choice that matches the system
Pressing the toggle shows the other theme at once (set the attribute and the meta). If the new theme equals what `prefers-color-scheme` asks, the stored key is removed and the attribute dropped; otherwise the theme is stored. The logic is a pure function `nextTheme(current, systemPrefersDark)` returning the theme to show and whether to store it, tested in `scripts/theme.test.mjs`.
- Rejected: always storing the choice, which freezes the theme forever for a visitor whose system later switches with the hour; and a three-state toggle (System / Light / Dark), which the maintainer declined: one more press for the common case.

### D4. The button
An icon button in the header, between the logo's spacer and the language menu, 40 × 40 px (header controls are 40 px tall), shown at every width. It renders the icon for the theme it switches to (moon on light, sun on dark) and its accessible name from the locales (`theme.toDark` / `theme.toLight`). Since the page is prerendered without knowing the choice, both icons are in the HTML and CSS shows the right one (`:root[data-theme="dark"]`, or the dark media query on `:root:not([data-theme="light"])`), so the button is right before hydration; the accessible name is updated on mount.
- Rejected: rendering one icon from component state, which shows the wrong icon until hydration for every visitor in dark.

### D5. No transition on switch
Colours change at once; the header's own `transition` on borders stays, the rest has none on colour. Animating every colour on the page costs paint time and the app does not animate its theme change either.

## Risks / Trade-offs

- [A browser without `light-dark()` (before 2024) shows no colours] → The production audience is phones and recent desktops; the Matomo browser report shows the share. If it matters, a `@supports not (color: light-dark(#000, #fff))` block with the light palette restores a readable page.
- [Blocked `localStorage` (strict private modes)] → The script and the toggle catch the error; the toggle still switches the current page, the choice is simply not kept.
- [Inline script changed without rebuilding the CSP] → `build:release` always runs `build:csp` after `generate`; the CSP test already covers inline scripts.

## Migration Plan

Ships with the next push to `main`. Rollback is a revert: a stored `caissio:theme` key left behind is then ignored.
