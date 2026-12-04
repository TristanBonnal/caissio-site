# Design

## Context

`SiteHeader.vue` holds a menu of four entries (features, pricing, FAQ, blog), hidden under the `lg` breakpoint. Labels come from `nav.*` keys.

## Decisions

### D1. A `nav.whatsNew` key, same label as the footer
The header gets its own `nav.whatsNew` key, like `nav.blog` beside `footer.blog`, so each place can change wording on its own. Its values match the footer's.

### D2. Placement after Blog
The two entries that lead off the home page come last, in-page anchors first. The menu fits at 1024 px in the four languages; this is checked in a browser.

## Risks / Trade-offs

- [The longest labels (Spanish, Portuguese) crowd the header at 1024 px] → checked at 1024 px; if it wraps, the gap between entries shrinks.
