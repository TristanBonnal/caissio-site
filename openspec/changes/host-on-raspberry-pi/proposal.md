# Proposal

## Why

The site is built but not online: `caissio.app` does not resolve, and the only public pages are the old GitHub Pages files, whose privacy URL is declared in the Play Console and hard-coded in the app's About screen. Putting the site online on a self-hosted Raspberry Pi gives the store listing a real website and privacy page, and gives the next changes (Matomo, Nuxt Studio, feedback form) the server they need.

## What Changes

- Visitors open `https://caissio.app/` and land on the site, over HTTPS only; `http://` and `www.caissio.app` send them to `https://caissio.app/` with a permanent redirect.
- Opening `https://caissio.app/privacy.html` (the Play Console link once updated) answers a permanent redirect to `/privacy/`; the refresh page stays in the build as a fallback.
- The old GitHub Pages URL `https://tristanbonnal.github.io/caissio-site/privacy.html` keeps answering for installed app versions, now sending visitors to `https://caissio.app/privacy/` (it was restored as-is on 2026-12-03 after the move to `legacy/` broke it).
- Pages load fast on repeat visits (long-lived cache for fingerprinted assets, pre-compressed files) and come with security headers (HSTS, content security policy, no framing, no MIME sniffing, strict referrer policy).
- Every push to `main` builds the site and publishes it to the Pi; a build that fails, or a legal notice without host details, publishes nothing.
- The legal notice shows the host (name, address, phone) once its details are set; the site goes live only when they are.
- The privacy policy's website section states what the server logs (anonymised IP, kept 7 days), in the four languages.
- The Play Console's privacy and website URLs, and the app repo's `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md`, point to `caissio.app`.

Out of scope: Matomo, Nuxt Studio, the feedback service (later changes on the same Pi); changing the privacy URL inside the app (an app-repo change); e-mail on the domain; the micro-enterprise and its address; a CDN or any third party in front of the Pi.

## Capabilities

### New Capabilities
- `deployment`: how the built site reaches the server: automatic publication from `main`, refusal of broken or incomplete builds, atomic switch and rollback.

### Modified Capabilities
- `hosting`: adds the production host behavior: canonical origin over HTTPS with redirects, security headers, caching and compression, 404 status, server logs.
- `legal-pages`: `/privacy.html` becomes a server redirect in production and the GitHub Pages URL forwards to the site; the legal notice's host section lists name, address and phone; the privacy policy's website section mentions server logs.

## Impact

- New: nginx site configuration, Pi setup notes and scripts, a GitHub Actions workflow, a deploy SSH key and repository secrets.
- Code: `app.config.ts` host entry (adds phone), legal notice host section, privacy copy in `i18n`/`content` (four languages), build script for the security policy's script hashes and pre-compressed files.
- Repo root: `privacy.html` (GitHub Pages) becomes a forwarding page.
- External: OVH (domain purchase, DNS), home box (ports 80/443 to the Pi, fixed or dynamic IPv4), Let's Encrypt, Play Console URLs, app repo docs.
