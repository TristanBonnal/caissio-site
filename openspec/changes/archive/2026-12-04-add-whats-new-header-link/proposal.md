# Proposal

## Why

The What's new page is only linked from the footer, so few visitors find it. The header menu already links the blog; listing What's new beside it shows that the app is alive from the first screen.

## What Changes

- The header menu (shown on screens 1024 px wide or more) gains a "Nouveautés" (What's new, Novedades, Novidades) entry after Blog, linking to the page in the visitor's language.

Out of scope: a mobile menu (the header has none under 1024 px; the footer link stays there).

## Capabilities

### New Capabilities

### Modified Capabilities
- `landing-page`: the header menu lists its entries, What's new included.

## Impact

- `app/components/SiteHeader.vue` and a `nav.whatsNew` string in the four locale files.
