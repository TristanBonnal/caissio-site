# Design

## Context

The header (`SiteHeader.vue`) renders its six-link menu only from `lg` (1024 px); below that it holds the logo, the theme toggle, the language switcher (a `<details>` menu that closes on route change) and, from 768 px, the download button. Below 768 px the download button lives in the floating bar (`z-index: 45`), the header being `z-index: 40`. Pages are prerendered and hydrate later, so anything that needs Vue to react does nothing on a tap made before hydration. Requirements are in `specs/landing-page/spec.md`.

## Goals / Non-Goals

**Goals:**
- One list of header links feeding both the inline menu and the narrow-screen panel.
- A panel that opens, closes on Escape and on a tap outside without waiting for hydration.

**Non-Goals:**
- A full-screen or animated drawer, focus trapping, scroll locking: the panel is a short list, not a modal.
- Changing the language switcher's own menu.

## Decisions

### Panel built on the native Popover API
The menu button is a `<button popovertarget="site-menu">` and the panel a `<nav id="site-menu" popover>`. The browser opens and closes it without JavaScript, closes it on Escape and on a tap outside (light dismiss), exposes the button's expanded state to assistive technologies, puts the panel in the top layer (above the floating bar without any z-index), and returns focus to the button when it closes with focus inside. Popover is supported by every browser released since April 2024 (Chrome 114, Safari 17, Firefox 125).

Rejected:
- `<details>`, as in the language switcher: also opens without JavaScript, but closes on Escape or a tap outside only with script, and stays under the floating bar unless z-indexes are reshuffled.
- A Vue `ref` toggled by a button: dead until hydration, which the spec forbids, and Escape, outside tap and focus return would all be hand-written.
- `<dialog>` opened with `showModal()`: needs JavaScript; the declarative `command`/`commandfor` alternative is too recent to rely on.

### Closing on a link
Light dismiss does not fire for clicks inside the panel, so one click listener on the panel calls `hidePopover()` when the target is a link. It covers links to another page and links to a section of the same page, including a second tap on the same anchor, which a watcher on `route.fullPath` (the language switcher's approach) would miss. Before hydration, a link to another page loads that page anyway; only a same-page anchor tapped before hydration leaves the panel open, which is acceptable.

### Icon state from CSS
The button shows three bars, and a cross while the panel is open, switched by `.site-header:has(#site-menu:popover-open)`. No state to keep in sync. Rejected: a Vue `isOpen` mirror updated on the `toggle` event, which adds script for something CSS already knows.

### Panel layout
The UA popover styles (centered, border, inset) are reset; the panel is `position: fixed` under the 64 px header, inset 12 px from each side, with the card surface, radius 24 and the raised shadow of the language menu, links 44 px tall in the header's display font. Under `prefers-reduced-motion: no-preference` it fades and slides 8 px in 160 ms with `@starting-style`; otherwise it appears at once.

### One link list
The six links (features, Pro, FAQ, openings, blog, tools) become one computed array in the header, rendered twice: inline from `lg`, in the panel below. Labels come from `nav.*`: `nav.pricing` becomes "Pro" in all five locales, and new keys `nav.tools` ("Outils", "Tools", "Herramientas", "Ferramentas", "Tools") and `nav.menu` ("Menu", "Menu", "Menú", "Menu", "Menü") for the button's accessible name. `footer.tools` keeps its longer label. `useWhatsNewPath` is no longer used by the header.

Rejected: a separate mobile-menu component with its own list, which would let the two menus drift.

### Fitting 320 px
At 320 px the row has 280 px (20 px side padding). Logo ≈ 125 px, toggle 40, language switcher ≈ 76, menu button 40 and three 12 px gaps make ≈ 317 px. Below 640 px the header gap drops to 4 px and the language switcher's summary hides its globe icon (keeping the language code and its accessible name), which brings the row to ≈ 255 px. Measured in the browser at apply time.

Rejected: moving the language switcher into the panel (a second tap to change language on every phone), hiding the "Caïssio" wordmark (the name is what a first-time visitor needs to see).

## Risks / Trade-offs

- [A browser without Popover support shows a button that does nothing] → every link in the menu is also in the footer; the share of such browsers is small and shrinking.
- [The panel is not modal: the page can scroll under it] → it is fixed under the header and closes on any tap outside, so it never covers content for long.
- [The 320 px estimate is off by a few pixels in German] → the spec's 320 px scenario is checked in German at apply time; if needed the header gap goes to 0 and the toggle's and button's padding take the slack.
