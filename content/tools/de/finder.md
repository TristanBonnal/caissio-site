---
title: "Eröffnung finden: Name jeder Schacheröffnung"
description: "Füge Züge, eine PGN oder eine FEN ein: Name und ECO-Code aus der Eröffnungsliste von lichess, die Stellung und die passende Eröffnungsseite."
name: "Eröffnung finden"
summary: "Füge Züge, eine PGN oder eine FEN ein, um den Namen der Eröffnung, ihren ECO-Code und die erreichte Stellung zu bekommen."
date: "2026-12-08"
faq:
  - q: "Was ist ein ECO-Code?"
    a: "Ein Buchstabe und zwei Ziffern, von A00 bis E99, die die Encyclopaedia of Chess Openings jeder Eröffnungsfamilie gibt. B12 ist die Vorstoßvariante im Caro-Kann, C60 die Spanische Partie. Datenbanken und Schachseiten ordnen Partien danach, also hilft dir der Code, weitere Partien im selben Abspiel zu finden."
  - q: "Warum bekommt meine Partie einen kürzeren Namen als erwartet?"
    a: "Das Tool benennt die letzte Stellung deines Abspiels, die in der Liste einen Namen hat. Sobald deine Partie die bekannte Theorie verlässt, bleibt der Name der letzten benannten Stellung. Hat dein Gegner im 5. Zug das Buch verlassen, endet der Name dort."
  - q: "Erkennt es eine Zugumstellung?"
    a: "Ja. Namen gehören zu Stellungen, nicht zu Zugfolgen, also bekommt ein Abspiel, das über 1.Sf3 d5 2.c4 e6 3.d4 ins Abgelehnte Damengambit führt, denselben Namen wie eines, das mit 1.d4 begann."
  - q: "Wird das, was ich einfüge, irgendwohin geschickt?"
    a: "Nein. Die Eröffnungsliste wird einmal heruntergeladen, dann werden deine Züge in deinem Browser gelesen und nachgeschlagen. Nichts, was du eingibst, verlässt dein Gerät."
---

## Woher die Namen kommen

Namen und Codes stammen aus der Eröffnungsliste, die lichess unter einer freien Lizenz (CC0) veröffentlicht, derselben Liste, die die App Caïssio nutzt. Sie enthält rund 3.900 benannte Stellungen, jede mit ihrem ECO-Code und ihrem üblichen englischen Namen. Diese Namen zeigt das Tool so, wie die Liste sie führt, auf Englisch: Die App gibt es nicht auf Deutsch, also gibt es auch keine deutschen Namen aus ihr.

Ein Name gehört zu einer Stellung, nicht zu einer Zugfolge. Das Tool spielt dein Abspiel Zug für Zug nach und behält die letzte Stellung mit Namen. Deshalb bekommt eine Zugumstellung den richtigen Namen, und eine lange Partie den Namen der Stelle, an der sie die Liste verlassen hat.

## Was du einfügen kannst

- **Züge**: „1.e4 c6 2.d4 d5 3.e5“, mit oder ohne Zugnummern. Auf dieser Seite liest das Tool zuerst die deutschen Figurenbuchstaben (K, D, T, L, S), also „3.Sc3“ oder „Lb5“, und versteht auch die englischen.
- **Eine PGN**: Kopiere sie von lichess, chess.com oder aus deiner Datenbank. Tags, Kommentare, Varianten und Symbole wie „!?“ werden übersprungen, gelesen wird nur das Hauptabspiel.
- **Eine FEN**: eine einzelne Stellung. Das Tool benennt sie, wenn sie in der Liste steht, ohne die Züge, die dorthin führten.

Lässt sich ein Zug nicht spielen, nennt das Tool ihn mit seiner Nummer und der Seite am Zug und lässt deinen Text so stehen, wie du ihn eingegeben hast, damit du ihn korrigieren kannst.

## Vom Namen zum Abspiel

Die Eröffnung zu benennen ist der erste Schritt der Partieanalyse: Weißt du, wo du deine Vorbereitung verlassen hast, weißt du, welches Abspiel du nachschlagen musst. Unser Ratgeber, [wie man seine Schachpartien analysiert](/de/blog/schachpartien-analysieren/), zeigt, wie es weitergeht.

Gehört dein Abspiel zu einem der zwölf fertigen Repertoires von Caïssio, verlinkt das Tool auf dessen Eröffnungsseite: die Pläne, die Schlüsselstellungen und den Fehler, der dort am häufigsten passiert. Das ist meist der schnellste Weg zu verstehen, warum das Abspiel im 12. Zug schiefging.
