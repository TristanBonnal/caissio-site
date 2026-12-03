# Design

## Context

The build (`npm run generate`) writes plain static files to `.output/public`. Its HTML carries two inline executable scripts, the `window.__NUXT__` config and an import map, whose content changes with each build (build id), plus inline `style` attributes rendered by Vue. `caissio.app` is not registered yet (to buy at OVH). The Raspberry Pi sits on the home network behind the ISP box; nothing is installed on it for the site yet. GitHub Pages serves the root of `main`, where `privacy.html` was restored on 2026-12-03 (commit b73f400) because the Play Console and the app's About screen (`lib/features/settings/about_screen.dart` in the app repo) point to it. The legal notice already hides its host section while `app.config.ts` has `host: null`.

Assumptions, to confirm in the first tasks: a Raspberry Pi 4 or 5 on Raspberry Pi OS Lite 64-bit (Debian Bookworm), booting from SSD or a good SD card; a box with a public IPv4 (fixed or dynamic) that allows forwarding ports 80 and 443.

## Goals / Non-Goals

**Goals:**
- One reproducible server setup kept in the repo (`deploy/`), so the Pi can be rebuilt from scratch.
- Publication that needs no access to the Pi beyond one restricted deploy key.
- Room for the later changes: nginx can host Matomo (PHP-FPM) and the feedback service (reverse proxy) as extra server blocks or locations.

**Non-Goals:**
- High availability: a home connection or power cut takes the site down; accepted for now.
- Monitoring and alerting (would need a third-party uptime service or a second machine).

## Decisions

### D1. nginx on Raspberry Pi OS
nginx from Debian packages serves `/srv/caissio/current`, a symlink to the live release. Config lives in the repo as `deploy/nginx/caissio.app.conf` plus small snippets (headers, caching), copied to `/etc/nginx/` by a setup script.
- Rejected: Caddy — automatic HTTPS is simpler, but nginx is the stack the maintainer runs daily, and PHP-FPM for Matomo is better documented with nginx. A static host (Netlify, Cloudflare Pages) — a third party serving every page, against the privacy promise and the user's choice.

### D2. Network: box port forwarding, DNS at OVH
The box gives the Pi a fixed LAN address (DHCP reservation) and forwards TCP 80 and 443 to it, plus one high TCP port for deploy SSH (D6). OVH DNS holds `A` (and `AAAA` if the box routes IPv6 to the Pi) for `caissio.app` and a `CNAME` `www` → `caissio.app`. If the public IPv4 is dynamic, OVH DynHost keeps the `A` record current through `ddclient` on the Pi.
- Rejected: Cloudflare Tunnel — no open port, but Cloudflare sees all traffic (user's choice). A VPS reverse proxy — a monthly cost and a second machine for a static site.

### D3. TLS with certbot over HTTP-01
certbot (Debian package, nginx plugin) gets the Let's Encrypt certificate for `caissio.app` and `www.caissio.app` and renews it with its systemd timer; a renewal hook reloads nginx. TLS 1.2 and 1.3 only, Mozilla "intermediate" ciphers. `.app` is on the HSTS preload list, so HTTP must only redirect.
- Rejected: DNS-01 through the OVH API — needs API credentials on the Pi; port 80 is open anyway.

### D4. Redirects, 404 and caching in nginx
- Port 80 (both names) and `www` on 443 return `301 https://caissio.app$request_uri`.
- `location = /privacy.html { return 301 /privacy/; }`; the prerendered refresh page stays in the build for other servers.
- `try_files $uri $uri/index.html =404;` with `error_page 404 /404.html;` (the generated localized 404 page, status kept at 404).
- `Cache-Control`: `/_nuxt/` → `public, max-age=31536000, immutable`; `/_ipx/`, `/screens/`, `/badges/`, `/_og/`, fonts and images → `public, max-age=604800`; everything else (HTML, sitemap, robots) → `no-cache` with ETag revalidation.
- Compression: the build writes a `.gz` next to every text file (`scripts/precompress.mjs`), served by `gzip_static on`; `gzip on` covers the rest.
- Rejected: brotli — not in Debian's nginx without a third-party module; gzip meets the spec. Meta refresh alone for `/privacy.html` — a 301 is what crawlers and Google's review bot follow best.

### D5. Content security policy with per-build script hashes
`scripts/build-csp.mjs` reads every generated HTML file, hashes each inline executable script (SHA-256; JSON and JSON-LD script types are data and need none) and writes `.output/nginx-csp.conf` with one `add_header Content-Security-Policy "…" always;` line: `default-src 'self'; script-src 'self' <hashes>; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`. The file ships inside the release and nginx includes it from `/srv/caissio/current/`, so the policy always matches the live HTML. Other headers (HSTS 2 years with subdomains, nosniff, referrer policy, permissions policy) are static in a snippet.
- `style-src 'unsafe-inline'` stays because Vue writes `style` attributes (hashing attributes would need `'unsafe-hashes'` and a hash per value); Observatory grades on scripts.
- Rejected: `script-src 'unsafe-inline'` — defeats the policy and costs Observatory points. `nuxt-security` — its static mode emits the policy as a `<meta>` tag, which cannot carry `frame-ancestors`, and adds runtime middleware the static site does not use. A CSP nonce — needs a server rendering each response.

### D6. Publication: GitHub Actions, rsync over SSH, atomic symlink switch
Workflow `.github/workflows/deploy.yml`, on push to `main` (and manual dispatch): `npm ci` → `check:content` → `lint` → `typecheck` → `scripts/check-host.mjs` (fails if any of `host.name`, `host.address`, `host.phone` is empty) → `generate` → `build-csp` → `precompress` → `rsync` to `/srv/caissio/releases/<commit-sha>/` → `ssh … activate <commit-sha>`.
On the Pi, user `deploy` (no password, sudo limited to `nginx -t` and `systemctl reload nginx`) has one `authorized_keys` entry with `restrict` and a forced command, `deploy/bin/caissio-deploy-gate`, that accepts only an `rsync --server` into `releases/` (through `rrsync`) or `activate <sha>`. `activate` checks the release has `index.html` and `nginx-csp.conf`, runs `nginx -t`, swaps the `current` symlink with `ln -sfn` + `mv -T` (atomic rename), reloads nginx and deletes all but the 5 newest releases. Rollback is `activate <older-sha>` from the maintainer's machine; `list` prints the kept releases.
SSH listens on a high port forwarded by the box, keys only, root login off, fail2ban on the SSH jail. Secrets in the repository: `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_KEY`, `DEPLOY_KNOWN_HOSTS`.
- Rejected: a self-hosted runner on the Pi — no inbound SSH, but it runs workflow code with the Pi's access on every job; the forced command is narrower. Building on the Pi — slow and needs Node there (user's choice). `rsync --delete` into the live directory — visitors could get a page and assets from different versions.

### D7. Host details as configuration
`app.config.ts` `host` becomes `{ name, address, phone }` (empty strings until known). The legal notice shows the section only when all three are set, with the phone as a `tel:` link. `scripts/check-host.mjs` runs only in the deploy workflow, so local builds keep working without the details.
- Rejected: repository secrets for the host details — they are published on the page anyway, and a secret would hide them from review.

### D8. Anonymised access logs, 7 days
An nginx `map` rewrites `$remote_addr` into `$remote_addr_anon` (IPv4 last byte → 0, IPv6 kept to its first 48 bits); the access log uses the combined format with `$remote_addr_anon` in place of the address. The error log, whose lines nginx writes with the full client address, is set to `crit` so that ordinary request errors are not logged. logrotate rotates both daily and keeps 7 files.
- Rejected: no access log at all — nothing to diagnose attacks or broken links with. Full IPs — personal data without need.

### D9. Former GitHub Pages URL
Once `https://caissio.app/privacy/` answers, the repo-root `privacy.html` (served by GitHub Pages) becomes a forwarding page: `<meta http-equiv="refresh" content="0; url=https://caissio.app/privacy/">`, a canonical to it, a visible link in French and English, `noindex`. GitHub Pages stays enabled for as long as released app versions carry the old link; dropping it waits for an app release with the new URL and most users updated (an app-repo change).
- Rejected: turning GitHub Pages off — breaks the link in installed apps. A JavaScript redirect — the meta refresh works without scripts.

### D10. Play Console and app repo
Privacy policy URL → `https://caissio.app/privacy/`; store listing website → `https://caissio.app/`, set by hand in the Play Console or with the app repo's `tool/play_listing.py --website`. `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md` in the app repo record the new URLs and the hosting choice.

## Risks / Trade-offs

- [ISP gives no public IPv4 (CGNAT) or blocks ports 80/443] → checked first (task 1.1); if so, the change pauses and the exposure decision is revisited with the user.
- [Home connection or power cut while Google reviews the app] → the GitHub Pages forwarding page still answers for the old URL; short outages accepted; a UPS is an option.
- [Opening SSH to the internet] → keys only, high port, fail2ban, a forced command that can only write to `releases/` or switch versions.
- [SD card wear from logs] → SSD boot recommended; logs rotate daily and stay small (7 days).
- [CSP breaks a feature after a dependency update] → the policy is generated from the HTML at each build; a Playwright check of the console for CSP violations runs in the verification tasks.
- [Between the symlink switch and the nginx reload, new HTML is served with the previous build's CSP hashes] → the reload follows the switch at once (under a second, graceful); a script blocked in that window only affects a visitor's first load, and a reload fixes it.
- [Deploy key leaked] → it can only upload releases and switch among them, not run a shell; rotate it in the repository secrets.

## Migration Plan

1. Buy `caissio.app` at OVH; check the box's public IPv4 and port forwarding.
2. Set up the Pi from `deploy/` (nginx, certbot, deploy user, logs, firewall).
3. DNS records, certificate, first manual publication with `activate`.
4. Fill the host details; enable the workflow; push to `main` and verify every spec scenario on `https://caissio.app/`.
5. Turn the GitHub Pages `privacy.html` into the forwarding page.
6. Update the Play Console URLs, then the app repo docs.
Rollback: before step 5, nothing public changes (GitHub Pages keeps serving the old page); after it, `activate <older-sha>` restores a previous release, and the forwarding page can be reverted to the restored `privacy.html` with one commit.

## Open Questions

- Box model and ISP: changes the port-forwarding screens, not the design.
- Whether the box routes IPv6 to the Pi: decides whether an `AAAA` record is published.
