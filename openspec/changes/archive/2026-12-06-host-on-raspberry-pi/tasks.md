# Tasks

## 0. Already done

- [x] 0.1 Restore `privacy.html` at the repo root so the GitHub Pages URL declared in the Play Console answers again (commit b73f400, 2026-12-03); verified: `https://tristanbonnal.github.io/caissio-site/privacy.html` answers 200
- [x] 0.2 Check the box: public IPv4 matches the DNS of the maintainer's existing domain and its sites answer over HTTPS from outside, so no CGNAT and ports 80/443 are forwarded (22 too); no `AAAA` published for the existing domain (2026-12-03)
- [x] 0.3 Survey the Pi: Raspberry Pi 4 Model B 4 GB, Debian 11 Bullseye arm64, SD card, Wi-Fi; Apache 2.4.67 serving seven sites, certbot 1.12 (Apache plugin), ddclient (OVH DynHost), rrsync, Python 3.9, fail2ban, ufw (2026-12-03); recorded in the design's Context
- [x] 0.4 Raise mod_evasive's global limits to 10 per page, 150 per site per second, 60 s block (backup `evasive.conf.2026-12-03.bak`), configtest and graceful reload; the existing sites still answer (2026-12-03)

## 1. Prerequisites (maintainer, outside the repo)

- [x] 1.1 Buy `caissio.app` at OVH; verify it appears in the OVH manager with its DNS zone hosted at OVH
- [x] 1.2 Find out whether the box's public IPv4 is fixed; if not, create a DynHost user for `caissio.app` in the OVH manager (2026-12-03: dynamic; DynHost on the apex with its own login, ddclient already updating `tristan-bonnal.fr` answers `nochg` for both)
- [x] 1.3 Decide the host details to publish in the legal notice (self-hosted: the maintainer's name, postal address and phone) (2026-12-03: decided, kept out of the repository in the variables of D7)

## 2. Site code: legal notice and privacy policy

- [x] 2.1 Change `app/app.config.ts` `host` to `{ name, address, phone }` with empty strings; `app/pages/legal.vue` shows the host section only when all three are set, phone as a `tel:` link; verify with `npm run generate` that the section is absent with empty values and present in the four languages with test values
- [x] 2.2 Add the server-logs sentence (anonymised IP, no cookies or identifiers, deleted after 7 days) to the website section of `content/pages/{fr,en,es,pt-br}/privacy.md`; verify `npm run check:content` passes and the sentence renders on the four privacy pages

## 3. Build scripts

- [x] 3.1 Write `scripts/check-host.mjs` (exits non-zero naming each empty host field) and an npm script `check:host`; verify it fails with an empty phone and passes with all three set
- [x] 3.2 Write `scripts/build-csp.mjs`: hash every inline executable script (classic and import map; skip `application/json` and `application/ld+json`) and every inline event handler attribute (with `'unsafe-hashes'`) of `.output/public/**/*.html` and write `.output/apache-csp.conf` with the policy of design D5; verify the hashes of a generated page match its inline scripts and the file is one line matching the pattern `activate` accepts
- [x] 3.3 Add an npm script `build:release` chaining `generate`, `check:budget` and `build-csp`; verify it runs from a clean checkout
- [x] 3.4 Move the host details out of `app.config.ts` into `LEGAL_HOST_NAME`, `LEGAL_HOST_ADDRESS`, `LEGAL_HOST_PHONE` (D7): `scripts/legal-host.mjs`, a Vite `define` in `nuxt.config.ts`, `check-host.mjs` naming each empty variable, the workflow passing the repository variables to the build and the check; verify the tests, that a build with test values shows them on the four legal pages and in no other page, and that a build without them has no host section

## 4. Server files in the repo (`deploy/`), tested in a Debian 11 container with Apache

- [x] 4.1 Write `deploy/bin/caissio-anonlog` (Python 3.9 compatible, standard library only) and its tests `deploy/tests/test_anonlog.py` first: access lines get their first field anonymised (IPv4 /24, IPv6 /48), error lines their `[client …]` address, other text untouched; one file per kind and day; files older than 7 days deleted at start and at day change; verify the tests fail before the script exists and pass under Python 3.9 in the container
- [x] 4.2 Write `deploy/apache/caissio.app.conf` (three hosts, D1, D3 to D5, D8) and `caissio.app-bootstrap.conf` (port 80 only); verify in the container with a self-signed certificate at the Let's Encrypt paths and a copy of `.output`: `apache2ctl configtest` passes; `curl` shows the 301s of the hosting spec, `/privacy.html` → `/privacy/`, an unknown path → 404 with the localized page, every header of the security spec, the `Cache-Control` of each path class, gzip for HTML, JS and SVG, a `304` on `If-Modified-Since`, no `ETag`; configtest still passes with `current` missing
- [x] 4.3 Write `deploy/bin/caissio-deploy-gate` and `deploy/bin/caissio-activate` (D6) and a shell test run in the container: activate, roll back, `list`, refusal of any other command and of a malformed sha, refusal of a release with a missing `index.html` or an invalid CSP file, swap back when configtest fails, pruning to the 5 newest plus the live one
- [x] 4.4 Write `deploy/setup.sh` (idempotent; arguments: deploy public key file; creates the `deploy` user and its `authorized_keys` entry, `/srv/caissio/releases`, `/var/log/caissio`, installs the scripts and `/etc/sudoers.d/caissio-deploy` checked with `visudo -c`, copies the host files and enables the bootstrap or the full host depending on the certificate; never touches sshd, ufw or other sites) and `deploy/README.md` (DNS records, ddclient entry, first certificate, secrets and variable, first publication, rollback, removal); verify `shellcheck` passes, a run in the container from scratch then a second run changes nothing, and no IP, user name or credential appears in `deploy/`

## 5. Publication workflow

- [x] 5.1 Write `.github/workflows/deploy.yml` (D6: build job always, publish job gated by `vars.DEPLOY_ENABLED`, secrets `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_KEY`, `DEPLOY_KNOWN_HOSTS`, `concurrency` group); verify with `actionlint` and a push to a branch that the build job passes and the publish job is skipped
- [x] 5.2 Generate the deploy key pair; give the public key to `deploy/setup.sh`; put the private key, host, port and host key in the repository secrets; verify an `ssh` without the forced command's syntax is refused

## 6. Server setup and go-live

- [x] 6.1 Run `deploy/setup.sh` on the Pi (bootstrap phase); verify `apache2ctl configtest`, that the seven existing sites still answer over HTTPS, and that `ssh deploy@… list` works with the deploy key
- [x] 6.2 OVH DNS: `A` for `caissio.app`, `CNAME www`; ddclient entry per 1.2; verify `dig caissio.app` and `dig www.caissio.app` from outside (2026-12-03: OVH's parking `A`/`AAAA`, `TXT` markers and `ftp` CNAME removed; `ns17.ovh.net` answers the Pi's IPv4 with no `AAAA`)
- [x] 6.3 `certbot certonly --apache -d caissio.app -d www.caissio.app --deploy-hook "systemctl reload apache2"`, then `deploy/setup.sh` again to enable the full host; verify `certbot renew --dry-run` and that the seven existing sites still answer (2026-12-03: certificate issued 17:06, full host enabled, renewal dry run succeeds, the seven sites answer as before)
- [x] 6.4 First publication by hand (`rsync` + `activate`) of a build with test host details off (2026-12-03: `acfa8f6` live since 17:33, host section absent); then set the host details' repository variables (D7) from 1.3, set `DEPLOY_ENABLED`, push to `main`; verify the workflow publishes and `https://caissio.app/` answers within 10 minutes (2026-12-03: host details set as repository variables, PR #1 merged, run 47174089743 published `3bd9e6a` in under 4 minutes)

## 7. Verification of the spec scenarios on production

- [x] 7.1 Redirects: `http://caissio.app/en/blog/`, `https://www.caissio.app/legal/`, `https://caissio.app/privacy.html` each answer one 301 to the expected URL; an unknown path answers 404 with the localized page (2026-12-03: each one 301 then 200; `/does-not-exist/` in the four prefixes answers 404 with the page in its language, `noindex`)
- [x] 7.2 Headers and TLS: Mozilla HTTP Observatory A or better; SSL Labs shows TLS 1.2+ only; Playwright run on every page in Chromium and Firefox reports no CSP violation in the console (2026-12-03: Observatory A+ (115, 12/12); TLS 1.0 and 1.1 refused with a protocol alert, 1.2 and 1.3 accepted, checked with openssl rather than SSL Labs, whose API now needs a registered e-mail; Playwright on the 18 sitemap pages and four 404s in Chromium and Firefox: no CSP violation, no console error besides the 404 itself)
- [x] 7.3 Caching and compression: repeat visit after a new publication gets the new HTML and unchanged `/_nuxt/` files from cache; HTML and scripts arrive with `Content-Encoding: gzip`; Lighthouse mobile home recorded in each language (the 95 target is not met by the current page, see the archived `raise-js-budget` change) (2026-12-03: `no-cache` HTML and sitemap, `immutable` year for `/_nuxt/`, a week for images and icons, gzip on HTML, JS, CSS, SVG, XML, 304 on `If-Modified-Since`; Lighthouse 12 mobile, local Chromium, 2026-12-03, identical in fr, en, es and pt-br: performance 89 over HTTP/1.1 (FCP 2.5 s, LCP 3.3 s), then 96 once mod_http2 was enabled on the server (FCP 2.1 s, LCP 2.4 s, TBT 0 ms, CLS 0.003); accessibility, best practices and SEO 100; remaining flags: 40 KiB unused JS, hero images larger than displayed)
- [x] 7.4 Deployment: a push with a removed Spanish key fails and the live version is unchanged; a push with an empty host phone fails naming the field; publishing while `curl` loops on the home page and one asset never yields a 404 or mixed version; `activate <previous sha>` restores the previous version in under a minute (2026-12-03: missing `es` key fails `check:content` naming it (throwaway branch); run 47175333529 without `LEGAL_HOST_PHONE` stops at the check naming it, nothing uploaded; rollback through the deploy key in 0.4 s; a loop on the home page and its assets during the publication of PR #2 got one 404, the old entry script requested after the switch, fixed in PR #3 by carrying the live release's assets over; during that publication, 2,808 fetches and no 404)
- [x] 7.5 Logs: after a day, `/var/log/caissio/` shows only anonymised addresses and `other_vhosts_access.log` has no `caissio.app` line; after 8 days, no file older than 7 days (2026-12-03, first day: every IPv4 ends in `.0`, no `caissio.app` line in `other_vhosts_access.log`; the day-change and 8-day checks wait; 2026-12-04, day change: `access-2026-12-03.log` closed at midnight and `access-2026-12-04.log` opened, every IPv4 in both access logs and both error logs ends in `.0`, no IPv6 line, `other_vhosts_access.log` has no `caissio` line; the 8-day check waits for 2026-12-11; 2026-12-06, purge checked ahead of time: `access-2026-11-20.log`, `error-2026-11-20.log`, `access-2026-11-29.log` and `access-2026-11-30.log` planted empty, a graceful Apache reload restarted the loggers, which deleted the 11-20 and 11-29 files and kept 11-30, the oldest of the 7 kept days (then removed by hand); still every IPv4 ends in `.0` and no `caissio` line in `other_vhosts_access.log`; the purge of real files on 2026-12-11 was not observed)

## 8. Former URLs and external references

- [x] 8.1 Turn the repo-root `privacy.html` into the forwarding page of D9 (meta refresh, canonical, visible FR/EN link, `noindex`); verify the GitHub Pages URL lands on `https://caissio.app/privacy/`
- [x] 8.2 Play Console: privacy policy URL `https://caissio.app/privacy/`, website `https://caissio.app/`; verify both in the store listing (2026-12-03: set by the maintainer in the Play Console; the app is not public yet, so the public listing cannot show them)
- [x] 8.3 App repo: update `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md` with the new URLs and the hosting choice (commit in that repo); verify no `github.io` reference remains in them (2026-12-03: app repo commit a374077, merged and pushed; the About screen link stays a separate app change)

## 9. Project context and final checks

- [x] 9.1 Update `openspec/config.yaml` context: host chosen (the maintainer's Raspberry Pi, Apache, `https://caissio.app`), publication from `main`, and the app repo path on this machine (`~/projekts/caissio`); verify `openspec validate --all` passes
- [x] 9.2 Lint, typecheck and `nuxt generate` green; Lighthouse mobile on the home page in each language on `https://caissio.app` recorded; every changed page (legal notice, privacy policy) checked in a browser at 375 px and 1440 px (2026-12-03: lint, typecheck, tests and generate green; legal notice and privacy policy checked at 375 and 1440 px, the phone number now kept on one line; Lighthouse 12 mobile, local Chromium, 2026-12-03, identical in fr, en, es and pt-br: performance 89 over HTTP/1.1 (FCP 2.5 s, LCP 3.3 s), then 96 once mod_http2 was enabled on the server (FCP 2.1 s, LCP 2.4 s, TBT 0 ms, CLS 0.003); accessibility, best practices and SEO 100; remaining flags: 40 KiB unused JS, hero images larger than displayed)

## Workflow follow-up

- Archive this change once every task above is checked.
- App repo change: point `lib/features/settings/about_screen.dart` to `https://caissio.app/privacy/`.
- Separate task: upgrade the Pi to Debian 12, then run `deploy/setup.sh` again.
- Next site changes on the same Pi: Matomo, Nuxt Studio, feedback form.
