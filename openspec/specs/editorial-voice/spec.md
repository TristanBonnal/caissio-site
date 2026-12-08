# editorial-voice Specification

## Purpose

Make the site sound like a chess player talking to another, natively in each language, and keep it that way.

## Requirements

### Requirement: Voice guide
The repository SHALL hold a voice guide that, for each of the five languages, states the form of address (French "vous", English "you", Spanish "tú", Portuguese "você", German "du"), a glossary of at least 20 terms chess players use (for example prépa, théorie, ligne, transposition, gaffe), a list of phrases to avoid, and before/after examples taken from the site.

#### Scenario: Writing a new text
- **WHEN** someone writes a new page or article in Spanish
- **THEN** the guide tells them the address form, the chess terms to use and the phrases to avoid in Spanish

#### Scenario: Writing in German
- **WHEN** someone writes a new page in German
- **THEN** the guide tells them to address the reader as "du", gives at least 20 German chess terms (for example Theorie, Abspiel, Vorbereitung, Zugumstellung, Patzer) and the German phrases to avoid

### Requirement: Chess player's voice
The home page, blog listing, FAQ, calls to action, banners, 404 page and meta titles and descriptions SHALL, in each language, use the guide's address form, short sentences, and the vocabulary and concrete game situations of chess players: each feature section SHALL describe at least one situation from a real game (a move, a moment of the game or a familiar mistake), and no text SHALL be a literal translation of another language's.

#### Scenario: Feature section
- **WHEN** a feature section renders in any language
- **THEN** its text describes a game situation a player recognises, with at least one term from that language's glossary

#### Scenario: French address
- **WHEN** any French page renders
- **THEN** it addresses the reader as "vous" and never as "tu"

### Requirement: Phrases avoided
The content check SHALL fail when a site text in any language contains a phrase from that language's avoid list (marketing clichés such as "révolutionnaire", "ultime", "boostez", "game changer"); privacy policy and legal notice are exempt.

#### Scenario: Cliché added
- **GIVEN** a commit that adds "révolutionnaire" to a French home page string
- **WHEN** the content check runs
- **THEN** it fails and names the key and the phrase

### Requirement: Facts unchanged
Rewritten copy SHALL keep every fact checked against the app repo (features, numbers, Free and Pro rules) and the keywords required per language, and SHALL add no claim that the app repo does not support.

#### Scenario: Numbers kept
- **WHEN** the rewritten home page renders
- **THEN** it states the same numbers as before (12 repertoires, 4 languages, FSRS-6) and still contains the language's required keywords
