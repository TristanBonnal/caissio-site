# Proposal

## Why

Every page of the site, and every search it can win, exists in four languages. A fifth language opens a new set of searches for openings, methods and tools, with all the content already written in the other four as its base.

German is proposed first:
- Germany has one of the largest club scenes in chess;
- the app's competitors publish little or nothing in German (none appears in German in the app repo's competitor review);
- the site's opening pages, guides and tools carry over naturally.

The choice is to be confirmed by the maintainer (task 1.1). If he picks another language, the change keeps its shape with that language's values.

## What Changes

- German-speaking visitors find the whole site in German under `/de/`: home page, opening pages, guides, tools, studies, About, feedback, privacy policy and legal notice. Each is written natively in German, addressing the reader as "du", with German paths (`/de/eroeffnungen/caro-kann/`, `/de/tools/`, `/de/ueber/`).
- German pages say plainly that the app itself is in English, French, Spanish and Portuguese, next to each Play Store button and in the FAQ, since the app does not exist in German.
- The language switcher lists Deutsch; hreflang, the sitemap and the language banner on the French home page include German.
- The opening pages' names, chapter names and move notes, which the app does not have in German, come from a German translation kept in the site and checked for completeness at import.
- What's new stays in the four languages the app ships notes in; German pages link to the English one.

Out of scope:
- translating the app or its Play Store listing into German (app repo and Play Console);
- languages other than German;
- German-only content that has no counterpart in the four languages.

## Capabilities

### New Capabilities
None.

### Modified Capabilities
- `localization`: German is served under `/de/` with every page that exists in the four languages; the switcher, banner, translations and formats include German; German pages state the app's languages.
- `seo`: hreflang and titles include German; the home page's German keywords.
- `editorial-voice`: the voice guide gains German, addressed as "du".
- `whats-new`: no German page; German pages lead to the English one.
- `blog`: the guides and the FSRS article are also published in German.
- `opening-pages`: German texts of the app's starter material come from the site's own German translation, checked at import.

## Impact

- Depends on every change before it in the plan (`seo-foundations`, `add-opening-pages`, `add-free-tools`, `publish-opening-depth-study`): German covers what they publish. A change applied after this one writes German too.
- New: `i18n/locales/de.json`; German Markdown for every article, page, opening and tool; `i18n/starters-de.json` (starter names, ideas, chapter names, notes); the official German Google Play badge; a German section in `docs/voice.md` and German phrases in `content/voice-avoid.json`.
- Changed: `nuxt.config.ts` (locale), the feedback service's accepted languages and its German thank-you page, the content checks (fifth language), the starter import (German file), the What's new links on German pages.
- Writing load: about 40 pages and articles to write natively in German under the same rules as the other languages.
