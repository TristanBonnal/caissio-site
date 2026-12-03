# Proposal

## Why

Writing or fixing an article today means editing Markdown in the repo and pushing from a computer with the project set up. With four languages and a growing blog, the maintainer needs to write, translate, fix a typo or add an image from any browser, see the result as it will look, and publish, without touching the codebase.

## What Changes

- The maintainer opens `https://admin.caissio.app/`, signs in with GitHub, and edits the site's pages in place with Nuxt Studio: blog articles (create, edit, translate, add images) and the Markdown pages (privacy policy, legal notice text).
- Changes show in a live preview; publishing commits them to `main`, and the usual publication puts them on `https://caissio.app/` within 10 minutes. A commit that breaks the content check is not published, as for any push.
- Nobody else can sign in; the admin site is not indexed.
- The public site is unchanged: still static, with no editor code or request.

Out of scope: editing the interface strings (`i18n/locales/*.json`) or the What's new data in Studio, several editors or roles, drafts kept outside Git, scheduled publication.

## Capabilities

### New Capabilities
- `content-editing`: the private editing site, who can use it, what it edits, how edits are previewed and published.

### Modified Capabilities
None: the public site keeps its hosting and deployment requirements; editing publishes through the existing "Publication from main".

## Impact

- New dependency: `nuxt-studio` (only in the admin build).
- `nuxt.config.ts`: admin build variant (module and server preset enabled by an environment variable).
- Pi (after `host-on-raspberry-pi`): Node.js 24 LTS, a systemd service for the admin server, Apache virtual host `admin.caissio.app` (mod_proxy_http) with certificate, environment file with the GitHub OAuth app secret.
- Deploy workflow and deploy gate: build, upload and activate the admin release with the public one.
- External: a GitHub OAuth app.
