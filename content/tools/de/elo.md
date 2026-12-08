---
title: "FIDE-Elo-Rechner: Elo-Änderung und Performance"
description: "Gib deine Elo, deinen K-Faktor und deine Partien ein: erwartete Punkte jeder Partie, deine Elo-Änderung und deine Performance, nach FIDE-Tabellen."
name: "Elo-Rechner"
summary: "Gib deine Elo, deinen K-Faktor und deine Ergebnisse ein, um deine Elo-Änderung und deine Performance nach den FIDE-Tabellen zu bekommen."
date: "2026-12-08"
faq:
  - q: "Warum weicht mein Ergebnis von einem anderen Elo-Rechner ab?"
    a: "Viele Rechner nutzen die logistische Formel, 1 / (1 + 10^(-D/400)). Die FIDE nutzt ihre eigene Tabelle der erwarteten Punkte, auf Hundertstel gerundet, und rundet die Änderung einmal pro Wertungszeitraum. Der Unterschied ist klein, aber dieser Rechner liefert die Zahlen der FIDE."
  - q: "Kann ich ihn für meine Wertung auf lichess oder chess.com nutzen?"
    a: "Nicht wirklich. lichess nutzt Glicko-2 und chess.com eine Glicko-Variante, bei der die Änderung auch davon abhängt, wie sicher sich das System deiner Wertung ist. Dieser Rechner folgt nur den Regeln der FIDE."
  - q: "Welchen K-Faktor soll ich wählen?"
    a: "K = 40, bis du 30 gewertete Partien abgeschlossen hast, und bis zum Ende des Jahres, in dem du 18 wirst, solange du unter 2300 liegst. K = 20 unter 2400. K = 10, sobald deine veröffentlichte Elo 2400 erreicht hat, für immer. Die Schaltfläche „Mein K finden“ wendet diese Regeln für dich an."
  - q: "Was sagt mir die Performance?"
    a: "Die Wertung, bei der dein Ergebnis genau dem erwarteten entspräche: der Schnitt der Gegner plus die Differenz, die zu deinem Prozentsatz passt. Über ein einzelnes Turnier schwankt sie stark; sie ist eine Momentaufnahme, keine Wertung."
---

## Die FIDE-Methode, Schritt für Schritt

Dieser Rechner folgt den FIDE Rating Regulations, gültig ab 1. März 2024, mit der Änderung, die ab 1. Oktober 2025 gilt. Er rechnet mit den Tabellen, die in diesen Regeln selbst stehen, nicht mit einer Näherungsformel.

1. **Erwartete Punkte.** Für jede Partie ergibt die Wertungsdifferenz zwischen dir und deinem Gegner deine erwarteten Punkte, abgelesen aus Tabelle 8.1.2: 0,50 zwischen Gleichstarken, 0,64 für einen Spieler 100 Punkte darüber, 0,76 bei 200 Punkten.
2. **Die 400-Punkte-Regel.** Für einen Spieler unter 2650 zählt eine Differenz von mehr als 400 Punkten als 400. Seit Oktober 2025 nutzen Spieler ab 2650 die tatsächliche Differenz.
3. **Änderung pro Partie.** Dein Ergebnis (1, ½ oder 0) minus deine erwarteten Punkte, also +0,36 für einen Sieg gegen einen Spieler 100 Punkte unter dir.
4. **K-Faktor.** Die Summe dieser Differenzen wird mit K multipliziert: 40, 20 oder 10, je nach deiner Lage. Würde K mal die Zahl der Partien 700 übersteigen, wird K zur größten ganzen Zahl, die darunter bleibt.
5. **Rundung.** Die Gesamtänderung wird einmal auf die nächste ganze Zahl gerundet, 0,5 von null weg.

Ein Beispiel: ein Sieg gegen einen gleich starken Gegner bei K = 20: 1 − 0,50 = 0,50, mal 20, also +10.

## Performance

Deine Performance ist die Durchschnittswertung deiner Gegner plus die Differenz, die Tabelle 8.1.1 für deinen Prozentsatz angibt. Drei Partien gegen Spieler mit 1800 und 1½ Punkte: 50 %, eine Differenz von 0, eine Performance von 1800. 75 % bringen 193 Punkte mehr.

## Was der Rechner nicht macht

Er berechnet keine Schnellschach- oder Blitzwertung, für die eigene Regeln gelten, und keine Erstwertung, die anderen Regeln folgt. Die Gegner müssen eine Wertung haben, von 1400, der niedrigsten FIDE-Wertung, bis 3000.

Die FIDE-Regeln ändern sich ab und zu. Diese Seite nennt die Ausgabe, der sie folgt, und wir prüfen jedes Jahr, ob es eine neue gibt.
