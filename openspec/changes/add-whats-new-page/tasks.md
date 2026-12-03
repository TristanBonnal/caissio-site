# Tasks

## 1. Data

- [ ] 1.1 Write `scripts/import-changelog.mjs` (D1) and the npm script `import:changelog`; run it and verify `app/data/changelog.json` holds versions 1.0.7 to 1.0.11 with their dates and the same points as the four ARB files
- [ ] 1.2 Add the changelog rules (D4) to `scripts/check-content.mjs`; verify it fails on a copy with an empty Spanish note and names version and language, and passes on the imported file

## 2. Page

- [ ] 2.1 Add the page at `/whats-new/` with title, description, version list, latest pill and Play Store card (campaign `whats-new`), strings in the four languages; verify `/whats-new/` shows 1.0.11 first dated "2 décembre 2026" and `/pt-br/whats-new/` shows Portuguese notes with Brazilian dates
- [ ] 2.2 Add the footer link in the four languages; verify the Spanish footer links to `/es/whats-new/` labelled "Novedades"
- [ ] 2.3 Verify the page is in the sitemap with its hreflang alternates and has its own title and description in each language

## 3. Docs

- [ ] 3.1 Document `npm run import:changelog` in the site README (when to run it, `CAISSIO_APP_DIR`); verify the README section exists

## 4. Checks

- [ ] 4.1 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language; the What's new page and the footer checked in a browser at 375 px and 1440 px in the four languages

## Workflow follow-up

- App repo: add "run `npm run import:changelog` in the site repo" to the release checklist in `docs/LAUNCH.md`.
