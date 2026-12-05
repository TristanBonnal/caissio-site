# Spec Delta

## MODIFIED Requirements

### Requirement: Voice guide
The repository SHALL hold a voice guide that, for each of the five languages, states the form of address (French "vous", English "you", Spanish "tú", Portuguese "você", German "du"), a glossary of at least 20 terms chess players use (for example prépa, théorie, ligne, transposition, gaffe), a list of phrases to avoid, and before/after examples taken from the site.

#### Scenario: Writing a new text
- **WHEN** someone writes a new page or article in Spanish
- **THEN** the guide tells them the address form, the chess terms to use and the phrases to avoid in Spanish

#### Scenario: Writing in German
- **WHEN** someone writes a new page in German
- **THEN** the guide tells them to address the reader as "du", gives at least 20 German chess terms (for example Theorie, Abspiel, Vorbereitung, Zugumstellung, Patzer) and the German phrases to avoid
