# Tasks

## 1. Guide and guard

- [x] 1.1 Write `docs/voice.md` (D1) with the four language sections, glossaries of at least 20 terms, avoid lists and three before/after pairs each; verify every section has address, glossary, avoid list and examples
- [x] 1.2 Add `content/voice-avoid.json` and the avoid-list, title-length (≤ 60) and description-length (≤ 155) checks to `scripts/check-content.mjs`; verify the check fails on a test string containing "révolutionnaire" and on a 61-character title, and passes on the current copy (or lists the strings the rewrite must fix)

## 2. Rewrite

- [x] 2.1 Write the message map per section (D3) in the change's notes; verify each section names its facts and required keyword
- [x] 2.2 Rewrite the French strings (scope of D4), keeping "vous"; verify `check:content` passes and the French keywords scenario of the seo spec still holds
- [x] 2.3 Rewrite the English strings natively from the message map; verify `check:content` passes and the English keywords are present
- [x] 2.4 Rewrite the Spanish strings natively ("tú"); verify `check:content` passes and the Spanish keywords are present
- [x] 2.5 Rewrite the Portuguese (Brazil) strings natively ("você"); verify `check:content` passes and the Portuguese keywords are present
- [x] 2.6 Cross-check every number and claim against the app repo (`README.md`, `docs/store-listing.md`, Pro rules spec); verify no new claim and the same numbers in the four languages

## 3. Checks

- [x] 3.1 Lint, typecheck and `nuxt generate` green; home, blog listing and 404 checked in a browser at 375 px and 1440 px in the four languages (2026-12-04: lint, typecheck, 33 script tests, `check:content`, `nuxt generate` and `check:budget` green; home, blog listing and 404 rendered headless at 375 px and 1440 px in the four languages, no horizontal overflow, no console error besides Nuxt's not-found log on the 404 route; the seo keywords of each language found in the visible text of the built home pages)
