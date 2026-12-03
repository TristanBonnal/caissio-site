# Proposal

## Why

The copy is correct but reads like a product sheet ("Tout pour retenir votre répertoire", "Retours visuels, sonores et haptiques"). Chess players recognise their own: prépa, sortir de la théorie, le trou de mémoire au 9e coup, la ligne que l'adversaire vous sort en blitz. A voice that sounds like a club player talking to another, in each language, makes the page more convincing and more memorable than feature lists, and it is the base the next articles will be written in.

## What Changes

- Visitors read a site that talks like a chess player: concrete situations from real games (the opponent leaves the book at move 7, the line you prepared and forgot), the vocabulary players use in each language, short sentences, no marketing clichés.
- French keeps "vous"; English, Spanish and Portuguese keep their current address ("you", "tú", "você").
- Home page, blog listing, FAQ, calls to action, banners, 404 page and meta titles and descriptions are rewritten in the four languages, each written natively, not translated from French.
- A voice guide in the repo (address, glossary per language, phrases to avoid, examples) is the reference for every future text, including the blog articles.
- The content check fails on a phrase from the avoid list, so clichés do not come back.

Out of scope: privacy policy and legal notice (they stay factual and legal), image alt texts (they stay descriptive), the blog articles (next change), the app's own strings.

## Capabilities

### New Capabilities
- `editorial-voice`: how the site's copy sounds in each language: address, chess vocabulary, concrete situations, phrases avoided, and the guide and check that keep it so.

### Modified Capabilities
None: feature claims, keywords per language and complete translations keep their current requirements.

## Impact

- Copy: `i18n/locales/{fr,en,es,pt-br}.json` (every key except legal and alt texts).
- New: `docs/voice.md`, avoid list read by `scripts/check-content.mjs`.
- No layout change expected; long strings checked at 375 px.
