# Proposal

## Why

Below 1024 px the header holds no navigation at all: on a phone or a tablet, the openings hub, the blog and the tools are reachable only from the footer, at the bottom of long pages. The desktop menu also spends its room on "What's new", which matters little to a visitor who does not have the app yet, while the four free tools, pages that answer what players search for, are linked from the footer only.

## What Changes

- On screens narrower than 1024 px, the header shows a menu button (three bars). Pressing it opens a panel under the header with the same links as the desktop menu; pressing it again, pressing Escape, tapping outside the panel or following a link closes it.
- The header menu no longer links to "What's new". The link stays in the footer of every page.
- The header menu links to the tools page instead, after the blog.
- The menu label for the Free/Pro comparison becomes "Pro" in every language (it was "Gratuit et Pro", "Free and Pro", "Gratis y Pro", "Grátis e Pro", "Gratis und Pro"). The section it leads to keeps its content and its `#pricing` anchor.
- On a 320 px screen the header still shows the logo, the theme toggle, the language switcher and the menu button, without horizontal overflow.

Out of scope:

- The footer's links and order, the What's new page itself, the language switcher's behaviour and the floating download bar.
- New measurement events: opening the menu sends nothing; Play Store button events are unchanged.
- The comparison article and other GEO work (separate change `add-app-comparison`).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `landing-page`: the "Header menu" requirement changes (new link list, "Pro" label, no What's new, Tools added) and a new "Header menu on narrow screens" requirement covers the menu button and its panel below 1024 px.

## Impact

- Header component and the five locale files (`nav.pricing`, a new label for the tools link and accessible names for the menu button).
- No new dependency; the panel works before the page's JavaScript has loaded.
- JavaScript budget of the home page: a few hundred bytes at most.
