# Design

## Context

- Locales are declared in `nuxt.config.ts` (`@nuxtjs/i18n`, prefix strategy, French at `/`). Strings live in `i18n/locales/<locale>.json`, content in `content/<collection>/<locale>/`, and the content checks know four languages.
- Translated paths (seo-foundations D1) are declared per page. The opening pages read the app's starter strings in four languages from `app/data/starters.json` (add-opening-pages D1).
- The feedback service accepts `fr`, `en`, `es`, `pt-br` (`services/feedback/src/validate.mjs`) and renders a thank-you page per language.
- The app has no German interface, no German notes in its changelog, and no German store listing.
- German piece letters are K, D, T, L, S.

## Goals / Non-Goals

**Goals:**
- A German edition equal to the four others in content and quality, honest about the app's languages.
- Adding German is mostly writing: the code learns a fifth locale once.

**Non-Goals:**
- German in the app or its store listing (app repo, Play Console).

## Decisions

### D1. German as the fifth language
German is proposed for its large club scene and for the absence of German content among the app's competitors (app repo competitor review). Confirmed by the maintainer on 2026-12-06 (task 1.1).
- Rejected: Italian, Dutch, Polish — smaller chess audiences; possible next languages once German shows results.
- Rejected: Russian — Google Play payments are suspended in Russia, so the Pro plans cannot be bought there.
- Rejected: Hindi — players in India mostly search chess in English, which the site already covers.

### D2. The site in German before the app
German pages go live while the app stays in its four languages. Each Play Store button on a German page carries a line saying the app is in English, French, Spanish and Portuguese, and a German FAQ answer says the same. Matomo's campaign clicks from German pages tell whether a German app is worth building.
- Rejected: waiting for a German app — months of app work before any German search is won.
- Rejected: machine translation of the site — against the voice guide's native-writing rule, and players notice.

### D3. German paths and slugs
| Page | German path |
|---|---|
| About | `/de/ueber/` |
| Openings hub | `/de/eroeffnungen/` |
| Openings | `italienische-partie`, `spanische-partie`, `londoner-system`, `damengambit`, `englische-eroeffnung`, `alapin-und-vorstossvariante`, `caro-kann`, `sizilianisch-najdorf`, `franzoesische-verteidigung`, `offene-spiele-1-e4-e5`, `abgelehntes-damengambit`, `slawische-verteidigung` |
| Tools | `/de/tools/`: `welche-eroeffnung-spielen`, `eroeffnung-finden`, `trainingsplan`, `elo-rechner` |
| Guides | `schacheroeffnung-lernen`, `schachpartien-analysieren`, `besser-schach-spielen`, `fsrs-vs-sm-2` |
| Study | `wann-verlaesst-man-die-eroeffnungstheorie` |

Same-path pages keep their path (`/de/legal/`, `/de/privacy/`, `/de/feedback/`). The legal notice's German title is "Impressum", the word German readers look for.
- Rejected: English paths under `/de/` — German searches use German words ("Eröffnungen", "Trainingsplan").

### D4. German starter texts in the site
`i18n/starters-de.json` maps every starter key the app ships to its German text: names, one-line ideas, chapter names and notes, written by a German-speaking player. The starter import merges it, fails on a missing key, and reports keys the app dropped. Opening names follow German usage ("Spanische Partie", "Sizilianisch", "Damengambit").
- Rejected: English starter texts on German pages — half-German pages read as unfinished.
- Rejected: adding German to the app's ARB files from the site — the app's languages are the app's decision.

### D5. One more locale in code
- `de` is added to the i18n locales and the content collections. The content checks treat five languages, with German typography („ “, no space before punctuation).
- The feedback service accepts `de` and has a German thank-you page, with its tests.
- The Play Store link uses `hl=de`; the official German badge goes into `public/badges/`.
- The language banner on `/` proposes German to German browsers.
- What's new declares its four locales only, so no German route is generated. German footer and header links point to `/en/whats-new/`.
- Rejected: a German What's new page with English notes — a German page with English content.
- The home page JavaScript budget goes from 180 to 185 KB gzipped (2026-12-08, maintainer's choice): German adds its route paths and content collections to the shared bundle, about 0.8 KB, which took the four existing home pages to 180.4 KB. Tool pages keep their 180 KB budget.

### D6. Native writing, no outside reviewer
- **Voice guide:** its German section comes first (address "du", 20 or more terms, avoid list, examples); "du" confirmed by the maintainer on 2026-12-06 (task 1.1).
- **Writing order:** in batches, from the most visited down:
  1. home page, legal pages and About;
  2. guides and FSRS article;
  3. opening pages;
  4. tools;
  5. study.
- **No outside review (decided on 2026-12-06):** German is held to the same rules as the other languages, with no reviewer: written natively in natural German and in the words German chess players use, following the German voice section, never a literal rendering of the French; each batch is checked against the voice guide's German term list and avoid list before publication.
- **Facts:** German texts keep the facts of the French ones; no German-only claims.
- Rejected: a German-speaking reviewer for each batch — the maintainer chose on 2026-12-06 to publish German under the same rules as the other languages, none of which has an outside reviewer.

## Risks / Trade-offs

- [German visitors leave because the app is not in German] → the notice sets expectations before the store; campaign clicks from `/de/` measure it; a German app becomes its own app change if the numbers justify it.
- [German prose errors without a native reviewer] → the German voice section fixes the terms and the phrases to avoid, the avoid list is checked by `check:content`, and a German reader's feedback through the feedback form is fixed in the next batch.
- [Every later change now writes five languages] → about a quarter more writing per change; stated in `README.md` and in the voice guide.
- [Play Store page shows another language for `hl=de`] → expected without a German listing; the notice already says the app is not in German.

## Migration Plan

Additive: `/de/` pages appear batch by batch. Until a batch ships, its pages are absent in German and the switcher leads to the German listing or home, as for missing translations. Rollback: revert; German URLs leave the sitemap and IndexNow learns their removal.

## Open Questions

None. Task 1.1 (2026-12-06): German confirmed, address form "du", no outside reviewer (D6).
