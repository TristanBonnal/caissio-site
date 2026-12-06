# Tasks

Apply after `seo-foundations`, `add-opening-pages`, `add-free-tools` and `publish-opening-depth-study`: German covers what they publish.

## 1. Decisions with the maintainer

- [x] 1.1 Confirm with the maintainer the language (German or another), the address form ("du"), and whether a German-speaking chess player reviews each batch (D1, D6); record the outcome in design.md; verify D6 states the review rule before any German page is written (2026-12-06: German, "du", no outside reviewer: German follows the same native-writing rules as the other languages, see D6)

## 2. A fifth locale in code

- [ ] 2.1 Write the content check tests first: a key missing in German fails naming the key and `de`; German typography rules; see them fail, then extend `check:content` to five languages; verify the tests pass
- [ ] 2.2 Add `de` to the i18n locales and content collections, the German badge, `hl=de` in the Play Store link builder (test first), the German option of the language banner; verify `/de/` builds with `lang="de"` and the banner proposes German to a German browser on `/`
- [ ] 2.3 Write the feedback service tests first for `de` (accepted locale, German thank-you page), see them fail, implement; verify the service's tests pass
- [ ] 2.4 Keep What's new to its four locales and point German What's new links to `/en/whats-new/` (D5); verify `/de/whats-new/` answers 404 on the preview server and the English page declares no `de` alternate
- [ ] 2.5 Show the app languages notice next to every Google Play button on German pages (D2); verify on the built German home, an opening page and a tool page

## 3. Voice and starter texts

- [ ] 3.1 Write the German section of `docs/voice.md` (du, at least 20 chess terms, phrases to avoid, before/after examples) and the German avoid list in `content/voice-avoid.json`; verify the editorial-voice scenario
- [ ] 3.2 Write the import tests first: a starter key missing from `i18n/starters-de.json` fails naming the key and `de`; a German key the app dropped is reported. See them fail, extend the import (D4); verify the tests pass
- [ ] 3.3 Write `i18n/starters-de.json` (names, ideas, chapter names, notes); verify the import passes and the German Caro-Kann advance section shows German letters and the German note

## 4. Writing, in batches

- [ ] 4.1 Batch 1: `de.json` strings, home page, privacy policy, Impressum, About, feedback; checked against the German voice section, then published; verify `check:content` and `check:seo` pass and the German home title holds "Schacheröffnungen" within 40 characters
- [ ] 4.2 Batch 2: the three guides and the FSRS article, with their key points; checked against the German voice section, then published; verify `/de/blog/` lists four articles and the switcher on each lands on its translations
- [ ] 4.3 Batch 3: the openings hub and the 12 opening pages; checked against the German voice section, then published; verify the opening content checks pass in German
- [ ] 4.4 Batch 4: the tools page and the four tools' texts and quiz reasons; checked against the German voice section, then published; verify each tool works in German, including German piece letters in the finder
- [ ] 4.5 Batch 5: the study; checked against the German voice section, then published; verify the study's number checks pass in German

## 5. Integration checks

- [ ] 5.1 Lint, typecheck, `npm test`, `check:content`, `nuxt generate`, `check:budget` and `check:seo` green; every German page checked in a browser at 375 px and 1440 px: no console error, no failed request, no horizontal overflow; hreflang of one page per section lists five languages, or four where German is absent

## Workflow follow-up

- Archive the change before the commit that completes batch 5, so specs and code land together.
- Three months after batch 1, compare Google Play clicks from `/de/` with the other languages in Matomo to decide on a German app.
