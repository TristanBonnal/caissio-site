# Design

## Context

All marketing copy lives in `i18n/locales/{fr,en,es,pt-br}.json` (210 strings in French), written during the first change with accuracy first. The privacy policy and legal notice are Markdown pages under `content/pages/`. `scripts/check-content.mjs` already compares keys across languages. The app repo's `docs/store-listing.md` holds the store copy, which the site's claims must match. The user chose to keep "vous" in French; Spanish and Portuguese already use "tú" and "você".

## Goals / Non-Goals

**Goals:**
- A voice that works natively in each language, documented so that articles and later pages follow it.
- An automatic guard against the most common drift (clichés).

**Non-Goals:**
- Changing the page structure, sections or keys.
- Automatic judgement of tone: only the avoid list is checked by script; the rest is review against the guide.

## Decisions

### D1. Voice guide in `docs/voice.md`
One Markdown file, one section per language: address, register (club player to club player: direct, a little wry, never condescending), sentence length (most under 20 words), the glossary (term, meaning, when to use it), the avoid list, and three before/after pairs from the real site. The French glossary draws on the words of French club and online play (prépa, théorie, ligne, coup du livre, sortir de la théorie, trou de mémoire, gaffe, transposition, finale, cadence, blitz); the others are built natively in the same way, not translated term by term.
- Rejected: putting the voice in `openspec/config.yaml` context — it is read by planning tools, not by whoever writes copy or Studio content later. One guide per language file — four files to keep in step for shared rules.

### D2. Avoid list enforced by the content check
`content/voice-avoid.json` maps each language to phrases (case- and accent-insensitive whole-word matches); `scripts/check-content.mjs` scans every locale string except `legal.*`, `privacy.*` and `*.alt`, and blog Markdown bodies, and fails with key and phrase. The list starts with about 15 phrases per language and grows when review finds new ones.
- Rejected: a tone linter or an LLM call in CI — non-deterministic and a third party in the pipeline. Review only — the clichés would come back with the next quick edit.

### D3. Rewrite per language, from a shared message map
For each section, a short message map (what the reader must take away, the facts, the keyword) is fixed first in English in the task notes; each language is then written from that map, with its own situations and idioms. Translators' traps are avoided by never starting from another language's sentence.
- Rejected: rewrite French, then translate — exactly the "machine-literal" copy the project context forbids.

### D4. Scope
Rewritten: hero, trust strip labels, feature texts and bullets, pricing intro, FAQ, CTAs, sticky bar, language banner, blog listing texts, 404, meta titles and descriptions. Kept as they are: legal notice, privacy policy, alt texts, structured data names, plan names and prices.
- Rejected: including alt texts — they must describe the screenshot for screen-reader users, not sell it.

## Risks / Trade-offs

- [Longer strings break the layout at 375 px] → every changed page checked at 375 px; strings that wrap badly are shortened, not the layout changed.
- [Jargon loses beginners] → the guide keeps jargon to terms a player knows after a few months of online play; FAQ answers stay plain.
- [Title and description lengths drift past search limits] → titles kept ≤ 60 characters and descriptions ≤ 155, checked by the content check.
