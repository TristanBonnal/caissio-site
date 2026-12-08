# Tasks

## 1. Labels

- [x] 1.1 In the five locale files, set `nav.pricing` to "Pro", add `nav.tools` ("Outils", "Tools", "Herramientas", "Ferramentas", "Tools") and `nav.menu` ("Menu", "Menu", "Menú", "Menu", "Menü"), and drop `nav.whatsNew` if nothing else uses it (`footer.whatsNew` stays); verify `npm run check:content` passes (complete translations, no avoided phrase)

## 2. Header links

- [x] 2.1 Replace the header's hard-coded list with one computed array of the six links (features, Pro, FAQ, openings, blog, tools) rendered inline from `lg`, without What's new (design, "One link list"); verify at 1440 px in French and Spanish that the menu reads Fonctionnalités, Pro, FAQ, Ouvertures, Blog, Outils and ends with "Herramientas" → `/es/herramientas/`, and at 1024 px in French and German that it fits on one line next to the logo and the download button

## 3. Narrow-screen menu

- [x] 3.1 Add the menu button (`popovertarget`, 40 × 40 px, accessible name `nav.menu`, bars/cross icon switched by `:has(:popover-open)`) and the popover panel rendering the same array below `lg`, with the layout and reduced-motion behaviour of the design; verify at 375 px and 768 px that the button shows, the panel lists the six links in order with 44 px rows, sits above the floating bar, and that at 1024 px the button is gone
- [x] 3.2 Close the panel on a link click with one listener calling `hidePopover()`; verify at 375 px on `/en/` that tapping "FAQ" scrolls to the FAQ and closes the panel, also on a second tap of the same link, and that Escape closes it and leaves focus on the button
- [x] 3.3 Verify the panel works before hydration: with JavaScript disabled in the browser, the button opens the panel and its links navigate
- [x] 3.4 Below 640 px, reduce the header gap to 4 px and hide the language switcher's globe icon (design, "Fitting 320 px"); verify at 320 px in German and French that logo, theme toggle, language switcher and menu button sit on one row and `document.documentElement.scrollWidth` equals the viewport width

## 4. Integration

- [x] 4.1 Check keyboard use: Tab reaches the menu button with a visible focus ring in both themes, Enter opens the panel, Tab moves through its links; verify in light and dark at 375 px
- [x] 4.2 Verify `npm run build:release` keeps the home page under the 185 KB JavaScript budget in every language and the CSP build reports no new inline script or style hash to allow
- [x] 4.3 Lint, typecheck and `nuxt generate` green; the home page, an opening page, a blog article and the tools page checked in a browser at 375 px and 1440 px in French and German, no console or CSP error

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
