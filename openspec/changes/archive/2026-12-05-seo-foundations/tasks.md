# Tasks

## 1. Built-page SEO check

- [x] 1.1 Write `scripts/check-seo.test.mjs` first, with small HTML and sitemap fixtures: title at most 60 characters ending with "Caïssio", home title holding its language's search phrase within 40 characters, `x-default` target per the seo spec, sitemap `x-default` equal to the page's, a key points box present on articles. Run it and see it fail, then write `scripts/check-seo.mjs` over `.output/public` and add it to `build:release` after `check:budget`; verify the tests pass

## 2. Titles and blog wording

- [x] 2.1 Home titles: drop `titleTemplate: null` on the home page and write the four `meta.homeTitle` strings (D3) in each language's voice (`docs/voice.md`); verify `npm run check:content` passes and `check:seo` accepts the four built home pages
- [x] 2.2 Blog listing: rewrite the `h1`, meta title, meta description and intro in the four locale files to present guides to improve at chess (D8); verify the built `h1` is not "Blog", contains the language's phrase from the blog spec, and the menu label is unchanged

## 3. x-default to English

- [x] 3.1 Write the tests of the `x-default` rule first (English alternate when present, French otherwise; article in French only; translated paths), see them fail, then implement the rule as a pure module; verify the tests pass
- [x] 3.2 Apply the rule to the head (replacing the module's `x-default` link, D2) and to the sitemap's alternates; verify on the built output that `/es/` declares `x-default` → `/en/`, and that `check:seo` finds the sitemap in agreement with every page

## 4. About page and identity

- [x] 4.1 Ask the maintainer for the author section's facts (chess background, why he built Caïssio) and the public profiles to list for himself and for Caïssio; record the profiles in `app/app.config.ts` (`publisher.profiles`, `app.profiles`)
- [x] 4.2 Enable per-page translated paths in the i18n module (D1) and create the About page at `/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`; verify the four URLs prerender, `/es/about/` and `/es/a-propos/` answer 404 on the preview server, and the language switcher on each lands on the others
- [x] 4.3 Write `content/pages/fr/about.md` natively from the voice guide, the app repo's README and store listing, and the facts of 4.1; have the maintainer review it; then write the English, Spanish and Portuguese versions natively; verify `check:content` passes, the first paragraph is one sentence of at most 200 characters with the spec's words, and the page shows no rating, review or count
- [x] 4.4 Add the About link to the footer in the four languages; verify the French footer links to `/a-propos/` with "À propos"
- [ ] 4.5 Structured data (D6): `AboutPage` on the About page, one `Person` with a fixed `@id` and per-language `url`, `Organization` with `sameAs` and a localized description; verify the JSON-LD of `/en/about/` and of one article in each language, and run the Schema.org validator on the About page and one article with no error
- [x] 4.6 Document in `README.md` (content table) where the About page and the profiles live; verify the table matches the files

## 5. Articles: key points and byline

- [x] 5.1 Write the tests first: `check:content` fails and names the article when `takeaways` is missing, has fewer than 3 or more than 5 items, or one longer than 160 characters; see them fail, then add `takeaways` to the zod schema and the check (D4); verify the tests pass
- [x] 5.2 Write the key points of the 16 articles, natively per language, each answering part of the title's question; verify `check:content` passes
- [x] 5.3 Article page: byline naming the author and linking to the About page's author anchor in the page language, and the key points box with its level-2 heading between the date line and the body; verify in the built HTML (no JavaScript needed) and that the heading order still skips no level
- [x] 5.4 Add the key points rule to `docs/voice.md` (or the article section of `README.md`); verify a new article written from the docs alone would pass `check:content`

## 6. IndexNow

- [x] 6.1 Write the tests of the digest and diff module first: a style-only change yields no URL, a text change in one page yields that URL, a new page yields its URL, no previous digest file yields every URL; see them fail, implement; verify the tests pass
- [x] 6.2 Generate the key once and commit `public/<key>.txt`; make the build write `/indexnow-digests.json` from the built pages (D7); verify both files are in `.output/public` and neither is in the sitemap
- [ ] 6.3 In `.github/workflows/deploy.yml`, fetch the live digest file before upload and, after `Activate it`, POST the changed URLs to `https://api.indexnow.org/indexnow` in a step with `continue-on-error`; document it in `deploy/README.md`; verify on the first publication that the step logs an accepted answer (HTTP 200 or 202) and the publication succeeds even if the step fails

## 7. Maintainer setup (outside the repository)

- [ ] 7.1 Verify `caissio.app` as a domain property in Google Search Console by DNS record and submit `https://caissio.app/sitemap_index.xml`; verify the sitemap reads "Success" and pages begin to appear under "Pages"
- [ ] 7.2 Add the site to Bing Webmaster Tools (import from Search Console); verify the sitemap is processed and the IndexNow submissions of 6.3 show in its IndexNow report

## 8. Integration checks

- [x] 8.1 Lint, typecheck, `npm test`, `check:content`, `nuxt generate`, `check:budget` and `check:seo` green; every changed page (home, blog listing, one article and the About page, in each language) checked in a browser at 375 px and 1440 px: no console error, no failed request, no horizontal overflow, footer link present

## Workflow follow-up

- Archive the change before the feature commit, so specs and code land together.
- After the first publication, check the live `x-default` of `/es/` and one article, and the IndexNow report in Bing Webmaster Tools.
