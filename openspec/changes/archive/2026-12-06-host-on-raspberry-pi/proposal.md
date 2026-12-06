# Proposal

## Why

The site is built but not online: `caissio.app` does not resolve, and the only public pages are the old GitHub Pages files, whose privacy URL is declared in the Play Console and hard-coded in the app's About screen. Putting the site online on the maintainer's Raspberry Pi, which already serves other sites with Apache, gives the store listing a real website and privacy page, and gives the next changes (Matomo, Nuxt Studio, feedback form) the server they need.

## What Changes

- Visitors open `https://caissio.app/` and land on the site, over HTTPS only; `http://` and `www.caissio.app` send them to `https://caissio.app/` with a permanent redirect.
- Opening `https://caissio.app/privacy.html` (the Play Console link once updated) answers a permanent redirect to `/privacy/`; the refresh page stays in the build as a fallback.
- The old GitHub Pages URL `https://tristanbonnal.github.io/caissio-site/privacy.html` keeps answering for installed app versions, now sending visitors to `https://caissio.app/privacy/` (it was restored as-is on 2026-12-03 after the move to `legacy/` broke it).
- Pages load fast on repeat visits (long-lived cache for fingerprinted assets, compressed responses) and come with security headers (HSTS, content security policy, no framing, no MIME sniffing, strict referrer policy).
- Every push to `main` builds the site and publishes it to the Pi; a build that fails, or a legal notice without host details, publishes nothing.
- The legal notice shows the host (name, address, phone) once its details are set; the site goes live only when they are.
- The privacy policy's website section states what the server logs (anonymised IP, kept 7 days), in the four languages.
- The Play Console's privacy and website URLs, and the app repo's `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md`, point to `caissio.app`.

Out of scope: Matomo, Nuxt Studio, the feedback service (later changes on the same Pi); the Pi's other sites, its SSH and firewall settings, and its upgrade from Debian 11 to 12 (a separate task); changing the privacy URL inside the app (an app-repo change); e-mail on the domain; the micro-enterprise and its address; a CDN or any third party in front of the Pi.

## Capabilities

### New Capabilities
- `deployment`: how the built site reaches the server: automatic publication from `main`, refusal of broken or incomplete builds, atomic switch and rollback.

### Modified Capabilities
- `hosting`: adds the production host behavior: canonical origin over HTTPS with redirects, security headers, caching and compression, 404 status, server logs.
- `legal-pages`: `/privacy.html` becomes a server redirect in production and the GitHub Pages URL forwards to the site; the legal notice's host section lists name, address and phone; the privacy policy's website section mentions server logs.

## Impact

- New: `deploy/` with the Apache virtual host files, the deploy gate, activation and log anonymising scripts with their tests, an idempotent setup script and notes; a GitHub Actions workflow, a deploy SSH key, repository secrets and a `DEPLOY_ENABLED` variable.
- Code: host details (name, address, phone) read at build time from repository variables, legal notice host section, privacy copy in `i18n`/`content` (four languages), build scripts for the host-details check and the security policy's script hashes.
- Repo root: `privacy.html` (GitHub Pages) becomes a forwarding page.
- Server: on the existing Apache of the Pi, a new virtual host, a `deploy` user, `/srv/caissio`, `/var/log/caissio`; mod_evasive's global limits raised (done). The box already forwards 80, 443 and 22.
- External: OVH (domain purchase, DNS, DynHost if the IPv4 is dynamic), Let's Encrypt, Play Console URLs, app repo docs.
