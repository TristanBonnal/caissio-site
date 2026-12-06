# Design

## Context

The build (`npm run generate`) writes plain static files to `.output/public`. Its HTML carries two inline executable scripts, the `window.__NUXT__` config and an import map, whose content changes with each build (build id), plus inline `style` attributes rendered by Vue. `caissio.app` is not registered yet (to buy at OVH). GitHub Pages serves the root of `main`, where `privacy.html` was restored on 2026-12-03 (commit b73f400) because the Play Console and the app's About screen (`lib/features/settings/about_screen.dart` in the app repo) point to it. The legal notice already hides its host section while it has no host details.

The Raspberry Pi, surveyed on 2026-12-03, is not a fresh machine: it is the maintainer's running web server.
- Raspberry Pi 4 Model B (4 GB), Debian 11 Bullseye arm64, 32 GB SD card, Wi-Fi only.
- Apache 2.4.67 (mpm_event) serves seven `*.tristan-bonnal.fr` sites on ports 80 and 443 (PHP-FPM 8.1 and 8.3, MariaDB, Redis), each with its own Let's Encrypt certificate obtained by certbot 1.12 with the Apache plugin; ddclient keeps the OVH DynHost record of `tristan-bonnal.fr` on the box's public IPv4.
- The box already forwards TCP 80, 443 and 22 to the Pi; the public IPv4 matches the DNS of `tristan-bonnal.fr`, so there is no CGNAT. The existing domain publishes no `AAAA` record.
- Enabled Apache modules include ssl, headers, rewrite, deflate, alias, dir and evasive; brotli and expires are available but not enabled; http2 was enabled on 2026-12-03 for every site (see D4). Debian's `other-vhosts-access-log.conf` logs every virtual host without its own `CustomLog` to `/var/log/apache2/other_vhosts_access.log` with full addresses, and `/etc/logrotate.d/apache2` keeps `/var/log/apache2/*.log` for 14 days.
- mod_evasive is global; its limits were raised on 2026-12-03 (10 requests per page, 150 per site per second, 60 s block) because a home page visit makes about 30 requests and the former limits (3, 15, 100 s) blocked first visits.
- `rrsync` is installed (`/usr/bin/rrsync`), Python 3.9 is available, sshd listens on 22 with fail2ban, ufw allows 80 and 443 and rate-limits 22 and 3306 (`ufw limit`: a seventh connection within 30 seconds from one address is refused, so the workflow opens only two).

The maintainer decided on 2026-12-03 to add the site to this Apache, to keep Bullseye for now (the Bookworm upgrade is a separate task), and to leave SSH and the firewall as they are.

## Goals / Non-Goals

**Goals:**
- One reproducible setup of the site's part of the server kept in the repo (`deploy/`), so it can be reinstalled on this Pi or another Debian with Apache.
- Publication that needs no access to the Pi beyond one restricted deploy key.
- No effect on the seven existing sites: a broken caissio release or configuration must never stop Apache from starting or reloading for them.
- Room for the later changes: Apache already runs PHP-FPM and MariaDB (Matomo) and has mod_proxy (feedback service).

**Non-Goals:**
- High availability: a home connection or power cut takes the site down; accepted for now.
- Monitoring and alerting (would need a third-party uptime service or a second machine).
- Changing the Pi's other sites, its SSH or firewall settings, or its operating system.

## Decisions

### D1. A virtual host in the existing Apache
`deploy/apache/caissio.app.conf` holds the site's three virtual hosts (port 80 for both names, `www` on 443, `caissio.app` on 443); `caissio.app-bootstrap.conf` holds only the port 80 host, used until the certificate exists. Both are copied to `/etc/apache2/sites-available/` and enabled with `a2ensite`. They use no `Define` (Apache defines are global, and the other sites define `DOMAIN` and `PROJECT_ROOT`) and enable no module.
The site is served from `/srv/caissio/current/public`, `current` being a symlink to the live release.
- Rejected: nginx beside Apache — both need ports 80 and 443. Moving the seven sites to nginx — risk to running sites for no gain to this one (maintainer's choice). Caddy, or a static host (Netlify, Cloudflare Pages) — the first has the same port conflict, the second puts a third party between visitors and every page, against the privacy promise.

### D2. Network: existing forwarding, DNS at OVH
No change to the box: 80, 443 and 22 already reach the Pi. OVH DNS holds an `A` record for `caissio.app` and a `CNAME` `www` → `caissio.app`; if the public IPv4 is dynamic, a DynHost entry for `caissio.app` is added to the existing ddclient configuration (its credentials stay on the Pi). No `AAAA` record, as for the existing domain, until inbound IPv6 through the box is verified.
- Rejected: Cloudflare Tunnel — Cloudflare sees all traffic (maintainer's choice). A VPS reverse proxy — a monthly cost and a second machine for a static site.

### D3. TLS with certbot's Apache plugin, certificate only
`certbot certonly --apache -d caissio.app -d www.caissio.app --deploy-hook "systemctl reload apache2"`: the same authenticator as the seven existing certificates, while the virtual host stays the file from the repo (certbot's installer would rewrite it into a `-le-ssl.conf` copy). The deploy hook is stored in the renewal configuration and reloads Apache after each renewal. TLS settings come from `/etc/letsencrypt/options-ssl-apache.conf`, already used by the other sites: TLS 1.2 and 1.3, Mozilla intermediate ciphers. `.app` is on the HSTS preload list, so port 80 only redirects.
Because the 443 host names certificate files that do not exist before the first run, setup enables the bootstrap host first, then switches to the full file once `/etc/letsencrypt/live/caissio.app/` exists.
- Rejected: DNS-01 through the OVH API — API credentials on the Pi for no benefit, port 80 is open. `certbot --apache` with the installer — the live configuration would drift from the repo.

### D4. Redirects, 404, caching and compression in Apache
- Port 80 (both names) and `www` on 443: `Redirect permanent / https://caissio.app/`, which keeps the path.
- `RedirectMatch 301 ^/privacy\.html$ /privacy/`; the prerendered refresh page stays in the build for other servers.
- `DirectoryIndex index.html`, `Options FollowSymLinks` (no `Indexes`, no `MultiViews`), `AllowOverride None`, `ErrorDocument 404 /404.html` (the generated localized 404 page, status kept at 404), `ServerSignature Off`.
- `Cache-Control` with mod_headers: `/_nuxt/` → `public, max-age=31536000, immutable`, except `/_nuxt/builds/latest.json` (the build manifest Nuxt polls) → `no-cache`; `/_ipx/`, `/screens/`, `/badges/`, `/_og/`, `/_og-static-fonts/` and image or font files elsewhere → `public, max-age=604800`; everything else (HTML, payloads, messages, sitemap, robots) → `no-cache`.
- Compression: mod_deflate is enabled globally, but a host-level `AddOutputFilterByType` replaces the global type list of `deflate.conf`, so the host lists every type it compresses: HTML, CSS, JavaScript, JSON, XML, SVG and text. Debian's Apache has no `DeflateAlterETag`, so compressed responses would carry `-gzip` ETags that never revalidate: the host sets `FileETag None`, and revalidation uses `Last-Modified`, which rsync keeps from the build.
- HTTP/2: first rejected because enabling mod_http2 is global (Debian's `http2.conf` sets `Protocols h2 h2c http/1.1` for every site), then enabled on 2026-12-03 with the owner's agreement after Lighthouse flagged the 29 requests of the home page served over HTTP/1.1. The server runs mpm_event without mod_php, which HTTP/2 needs; HTTP/1.1 clients are still served. `setup.sh` checks nothing about it, the README recommends it.
- Rejected: pre-compressed `.gz` files served through mod_rewrite — rules per type and for directory indexes, for a CPU saving the Pi 4 does not need. Brotli — enabling mod_brotli is global, for a gain over gzip the Pi does not need. mod_expires — mod_headers is enabled already and states the policy exactly.

### D5. Content security policy with per-build script hashes
`scripts/build-csp.mjs` reads every generated HTML file, hashes each inline executable script (SHA-256 of the classic `window.__NUXT__` script and of the import map; `application/json` and `application/ld+json` scripts are data and need none) and each inline event handler attribute, decoded as the browser reads it (`@nuxt/image` renders `onerror="this.setAttribute('data-error', 1)"` on every image), and writes `.output/apache-csp.conf` with one line: `Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-hashes' <hashes>; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"`. The file ships inside the release and the 443 host reads it with `IncludeOptional /srv/caissio/current/apache-csp.conf`, so the policy always matches the live HTML, and a missing file never stops Apache. The other headers are static in the host: `Strict-Transport-Security "max-age=63072000; includeSubDomains"`, `X-Content-Type-Options nosniff`, `Referrer-Policy strict-origin-when-cross-origin`, `Permissions-Policy "camera=(), microphone=(), geolocation=()"`.
Because Apache parses this file as configuration, `activate` accepts a release only if the file is exactly one line matching `^Header always set Content-Security-Policy "[A-Za-z0-9 ':;/+=.-]+"$`; the deploy key can therefore not inject other directives.
- `'unsafe-hashes'` lets hashes match event handler attributes; only the hashed handler runs, any other inline code stays blocked. Without it, a browser run through Apache showed one CSP violation per image on every page (2026-12-03).
- `style-src 'unsafe-inline'` stays because Vue writes `style` attributes that change at runtime (hashing them would need `'unsafe-hashes'` in `style-src` and a hash per value); Observatory grades on scripts.
- Rejected: `script-src 'unsafe-inline'` — defeats the policy and costs Observatory points. Stripping the `onerror` attributes from the built HTML, or overriding them on each `<NuxtImg>` — rewriting a dependency's output, easy to miss on a new image. `nuxt-security` — its static mode emits the policy as a `<meta>` tag, which cannot carry `frame-ancestors`. A nonce — needs a server rendering each response. A plain `Include` — a release without the file would make every Apache reload fail.

### D6. Publication: GitHub Actions, rsync over SSH, atomic symlink switch
Workflow `.github/workflows/deploy.yml`, on push to `main` and manual dispatch. A build job always runs: `npm ci` → `check:content` → `lint` → `typecheck` → `generate` → `check:budget` → `build-csp`. A publish job runs only when the repository variable `DEPLOY_ENABLED` is `true` (so pushes before go-live do not fail): `check:host` (fails naming each of `LEGAL_HOST_NAME`, `LEGAL_HOST_ADDRESS`, `LEGAL_HOST_PHONE` that is empty) → `rsync -a --delete` of `public/` and `apache-csp.conf` to `releases/<commit-sha>/` → `ssh … activate <commit-sha>`. A `concurrency` group keeps two publications from overlapping.
On the Pi, user `deploy` (no password, sudo limited to `apache2ctl configtest` and `apache2ctl graceful`, the command systemd itself runs to reload Apache on Debian) has one `authorized_keys` entry with `restrict` and the forced command `caissio-deploy-gate`, which accepts only an `rsync --server` confined to `/srv/caissio/releases` by `rrsync`, `activate <sha>` or `list`. `caissio-activate` checks the release (`public/index.html` present, CSP file valid as in D5), hard-links into it the fingerprinted `/_nuxt/` assets the live release was built with (listed in its `own-assets` file at its first activation, so carried files are never carried again), points a temporary symlink at it and renames it over `current` (`ln -sfn` + `mv -T`, atomic), runs `apache2ctl configtest` and swaps back if it fails, reloads Apache with `apache2ctl graceful`, and deletes all releases but the 5 newest and the live one. Rollback is `activate <older-sha>` from the maintainer's machine.
SSH stays on port 22, where fail2ban already watches; the deploy key cannot open a shell.
- Rejected: a self-hosted runner on the Pi — it would run workflow code with the Pi's access on every job; the forced command is narrower. Building on the Pi — slow and needs Node there. `rsync --delete` into the live directory — visitors could get a page and assets from different versions. A bare symlink switch — a page loaded just before it asks for its assets just after, and the old fingerprinted names are gone (one 404 in 3,276 fetches during the publication of 2026-12-03). Keeping every old asset — releases would grow without bound; one version back covers a page load. A dedicated high SSH port and sshd hardening — the maintainer keeps the current SSH setup.

### D7. Host details from repository variables
Since the site is self-hosted, the host is the maintainer: the notice publishes their own name, postal address and phone (the maintainer's decision, task 1.3). These stay out of the public repository and its history, so that moving to another host later removes them everywhere. The repository variables `LEGAL_HOST_NAME`, `LEGAL_HOST_ADDRESS` and `LEGAL_HOST_PHONE` reach the build as environment variables; `scripts/legal-host.mjs` reads them, and `nuxt.config.ts` bakes them into the legal page with a Vite `define` (`__LEGAL_HOST__`), so they appear in that page and its chunk only, not in the payload of every page. The legal notice shows the section only when all three are set, with the phone as a `tel:` link. `scripts/check-host.mjs` reads the same variables and runs only in the publish job, so local builds and the build job keep working without the details.
- Rejected: the details in `app.config.ts` — committed to the public repository for good (decided on 2026-12-03). Repository secrets — they are published on the page anyway, and GitHub masks secrets in logs, which would hide them from review; variables stay readable in the repository settings. Nuxt's public runtime config — it is serialized into every page's HTML.

### D8. Anonymised logs through a piped logger, 7 days
Each of the three virtual hosts logs through `/usr/local/bin/caissio-anonlog` (Python 3 standard library), started by Apache as a piped logger (`CustomLog "||… access" combined`, `ErrorLog "||… error"`). For the access log it rewrites the first field, the client address; for the error log, the address in `[client …]`. IPv4 keeps its first 24 bits, IPv6 its first 48, the rest zeroed. It writes `/var/log/caissio/<kind>-<YYYY-MM-DD>.log`, one file per day, and deletes the files of its kind older than 7 days when the day changes and when it starts. Since every caissio host has its own `CustomLog`, none of its requests reach Debian's `other_vhosts_access.log`; `/var/log/caissio/` is outside `/var/log/apache2/`, whose logrotate keeps 14 days.
- Rejected: logrotate with `copytruncate` — the pipe outlives rotations; a file per day kept by the logger itself is simpler and testable. An Apache log format without the address — nothing left to diagnose abuse with. A third-party anonymiser package — a dependency for about 80 lines of Python.

### D9. Former GitHub Pages URL
Once `https://caissio.app/privacy/` answers, the repo-root `privacy.html` (served by GitHub Pages) becomes a forwarding page: `<meta http-equiv="refresh" content="0; url=https://caissio.app/privacy/">`, a canonical to it, a visible link in French and English, `noindex`. GitHub Pages stays enabled for as long as released app versions carry the old link; dropping it waits for an app release with the new URL and most users updated (an app-repo change).
- Rejected: turning GitHub Pages off — breaks the link in installed apps. A JavaScript redirect — the meta refresh works without scripts.

### D10. Play Console and app repo
Privacy policy URL → `https://caissio.app/privacy/`; store listing website → `https://caissio.app/`, set by hand in the Play Console or with the app repo's `tool/play_listing.py --website`. `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md` in the app repo record the new URLs and the hosting choice.

### D11. What the public repo may contain
`caissio-site` is public: `deploy/` holds no IP address, LAN address, user name, DynHost credential or key. Hosts, ports and keys come from repository secrets and from arguments to the setup script.

## Risks / Trade-offs

- [A caissio file breaks Apache for the seven other sites] → the CSP file is read with `IncludeOptional` and validated by `activate`; `activate` swaps back when `configtest` fails; the 443 host is enabled only once its certificate exists.
- [Debian 11 is past its LTS end (August 2026)] → no new exposure beyond the existing sites; the Bookworm upgrade is a separate task, after which `deploy/setup.sh` is run again.
- [Home connection or power cut while Google reviews the app] → the GitHub Pages forwarding page still answers for the old URL; short outages accepted; a UPS is an option.
- [SD card wear] → caissio logs are small and kept 7 days; an SSD boot would help every site on the Pi.
- [CSP breaks a feature after a dependency update] → the policy is generated from the HTML at each build; a Playwright check of the console for CSP violations runs in the verification tasks.
- [Between the symlink switch and the reload, new HTML is served with the previous build's CSP hashes] → the reload follows the switch at once (graceful); a script blocked in that window only affects a visitor's first load, and a reload fixes it.
- [A graceful reload for each publication touches every site] → graceful reloads finish running requests; publications are a few per day at most.
- [mod_evasive blocks a real visitor or a test tool] → limits raised (see Context); Lighthouse and Playwright verification runs stay well below 150 requests per second.
- [Deploy key leaked] → it can only upload releases and switch among them, not run a shell; rotate it in the repository secrets.

## Migration Plan

1. Buy `caissio.app` at OVH; set the `A` and `www` records (and DynHost in ddclient if the IPv4 is dynamic).
2. Run `deploy/setup.sh` on the Pi: deploy user, directories, scripts, sudo rule, bootstrap host; check the seven sites still answer.
3. `certbot certonly --apache`; run `deploy/setup.sh` again to enable the full host; first manual publication with `activate`.
4. Set the host details' repository variables and `DEPLOY_ENABLED`; push to `main` and verify every spec scenario on `https://caissio.app/`.
5. Turn the GitHub Pages `privacy.html` into the forwarding page.
6. Update the Play Console URLs, then the app repo docs.
Rollback: before step 5, nothing public changes (GitHub Pages keeps serving the old page); after it, `activate <older-sha>` restores a previous release, and the forwarding page can be reverted to the restored `privacy.html` with one commit. Removing the site from the Pi is `a2dissite caissio.app` and a reload.

## Open Questions

- Whether the box's public IPv4 is fixed: decides whether ddclient gets a `caissio.app` entry.
- Whether the box lets inbound IPv6 reach the Pi: decides whether an `AAAA` record is published later.
