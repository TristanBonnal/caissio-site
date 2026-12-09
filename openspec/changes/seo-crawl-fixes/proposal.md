# Proposal

## Why

The SEO audit of 2026-12-09 (live crawl, Search Console, Bing Webmaster Tools, server logs) found the site technically sound, apart from four faults that waste the crawl budget of a one-week-old domain or hide content from search:

- Every page's footer links to `/feedback/?from=<its path>`: 155 distinct URLs, all `noindex`, which took about 22 % of Googlebot's HTML fetches from 3 to 8 December and will fill the Search Console's "Excluded by noindex" report.
- Images resized by the build are AVIF or WebP but keep the source's `.png` name under `/_ipx/f_avif…` and `/_ipx/f_webp…`, so Apache sends them as `image/png`, with `nosniff`. Browsers cope; image search and audit tools see a wrong type.
- The 12 diagrams of each openings hub have an empty `alt`, so they say nothing to image search, where "position after …" queries are made.
- Three meta descriptions are shorter than the 120 characters the seo spec requires (`/en/whats-new/`, `/en/blog/how-to-improve-at-chess/`, `/pt-br/blog/como-melhorar-no-xadrez/`), and the build's SEO check does not measure description length, so it let them through.

The German openings hub, fixed in PR #45, is still missing from the `opening-pages` spec, which names four hubs.

## What Changes

- A visitor who follows "Send feedback" from any page lands on `/feedback/`, the one feedback URL, and the message still tells the maintainer which page they came from. Crawlers find a single feedback URL instead of 155.
- Screenshots and diagrams are sent with the type their bytes have: `image/avif` or `image/webp`.
- Each diagram on an openings hub has an alt text in the page language that names the opening and its defining moves, for example "Caro-Kann : position après 1.e4 c6".
- The three short descriptions are rewritten in their language to 120–160 characters. The release build fails, naming the page, on any description outside 120–160 characters.
- The `opening-pages` spec lists the German hub `/de/eroeffnungen/`, and the release build fails if a hub does not link each opening page of its language (the check added in PR #45).

Out of scope:
- `/index.html` answering 200 next to `/`: the canonical already points to `/`, and a redirect needs `mod_rewrite`, which the host does not require.
- Thicker tools and blog hubs, click-through work on titles, links from other sites: content and outreach, planned apart once the Search Console has a few weeks of data.
- The Nuxt build manifest under `/_nuxt/builds/meta/` that answers 404 after a release; any change to the app.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `seo`: internal links point to no URL that differs from another one only by its query string; the build check enforces the 120–160 characters of meta descriptions; hub diagrams get localized alt text.
- `hosting`: images are sent with the media type of their content.
- `opening-pages`: the openings hub exists in German too, and lists each opening page of its language.

## Impact

- Site: `app/components/SiteFooter.vue` (the feedback link), `app/pages/feedback/index.vue` and `app/utils/feedback.ts` (the source page is read from the router's history state), `app/pages/openings/index.vue` (diagram alt text), `i18n/locales/*.json` (alt text pattern, one description), two articles' front matter.
- Checks: `scripts/check-seo.mjs` and its tests (description length), `scripts/feedback.test.mjs`.
- Server: `deploy/apache/caissio.app.conf` (media types under `/_ipx/`) and `deploy/tests/server-test.sh`. Apache configuration is not published by the deploy workflow: the maintainer runs `deploy/setup.sh caissio-deploy.pub` as root on the server once the change is merged.
