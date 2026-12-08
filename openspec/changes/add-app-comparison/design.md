# Design

## Context

The blog already gives an article everything the comparison needs: localized slugs, translations linked by `translationKey`, the key points box, the author byline, `BlogPosting` JSON-LD with `dateModified` from `updated`, the Play Store card, external links in a new tab, and `.prose-site table` styles that scroll horizontally. The app repo (`/var/www/html/caissio` on the maintainer's machine) holds Caïssio's facts (README, `openspec/specs/pro-subscription/spec.md`) and a competitor table in `docs/LAUNCH.md`, checked on 2026-10-30. The voice guide is `docs/voice.md`. Requirements are in `specs/app-comparison/spec.md`.

## Goals / Non-Goals

**Goals:**
- A page an AI assistant can quote line by line: direct answer in the key points, one table, one sourced fact per cell.
- Facts that stay true, or visibly dated when they are not re-checked.

**Non-Goals:**
- Any new page type, component or structured-data type.
- Automating the fact check (prices and plans change on the publishers' side; a person re-checks them).

## Decisions

### A blog article, not a dedicated page
The comparison is a Markdown article in each language's blog collection, with `translationKey: "app-comparison"`. It inherits the byline, key points, JSON-LD, translations, sitemap, IndexNow and CTA without code.

Rejected:
- A dedicated `/comparatif/` page: a new route in five languages, its own SEO and JSON-LD wiring, for the same content.
- One page per competitor ("Caïssio vs Chessable"): five times the facts to keep current, and thin pages that read as marketing, which is what AI answers tend to discount.

### Facts gathered once, in one place, then written per language
At writing time, each competitor's facts are read on its own site, help pages and Play Store / App Store listings, starting from the `docs/LAUNCH.md` table and re-checking every cell, and noted with their source URL and check date in `docs/app-comparison-sources.md`, which stays in the repository for the next re-check. The five articles are written natively from that note, so the five tables carry the same facts. Prices are given as the publisher lists them (currency included) with "as listed on <date>", since store prices vary by country.

Rejected: writing the French article first and translating its table, which spreads any mistake to five languages without a single place to correct it.

### "Not stated" over inference
If a publisher does not say which algorithm schedules reviews (for example "per others" in the LAUNCH table for Chessbook), the cell reads "not stated". Third-party claims (reviews, forum posts) are not sources.

Rejected: citing third-party descriptions, which an AI answer would then repeat as fact under Caïssio's name.

### Check date as the article's `updated`
The date the facts were checked is the article's `updated` front matter, already shown as "Updated on …" and used as `dateModified`. The table's caption repeats it ("Facts checked on …"). `scripts/check-content.mjs` gets one rule: for articles whose `translationKey` is `app-comparison`, print a warning (not an error) when `updated` is more than 180 days old.

Rejected:
- A separate `checked` front matter field: a second date that would drift from `updated`.
- Failing the build: a stale price would block an unrelated fix from being published.

### No extra structured data
The article keeps the standard `BlogPosting`. No `SoftwareApplication`, `ItemList` or `mentions` markup for the other apps.

Rejected: describing other publishers' products in structured data invites rich-result review and errors in third-party facts, for no measured gain; the table text is what assistants read.

### Wording rules
Each app's section opens with who it suits and when it beats the others. Caïssio's facts come from the app repo only. Words that rank ("best", "meilleure", "mejor") appear only when the sentence names who the app is best for. Lichess and chess.com are named only as services the apps connect to. The article ends with the standard trademark and "not affiliated" sentence, then the usual Play Store card (campaign `blog-<slug>`).

## Risks / Trade-offs

- [A competitor changes its prices or plans] → the visible check date and the 180-day warning; the maintainer re-checks and bumps `updated`, which also re-submits the URLs through IndexNow.
- [A competitor objects to how it is described] → every cell links to the publisher's own words; a correction is a one-line edit in five files.
- [Naming competitors makes Caïssio look smaller (Android only, no web app)] → accepted: a fair page is what gets quoted, and the key points steer Android and offline players to Caïssio.
- [Chess Prep Pro or Listudy publish little about their method] → "not stated" cells; the article says so rather than guessing.
