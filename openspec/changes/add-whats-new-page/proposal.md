# Proposal

## Why

Caïssio ships often (five versions between 26 November and 2 December 2026), and each version's notes already exist in the app, written for players in four languages. Showing them on the site tells visitors and store reviewers the app is alive, gives returning players a place to see what changed, and adds a page that is updated with every release without new writing.

## What Changes

- Visitors open "Nouveautés" (What's new, Novedades, Novidades) from the footer and see every version of the app, newest first: version number, release date in their language's format, and the points of that version as the app shows them, with the latest version marked and a Play Store button.
- The page exists in the four languages, at `/whats-new/` under each language prefix, with its own title, description, hreflang and sitemap entry like every page.
- The data comes from the app repo: one command imports the versions, dates and notes into the site; the content check fails if a version lacks one of the four languages.

Out of scope: an RSS or Atom feed, automatic import triggered by an app release (the app repo is private and separate), notes for versions before the closed test (1.0.7).

## Capabilities

### New Capabilities
- `whats-new`: the page listing the app's versions and their notes, and how its data is imported from the app repo.

### Modified Capabilities
- `landing-page`: the footer links to the What's new page.

## Impact

- New page, footer link, i18n strings for the page in four languages.
- New `scripts/import-changelog.mjs` (reads the app repo's `lib/features/settings/changelog.dart` and `lib/core/l10n/app_{fr,en,es,pt}.arb`), its output data file, and a content check rule.
