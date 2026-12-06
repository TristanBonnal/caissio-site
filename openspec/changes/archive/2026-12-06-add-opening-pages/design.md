# Design

## Context

- The app repo holds the 12 ready-made repertoires as PGN (`assets/starters/<key>.pgn`, 3 to 6 chapters each, `[Orientation]` white or black). Moves carry `{ note:<key> [%cal Gc6d5] [%csl Gc8] }` comments.
- The texts live in `lib/core/l10n/app_{fr,en,es,pt}.arb`: names (`starterCaroKann`), one-line ideas (`starterCaroKannHint`), chapter names (`starterChapterAdvance`, 39 keys) and notes (`starterNoteCaroBf5`, 108 keys). The notes already use each language's piece letters.
- `import:changelog` and `import:screens` already copy app material into this repo from `CAISSIO_APP_DIR` (default `../caissio`), so CI never needs the app repo.
- Blog diagrams: `scripts/render-diagram.mjs` renders a FEN to a vector board with Caïssio's pieces embedded as WebP (about 100 KB for a full position), with green arrows only.
- `chess.js` is a dev dependency; `@resvg/resvg-js` is a dependency (used for OG images).
- `seo-foundations` provides translated paths, the key points box, the maintainer's `Person` and the `x-default` rule; this change is applied after it.

## Goals / Non-Goals

**Goals:**
- The app repo stays the source of every line, name, note and arrow; written text is the only per-site material.
- Writing an opening page is writing prose: data placement, notation and diagrams come from the template.

**Non-Goals:**
- Pages per variation, database statistics and interactive boards (see proposal).

## Decisions

### D1. Import to one reviewed data file
`scripts/import-starters.mjs` reads the 12 PGN files and the four ARB files and writes `app/data/starters.json`, committed. For each repertoire it records:
- key, side, and name and idea in four languages (ARB `pt` maps to `pt-br`);
- each chapter's key and name in four languages;
- its main line and side lines as SAN with their branch points;
- for each move: its note text in four languages, arrows and highlights;
- the FEN of each diagram position.

Lines are replayed with `chess.js`. An illegal move, or a name or note key missing in a language, fails the import with the file, the key and the language. The app labels the call to action quotes (`startersAction`, `startersTitle`) are imported too, so the card matches the app's screens.
- Rejected: reading the app repo at build time — CI does not check it out, as for the changelog.
- Rejected: copying the PGN files and parsing at build — more build code, and a JSON diff shows what changed in review.

### D2. One page template, prose in Markdown with chapter blocks
Each opening page is `content/openings/<locale>/<slug>.md` in four new collections, like the blog's. Its front matter holds title, description, `key` (the app's repertoire key), `takeaways`, `faq` (3 to 5 question and answer pairs) and `related` (2 or 3 repertoire keys). Its body holds:
- the "who it suits and the idea" text;
- one `::opening-chapter{id="advance"}` block per chapter, holding that chapter's written paragraph.

The block's component renders, from `starters.json`, the chapter's name as `h2`, the main line, the diagram, the app's notes and the side lines, then the paragraph. `check:content` compares the blocks with the imported chapters (spec: written text kept in step) and counts the written words. The hub introduction is `content/pages/<locale>/openings.md`.
- Rejected: chapter paragraphs in front matter — long prose in YAML is hard to write and review.
- Rejected: one Vue file per opening — 48 templates to keep in step.
- Rejected: pages generated from the data alone — about 150 words each: thin content, and no answer to what players search.

### D3. Routes and slugs
The hub and the opening pages declare translated paths (seo-foundations D1): `/ouvertures`, `/openings`, `/aperturas`, `/aberturas`, with `[slug]` below. Translations are linked through `key`, as articles are through `translationKey`. Proposed slugs:

| Key | fr | en | es | pt-br |
|---|---|---|---|---|
| italian | partie-italienne | italian-game | apertura-italiana | abertura-italiana |
| ruy_lopez | partie-espagnole | ruy-lopez | apertura-espanola | ruy-lopez |
| london | systeme-de-londres | london-system | sistema-londres | sistema-londres |
| queens_gambit | gambit-dame | queens-gambit | gambito-de-dama | gambito-da-dama |
| english | partie-anglaise | english-opening | apertura-inglesa | abertura-inglesa |
| e4_others | alapin-et-avance | alapin-and-advance | alapin-y-avance | alapin-e-avanco |
| caro_kann | caro-kann | caro-kann-defense | defensa-caro-kann | defesa-caro-kann |
| sicilian | sicilienne-najdorf | sicilian-najdorf | siciliana-najdorf | siciliana-najdorf |
| french | defense-francaise | french-defense | defensa-francesa | defesa-francesa |
| open_games | repondre-1-e4-e5 | open-games-1-e4-e5 | aperturas-abiertas-1-e4-e5 | aberturas-abertas-1-e4-e5 |
| queens_gambit_declined | gambit-dame-refuse | queens-gambit-declined | gambito-de-dama-rehusado | gambito-da-dama-recusado |
| slav | defense-slave | slav-defense | defensa-eslava | defesa-eslava |

The two composite repertoires (`e4_others`, `open_games`) may get other slugs at outline time, chosen from the searches they answer (for example the Alapin against the Sicilian). Slugs are final once published.
- Rejected: English slugs in every language — searchers type the opening's name in their language.

### D4. Notation by language
A pure function writes SAN with the page language's piece letters (K Q R B N → fr R D T F C, es R D T A C, pt-BR R D T B C) and adds move numbers ("3.e5 Ff5", "3...Ff5" after a break). It is tested with `node --test`.
- Rejected: figurines (♘) — not in Lexend or Nunito, read unevenly by screen readers, and searchers type letters.

### D5. Diagrams shared across languages, raster thumbnails on the hub
`render-diagram.mjs` gains arrow colors and square highlights from the app's codes (G, R, Y, B in the app's colors). The import renders one SVG per chapter to `public/openings/diagrams/<key>-<chapter>.svg` and one per repertoire to `public/openings/diagrams/<key>.svg`, all committed like the blog's, and seen from the repertoire's side.
- Chapter position: the main line's last move that carries a note with arrows, or its final position if none; a chapter may name another ply in the data.
- Alt texts and captions are localized in the page, not in the file.
- The hub shows each repertoire as a raster thumbnail rendered from its SVG by `resvg` (about 240 px at 2×, AVIF/WebP through the image module), so the hub stays light.
- Rejected: one diagram per note — 10 or more diagrams of 100 KB on a page.
- Rejected: full SVGs on the hub — about 1.2 MB for 12 positions.

### D6. Call to action in the app's words
The card says "Train these N chapters in Caïssio", localized. It names the path with the imported app labels (in French: Répertoires, « Partir d'un répertoire prêt », then the repertoire's name), and carries the badge with campaign `opening-<key>` (kebab case) and `utm_content=<app key>` (`caro_kann`). The campaign serves Matomo's report; the content is the contract with the app, which reads it from the install referrer to suggest that repertoire on first launch (app change `open-starter-from-site`). Keeping the two apart lets campaign names change without breaking the app. The sticky and header download buttons stay as on every page.
- Rejected: the app parsing the campaign name — ties a reporting label to app behavior.
- Rejected: building the in-app suggestion here — it needs app code (`open-starter-from-site` in the app repo).

### D7. Related pages by pairing
The `related` keys follow who meets whom: each Black repertoire against 1.e4 links to the White repertoire that meets it (`caro_kann`, `french`, `sicilian` ↔ `e4_others`; `open_games` ↔ `italian`, `ruy_lopez`), and the 1.d4 repertoires link to each other (`queens_gambit` ↔ `queens_gambit_declined`, `slav`; `london` ↔ `queens_gambit_declined`, `slav`). `english` links to `queens_gambit` and `slav`. `check:content` rejects an unknown key.
- Rejected: the three most recent pages, as the blog does — no topical link.

### D8. Writing process
The guides' process is reused (add-guide-articles D1):
- one outline per opening, holding the idea, who it suits, each chapter's plans and usual mistake, questions taken from the language's searches, and sources;
- French written first and reviewed by the maintainer, then English, Spanish and Portuguese written natively from the outline;
- every move sequence quoted in prose checked with `chess.js` before publishing.

Texts are written in batches of three openings, so a review finding reaches the later ones.
- Rejected: one pass over all 48 texts — an early mistake repeats 48 times.

## Risks / Trade-offs

- [Chess mistakes in advice read by players stronger than the text] → outlines checked against standard references named in the task notes; lines come from the app, which the maintainer built; French reviewed before the other languages.
- [The app's lines change and the text describes an old line] → chapters added or removed fail the content check; changed notes and lines flow in on import, and the import diff names the chapters whose paragraph to reread.
- [Six menu items crowd the header at 1024 px] → checked in Portuguese and Spanish at 1024 px; if it does not fit, labels shorten before any item drops, and the change returns to the maintainer.
- [48 pages dilute conversion] → each page ends on the repertoire the reader just read, one tap from the app; Matomo reports badge clicks per `opening-<key>`.
- [Search results take months] → pages are in the sitemap and sent to IndexNow on publication (seo-foundations); Search Console shows impressions per page.

## Migration Plan

Additive: new pages, no URL moves. Publish the hub and the first batch of three openings in four languages, then each batch as it is reviewed. The hub lists only the openings already published, and lists all 12 once the last batch ships. Rollback: revert; IndexNow learns the removed URLs on the next publication.

## Open Questions

- Final slugs of the two composite repertoires (D3), chosen at outline time; they change URLs, not the structure.
