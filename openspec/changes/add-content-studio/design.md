# Design

## Context

Nuxt Studio is now an open-source Nuxt module (`nuxt-studio`) that adds an in-page editor for `@nuxt/content` collections, signs in through a GitHub OAuth app and commits through the GitHub API with the signed-in user's token. It needs server routes (authentication, callbacks), so it cannot run on a purely static host. The site is `@nuxt/content` v3 with collections for `content/blog/**` and `content/pages/**`, published statically by `host-on-raspberry-pi` (GitHub Actions → rsync → atomic switch on the Pi). The user chose to run Studio on the Pi at `admin.caissio.app`. Debian Bookworm's Node.js (18) is older than Nuxt 4 supports.

## Goals / Non-Goals

**Goals:**
- One codebase, two builds: the public static site and the admin server.
- Only the maintainer can edit; editing goes through Git like any change.

**Non-Goals:**
- High availability of the editor; it may restart during a publication.

## Decisions

### D1. Admin build variant of the same repo
`nuxt.config.ts` adds `nuxt-studio` and the Nitro `node-server` preset only when `CAISSIO_ADMIN=1`; the public build is unchanged (static preset, no module). The admin build keeps every page server-rendered on request so the preview reflects unpublished edits; measurement and the Play Store campaign links behave as on any non-production host (nothing sent).
- Rejected: a separate admin repository — two copies of components and content config to keep in step. Studio in every build — editor code and server routes in a static site.

### D2. Runs on the Pi as a systemd service behind Apache
Node.js 24 LTS from NodeSource; `caissio-admin.service` (user `caissio-admin`, `NODE_ENV=production`, `PORT=3100`, bound to 127.0.0.1, `EnvironmentFile=/etc/caissio-admin.env` holding the OAuth client id and secret, mode 0600, memory limit 512 MB, restart on failure). An Apache virtual host `admin.caissio.app` (certificate via certbot, mod_proxy_http enabled for it) proxies to it and adds `X-Robots-Tag` and the site's security headers. Apache has no per-route request limit, so the admin server rate-limits its auth routes itself; mod_evasive stays the server-wide backstop.
- Rejected: Studio on Vercel or NuxtHub — a third party hosting the editor and the token flow, against the self-hosting choice. Running `nuxt dev` on the Pi — dev server on the internet.

### D3. Access limited to repository writers
Studio's GitHub provider checks the signed-in user's permission on `TristanBonnal/caissio-site`; only `write` or above opens the editor. The OAuth app is owned by the maintainer, callback `https://admin.caissio.app/__nuxt_studio/auth/github` (exact path checked against the installed module version).
- Rejected: an extra HTTP basic-auth layer — a second password for one user, and Studio's GitHub check already gates every write (a stranger's token cannot commit to the repo anyway).

### D4. Deployed with the public site
The deploy workflow also runs `CAISSIO_ADMIN=1 nuxt build`, uploads `.output` to `/srv/caissio-admin/releases/<sha>/` and calls `activate-admin <sha>` through the deploy gate, which switches the symlink and restarts the service; 5 releases kept. A Studio commit therefore also redeploys the editor.
- Rejected: building on the Pi — slow and the user chose CI builds.

### D5. Scope of editable content
Studio edits the `blog` and `pages` collections and uploads images to `public/blog/`. Interface strings and `app/data/changelog.json` stay out (not content collections; the changelog is imported from the app).

## Risks / Trade-offs

- [`nuxt-studio` incompatible with the installed `@nuxt/content` or `@nuxtjs/i18n` versions] → task 1.1 is a spike in a branch; if it fails, the change pauses and the user decides (wait for a release, or local-only Studio).
- [Pi memory with Node, Apache, PHP and MariaDB] → 512 MB limit on the service, checked under use.
- [Studio commit breaks content rules] → the deploy workflow's content check refuses publication; the previous version stays live, and the editor shows the failing commit in GitHub.
- [OAuth secret leak] → secret only in `/etc/caissio-admin.env` (0600) and GitHub's OAuth app; rotating it is documented.
