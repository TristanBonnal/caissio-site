# Spec Delta

## ADDED Requirements

### Requirement: German starter texts
On German opening pages and the German hub, the repertoires' names, one-line ideas, chapter names and move notes SHALL come from a German translation kept in the site, covering every key the app ships in its four languages; the import SHALL fail, naming the key, when the German translation lacks one, and SHALL report German keys the app no longer has.

#### Scenario: New note in the app
- **GIVEN** the app's Caro-Kann gains a move note in its four languages
- **WHEN** the import runs before the German translation has it
- **THEN** the import fails and names the note's key and `de`

#### Scenario: German note shown
- **WHEN** the German Caro-Kann page renders its advance variation
- **THEN** the main line uses German piece letters (K D T L S) and the note under it is the German translation of the app's note
