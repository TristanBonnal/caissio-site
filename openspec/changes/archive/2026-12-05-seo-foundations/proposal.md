# Proposal

## Why

caissio.app has been live since 2026-12-03 and is technically sound (prerendered, hreflang, structured data), but it presents itself only to people who already search for "memorizing chess openings":

- the French home title opens with an unknown brand and a phrase nobody searches ("sans trou de mémoire");
- the blog calls itself "apprendre ses ouvertures d'échecs" while its guides cover analysis and training;
- no page says who makes Caïssio, so search engines and AI assistants cannot tie the app to a person or an entity;
- `x-default` sends every visitor outside the four languages to the French version;
- Bing is never told about new pages, and Bing's index feeds ChatGPT search, Copilot and DuckDuckGo.

These fixes are cheap while the site has 36 URLs, and the opening pages that follow (`add-opening-pages`) build on them.

## What Changes

- A searcher sees home titles that start with what people type in each language ("Apprendre ses ouvertures d'échecs, pour de bon | Caïssio", "Chess Opening Trainer with Spaced Repetition | Caïssio"), with the brand last, as on every other page.
- The blog listing presents itself as guides to improve at chess (openings, analysis, training plan), with an `h1` that names that subject instead of "Blog". Article URLs do not change.
- Each article opens with a "L'essentiel" / "Key points" / "Lo esencial" / "O essencial" box of 3 to 5 one-sentence points that answer its title, and shows a byline naming its author with a link to the About page.
- A new About page (`/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`, one path per language) says in one sentence what Caïssio is, then who makes it and why, how it works (FSRS-6, offline, private, GPL), what it is not (not affiliated with lichess or Chess.com), and how to reach its author. The footer links to it.
- Structured data names the people and places behind the site: the `Organization` gains a description and `sameAs` links (the Play Store listing and Caïssio's own profiles; the maintainer's public profiles go to his `Person`), each article's author links to the About page, and the About page is an `AboutPage`.
- A visitor whose language is none of the four gets the English version by default (`x-default`).
- After each publication, the URLs whose content changed are sent to IndexNow, which Bing and other engines read. Google Search Console and Bing Webmaster Tools are set up by the maintainer, outside the repository.

Out of scope: the opening pages (change `add-opening-pages`); free tools; studies on game data; new languages; `llms.txt`; any change to the app itself; the switch from Google Play open testing to the production listing, which already waits on the `openTesting` flag.

## Capabilities

### New Capabilities
- `about-page`: the page that says what Caïssio is and who makes it, in four languages, and the facts it may state.

### Modified Capabilities
- `seo`: home titles put the search phrase first and the brand last; `x-default` points to English; structured data gains the organization's description and `sameAs` links, a linked article author and the About page; changed URLs are sent to IndexNow after each publication.
- `blog`: the listing presents the blog as guides to improve at chess; articles carry a key points box and a visible byline; front matter gains the key points.
- `localization`: a page may have a translated path below the language prefix (the About page first, the opening pages next), linked across languages like articles.
- `landing-page`: the footer links to the About page.

## Impact

- Copy: `i18n/locales/*.json` (home and blog titles, blog intro, key points label, byline, About page strings); the 16 articles under `content/blog/` gain `takeaways` in their front matter.
- Pages: a new About page; the article page and the blog listing change; the footer gains a link.
- SEO setup: `nuxt.config.ts` (organization identity, x-default), the article page's structured data.
- Sitemap: its `x-default` alternates follow the pages' rule.
- Deploy: an IndexNow key file in `public/`, a list of page text digests in the output, and a notification step in `.github/workflows/deploy.yml` after activation.
- Needs from the maintainer: the facts of the About page (chess background, public profiles to link), and the Search Console and Bing Webmaster Tools setup.
