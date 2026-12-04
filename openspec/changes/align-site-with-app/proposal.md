# Proposal

## Why

An audit of the site against the app (v1.0.11: its specs, store listing and Free/Pro rules) found the Free/Pro split right everywhere, but one of the app's strongest free features missing: the lichess and chess.com games a player syncs update their review schedule. A repertoire move found in a game counts as a review, and a move where they left their repertoire comes back for training. The site only shows the Pro side of it, "moves forgotten in games". The audit also found a few claims that lag behind the app.

## What Changes

- **Your games count as reviews**: a new feature section right after the daily training explains that each synced game updates the schedule. A move found in the game counts as reviewed, so it does not come back early. A move where the player left their repertoire comes back in the next session. The comparison table gets a free line for it, and the FAQ a question ("Do my games count for my reviews?"), in the four languages.
- **Themes**: "16 cosy themes" becomes 16 themes, 9 soft and 7 frosted glass (the app's group names), each light or dark.
- **Your games**: the games section also names games played over the board (entered move by move), imported from a PGN or a link, and grouped by event.
- **Learning**: the learning section mentions the optional progressive help, which shows a move's note before the player plays it during its first 4 days.
- Clean-up: the imported "errors by theme" screenshot that no page shows is no longer imported.

Out of scope: the "vous" form of address (the site's voice guide keeps it, unlike the app's "tu"), new screenshots, the hero and the trust strip, and claims about review counts saved (the simulation's 0.5 to 0.8 moves a day is real but too small to sell).

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `landing-page`: "Feature sections" gains the games-feed-the-schedule section and the updated themes wording; "Free and Pro comparison" gains the free line; "FAQ" gains the question.

## Impact

- `i18n/locales/{fr,en,es,pt-br}.json`: new section, comparison row and FAQ item; updated themes, games and learning copy.
- `app/utils/siteContent.ts`: new feature entry and comparison row; `FeatureIllustration.vue`: a new icon card for the section (no screenshot of this exists in the app).
- `scripts/import-screens.mjs` and `public/screens/*/weak.png`: the unused screen dropped.
- Source of truth: the app's `srs-scheduling` ("Moves found or missed in games") and `online-accounts` ("Synced games feed the schedule") specs.
