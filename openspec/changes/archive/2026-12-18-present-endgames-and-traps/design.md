# Design

## Context

The home page's features are a typed list (each feature an id, a visual and the indexes of its Pro bullets) rendered from the copy of the five locale files; the ready-made repertoires section lists the published opening pages by side, then links the hub. App screens come from the app repo's raw store screens through the screen import script, under the site's own names, per app language (fr, en, es, pt-br), German falling back to English. The comparison is a typed list of rows whose cells are "included", "excluded" or a text from the copy. The content check fails the build when a key is missing in one locale.

## Goals / Non-Goals

**Goals:**
- One endgames feature, built like the others (phone screenshot, four bullets, Pro tag on the one bullet that is Pro).
- The two trap repertoires inside the existing ready-made section, so the section stays the single place of the app's ready-made content.
- Every claim matching the app's specs: 61 shipped motifs in nine themes, 3 free (Basic endgames), tablebase judging, endgame reviews by FSRS (`openspec/specs/endgame-training`, `pro-subscription` in the app repo).

**Non-Goals:**
- New components or layouts; changes to the hero, trust strip, header or FAQ.

## Decisions

- **Endgames placed right after the ready-made repertoires.** The features read as a session's path: train, learn, build, start from a ready-made repertoire, then the endings, then the tools (explorer, games, stats). Rejected: at the end before the themes (a 1.1.0 headline buried under the analysis tools), or second, right after training (it would split the openings story in two).
- **Screenshot: the Lucena lesson, the same capture as the Play listing's 7th.** It shows a lesson with its arrows and text, which no other screen on the page shows. Rejected: the endgames list (a list of names, weaker without chess on it) and a board mid-play (no text: the lesson is the point). The import maps the app's `endgame` screen to the site's `endgame`, a phone-size screen like the others.
- **Pro tag on one bullet, not on all of them.** The section is partly free; tagging every bullet would say endgames are Pro. The kicker shows the tag too, as it does for every section holding a Pro bullet. This follows how the explorer, games and stats sections already tag their Pro bullets. Rejected: a "Free" tag (none exists on the page, it would be a new pattern).
- **Trap repertoires as one more line in the ready-made list**, after the White and Black lines, with their app names and a short clause (free, traps to set and to avoid, the most played on lichess). Its title keeps "Twelve ready-made repertoires" (the openings, as the trust strip says), and its text says that two trap repertoires come with them. Rejected: a feature section of their own (two repertoires do not carry a section with a screenshot, and they would sit apart from the other ready-made ones), and changing the count to 14 (the hub, the trust strip and the blog speak of the 12 openings).
- **Names without links**: the traps have no page on the site. Rejected: linking the Play Store (the download button is already one tap away everywhere).
- **Comparison line as text in both columns** ("3 basic endgames" / "All 61"), placed after the boards and themes lines, before the Pro-only lines. Rejected: "excluded" in Free, which is false.
- **German keeps English trap names**, as the app does not speak German and shows them in English there.

## Risks / Trade-offs

- [The app adds endings later and 61 gets stale] → the count is in the copy of each locale and in this spec; the app's ROADMAP recipe for a batch of endings lists the site among the places to update (a line to add when applying).
- [Page weight] → one lazy-loaded image of about 200 KB below the fold, as the other feature screens; no effect on first paint.
