# Proposal

## Why

Bingbot has fetched caissio.app only 10 times in six days, and Bing's index also feeds ChatGPT search, Copilot and DuckDuckGo. Bing Webmaster Tools shows how Bing crawls and indexes the site, and where IndexNow submissions land, once the site is verified. The maintainer added `https://caissio.app/` there on 2026-12-08 and downloaded its verification file.

## What Changes

- Nothing changes for visitors.
- Bing Webmaster Tools can verify the maintainer's ownership of caissio.app: the site serves Bing's `BingSiteAuth.xml` at its root, and keeps serving it, since Bing checks it again over time.

The XML file is chosen over the other two methods Bing offers. The `msvalidate.01` meta tag would add a tag to the head of every page for a single crawler. A DNS CNAME record lives outside the repository, at the registrar, where no review or history covers it.

Out of scope: the setup inside Bing Webmaster Tools (sitemap submission, URL inspection), which the maintainer does there; other search engines' verification files; any change to IndexNow.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `seo`: the site serves Bing's ownership verification file at `/BingSiteAuth.xml`, kept out of the sitemap.

## Impact

- `public/BingSiteAuth.xml`, copied as downloaded from Bing Webmaster Tools.
- No code, page, sitemap or server change: a static file served like `robots.txt` (the sitemap only lists pages).
