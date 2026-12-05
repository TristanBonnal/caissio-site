# Design

## Context

- Head tags come from `@nuxtjs/i18n` (strict SEO mode, French as default locale at `/`), `nuxt-seo-utils`, `nuxt-schema-org` (identity set once in `nuxt.config.ts`) and `@nuxtjs/sitemap`, which writes its own hreflang alternates, `x-default` → French today.
- The home page disables the title template (`useHead({ titleTemplate: null })`) so its title starts with "Caïssio"; every other page gets " | Caïssio".
- Articles: `content/blog/<locale>/<slug>.md`, front matter checked by a zod schema in `content.config.ts` and by `scripts/check-content.mjs`; `BlogPosting` and `BreadcrumbList` built in `app/pages/blog/[slug].vue`, author as a bare `Person` name.
- Markdown pages (privacy) live in `content/pages/<locale>/`; publisher facts in `app/app.config.ts`.
- Publication: `.github/workflows/deploy.yml` uploads the release to the Pi and runs `activate <sha>`; the site stays plain static files (hosting spec).

## Goals / Non-Goals

**Goals:**
- One source for each fact: the maintainer's name and profiles live in the app config and feed the About page, the byline and the JSON-LD.
- Translated paths through the i18n module, so the opening pages of the next change reuse the same mechanism.
- IndexNow notifications that only fire for real text changes.

**Non-Goals:**
- Search Console and Bing Webmaster Tools set up from the repository: the maintainer does it (tasks section 6).
- Rewriting the 16 articles beyond adding their key points.

## Decisions

### D1. Translated paths with the i18n module's per-page paths
The About page declares its four paths in its page meta (`customRoutes: 'meta'`): `/a-propos`, `/about`, `/acerca-de`, `/sobre` under each prefix. Hreflang, the language switcher, the sitemap and prerendering follow the module's routes; other pages keep one path for all languages.
- Rejected: one page file per language — four copies of the same template.
- Rejected: an English path in every language — the maintainer chose translated paths (exploration, 2026-12-05), which carry the language's words in the URL.

### D2. `x-default` to English without moving French off `/`
A head entry with the same key as the module's `x-default` link replaces it on every page: it points to the page's English alternate when one exists, otherwise its French one. The sitemap's alternates get the same rule through the sitemap module's hook on resolved URLs.
- Rejected: making English the default locale — every French URL would move under `/fr/` and every live URL would need a redirect.
- Rejected: dropping `x-default` — visitors in other languages would get whatever version the engine picks, often French.

### D3. Brand last on the home page
The home page drops `titleTemplate: null` and gets the site-wide " | Caïssio" suffix; its title strings name the search phrase first. Proposed titles (final wording checked against the voice guide while writing):

| Language | Title |
|---|---|
| fr | Apprendre ses ouvertures d'échecs, pour de bon \| Caïssio |
| en | Chess Opening Trainer with Spaced Repetition \| Caïssio |
| es | Entrena tus aperturas de ajedrez sin olvidarlas \| Caïssio |
| pt-br | Treine suas aberturas de xadrez sem esquecer \| Caïssio |

- Rejected: keep the brand first — an unknown name takes the words searchers read first.
- Rejected: a list of keywords — truncated past 60 characters and on the voice guide's avoid side.

### D4. Key points as front matter
Each article gains `takeaways` (3 to 5 strings of at most 160 characters) in its front matter, enforced by the zod schema and by `check:content`, which names the article. The article page renders them under the date line, in a box with a level-2 heading ("L'essentiel", "Key points", "Lo esencial", "O essencial") before the body. The 16 existing articles get theirs, written natively per language.
- Rejected: reusing `description` — one sentence capped by the meta length, and already shown as the lede.
- Rejected: summaries generated at build time — machine text against the voice guide, and not reviewable.
- Rejected: a summary at the end — skimmers and answer engines read the top.

### D5. About page in Markdown
The About text is `content/pages/<locale>/about.md` in the existing pages collection, written natively per language. A page template adds the definition sentence's styling, the Play Store badge (campaign `about`), the author anchor and the JSON-LD.
- Rejected: strings in `i18n/locales/*.json` — long prose split into keys is hard to write and to review.

### D6. One identity for the maintainer and the organization
`app.config.ts` gains `publisher.profiles` (the maintainer's public profile URLs) and `app.profiles` (Caïssio's own, empty if none). The `Organization` identity in `nuxt.config.ts` gets `sameAs` (Play Store listing plus `app.profiles`). Its localized description is added by the default layout on every page, merged into the identity node by its `@id`. The article author becomes one `Person` with a fixed `@id` on every page and language, `url` set to the About page's author anchor in the page language, and `sameAs` from `publisher.profiles`. The byline links to the same anchor.
- Rejected: an English-only description in `nuxt.config.ts` — mixed languages in a French page's graph.
- Rejected: a separate author page per language — one maintainer, and the About page already holds his section.

### D7. IndexNow from the publish job, driven by text digests
- The build writes `/indexnow-digests.json`: for each sitemap URL, a hash of the page's title, meta description and the text of its `main` element. Asset hashes are left out, so a code-only commit changes no digest.
- Before activation, the publish job fetches the live `/indexnow-digests.json`. After activation, it sends the URLs that are new or whose digest changed to `https://api.indexnow.org/indexnow` in one POST, with the key and the key file location.
- Without a previous digest file (first run), every sitemap URL is sent once.
- The step runs with `continue-on-error`, so a failure only logs.
- The key is a fixed 32-character hex string committed as `public/<key>.txt`: IndexNow verifies ownership by fetching it, so it is public by design.
- The digest and diff logic is a pure module tested with `node --test`.
- Rejected: sending every sitemap URL on each publication — IndexNow asks for changed URLs only, and repeated submissions can get a key ignored.
- Rejected: sitemap `lastmod` — it comes from source file dates and misses copy changes made in `i18n/locales/*.json`.
- Rejected: notifying from the Pi — puts logic on the server, against plain static hosting.
- Rejected: downloading the previous release artifact from GitHub — kept 7 days only, and needs API access from the job.

### D8. Blog listing wording only
The listing's `h1`, meta title and intro change in the four locale files; the menu label stays "Blog" and no URL moves (decided with the maintainer, 2026-12-05).
- Rejected: renaming `/blog/` — redirects for 16 articles, for a weak URL signal.

## Risks / Trade-offs

- [The About page states something the maintainer did not supply] → the author section is written from the maintainer's answers only (task 3.1), and the facts scenario is checked before publishing.
- [The `x-default` override and the i18n module disagree after an upgrade] → a test reads the built HTML and sitemap of an article with and without an English version and checks both `x-default` targets.
- [IndexNow digests miss a change shown only by JavaScript] → pages are prerendered, so their text is in the HTML the digest reads.
- [The digest file is public] → it holds hashes of public pages only and is listed nowhere.
- [Title change resets how Google shows the home page] → the site is two days old: the cost is lowest now.

## Migration Plan

Ship as one release. The new paths add pages and move none. The first publication sends every URL to IndexNow once. Rollback: revert the commit; the key file staying online is harmless.

## Open Questions

- The maintainer's chess background and the profiles to list (task 3.1): changes the wording of the author section and the `sameAs` lists, not the structure.
