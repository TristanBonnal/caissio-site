---
title: "Wann verlässt man die Eröffnungstheorie?"
description: "5,2 Millionen lichess-Partien vom November 2026: der Zug, in dem Partien je nach Wertung die Theorie verlassen, und die Punkte dessen, der zuerst abweicht."
date: "2026-12-08"
takeaways:
  - "Die Hälfte der Partien verlässt die Theorie starker Spieler bis Zug 3 unter 1000, bis Zug 4 von 1000 bis 1999 und bis Zug 6 ab 2200."
  - "Zwischen Spielern gleicher Stärke holt, wer zuerst abweicht, in jeder Gruppe unter 50 %: von 47,4 % unter 1000 bis 48,9 % ab 2200."
  - "Der Abstand ist klein und sagt nichts über Ursachen: Frühes Abweichen geht mit etwas weniger Punkten einher, ohne zu zeigen, dass es sie verursacht."
  - "Sizilianisch wächst von 5 % der Partien bei 1000–1199 auf 17,6 % ab 2200; unter 1600 führt das Damenbauernspiel."
translationKey: "study-opening-depth"
study: "opening-depth-2026-11"
---

Gestern Abend im Blitz: Im vierten Zug spielt dein Gegner etwas, das du noch nie gesehen hast. Du bist aus deiner Vorbereitung raus, und die Uhr läuft. Ist es normal, die Theorie so früh zu verlassen? Und zahlt der Spieler, der zuerst abweicht, dafür?

Statt zu raten, haben wir gezählt. Wir haben alle gewerteten lichess-Partien vom November 2026 genommen, :study-value{of="counts.kept.total"} Blitz-, Schnellschach- und klassische Partien behalten und eine Stichprobe von :study-value{of="counts.sampled.total"} davon Zug für Zug verfolgt. Drei Fragen:

- In welchem Zug verlassen Partien die Theorie, nach Wertung und Bedenkzeit?
- Holt der Spieler, der zuerst abweicht, gegen einen gleich starken Gegner weniger Punkte?
- Welche Eröffnungen werden auf jeder Stufe gespielt, und wie schneiden sie ab?

„Theorie“ hat hier eine genaue Bedeutung: die Stellungen, die starke lichess-Spieler (ab 2200) in diesem Monat in mindestens :study-value{of="definitions.book.threshold"} Partien erreichen. Wir nennen das „das Buch“. Eine Partie verlässt es mit dem ersten Zug, der zu einer Stellung außerhalb des Buchs führt. Die Details stehen in der [Methode](#methode).

## Die Theorie endet früh, auch bei starken Spielern

Unter 1000 ist die Hälfte der Partien bis Zug :study-value{of="leaving.all.0.median"} aus dem Buch. Von 1000 bis 1999 ist es Zug :study-value{of="leaving.all.4.median"}. Der Median steigt erst bei 2000 auf Zug :study-value{of="leaving.all.6.median"} und erreicht ab 2200 Zug :study-value{of="leaving.all.7.median"}.

::study-chart{chart="leaving" title="Zug, in dem Partien das Buch verlassen, nach Wertung" alt="Der Median-Zug, in dem Partien das Buch verlassen, steigt mit der Wertung, von Zug 3 unter 1000 auf Zug 6 ab 2200, im Blitz wie im Schnellschach."}
::

Blitz und Schnellschach folgen fast derselben Kurve. Klassische Partien sind auf lichess zu selten, um sie überall auszuwerten: Unter 1000 und ab 2200 enthält die Stichprobe zu wenige davon. Nach Zug 20 ist kaum noch jemand im Buch: ab 2200 nur :study-value{of="leaving.all.7.stillInBook" format="percent"} der Partien.

Die Partie, die „im vierten Zug die Theorie verlässt“, ist also nichts Ungewöhnliches. Auf den meisten Stufen ist sie die typische Partie. Was sich beim Aufstieg ändert, ist, zwei oder drei Züge länger in den Abspielen zu bleiben, die starke Spieler wählen.

## Wer zuerst abweicht, holt etwas weniger

Hier behalten wir nur Partien zwischen Spielern gleicher Stärke, höchstens 100 Punkte auseinander. Der Spieler, der den ersten Zug außerhalb des Buchs macht, holt im Schnitt :study-value{of="leaverScore.all.0.score" format="percent"} unter 1000 und :study-value{of="leaverScore.all.7.score" format="percent"} ab 2200. Ein Sieg zählt einen Punkt, ein Remis einen halben.

::study-chart{chart="leaverScore" title="Punkte des Spielers, der zuerst abweicht, gleiche Stärke" alt="In jeder Gruppe holt der Spieler, der zuerst das Buch verlässt, etwas unter 50 %, von 47,4 % unter 1000 bis 48,9 % ab 2200."}
::

Die Intervalle sind schmal, weil es um Hunderttausende Partien geht. Der Abstand ist also echt, aber klein: ein bis drei Punkte von hundert. Im Schnellschach ist er auf den unteren Stufen etwas größer, mit :study-value{of="leaverScore.rapid.1.score" format="percent"} bei 1000–1199.

Lies diese Grafik nicht verkehrt herum. Sie sagt nicht, dass das Verlassen der Theorie Partien kostet. Ein Zug außerhalb des Buchs ist oft ein schwächerer Zug, und dieser Zug, nicht die Abweichung selbst, kostet vielleicht die Punkte. Auch eine vorbereitete Überraschung verlässt das Buch. Die Uhr, die Müdigkeit und die Vorbereitung des Gegners spielen mit. Diese Zahlen zeigen einen Zusammenhang, keine Ursache.

## Die Eröffnungen jeder Stufe

Unter 1600 ist die meistgespielte Familie das Damenbauernspiel, also die 1.d4-Eröffnungen, die keinen genaueren Namen tragen. Es deckt unter 1000 :study-value{of="openings.0.top.0.share" format="percent"} der Partien ab. Dann übernimmt Sizilianisch und gibt die Spitze nicht mehr ab: :study-value{of="openings.1.top.5.share" format="percent"} der Partien bei 1000–1199, :study-value{of="openings.7.top.0.share" format="percent"} ab 2200.

::study-chart{chart="openings" title="Meistgespielte Eröffnungen, unterste und oberste Stufe" alt="Unter 1000 ist das Damenbauernspiel die meistgespielte Familie; ab 2200 macht Sizilianisch 17,6 % der Partien aus, weit vor dem Rest."}
::

Die unscharf benannten Anfänge (Königsbauernspiel, Damenbauernspiel) verschwinden mit steigender Wertung, und die klassischen Verteidigungen nehmen ihren Platz ein: Sizilianisch, Französisch, Caro-Kann. Die Englische Eröffnung kommt ab 1800 an die Spitze der Tabelle, und Weiß holt mit ihr ab 2200 :study-value{of="openings.7.top.3.whiteScore" format="percent"}.

## Was das für deine Vorbereitung heißt

Wenn die meisten Partien die Theorie vor Zug 5 verlassen, lohnen sich fünfzehn Züge Vorbereitung in einem einzigen Abspiel selten. Besser kennst du die ersten fünf oder sechs Züge deiner Eröffnungen gegen die Antworten, die dir wirklich begegnen, und verstehst den Plan, der folgt. Das ist die Methode unseres Leitfadens, wie du [eine Schacheröffnung lernst](/de/blog/schacheroeffnung-lernen/), und jede [Eröffnungsseite](/de/eroeffnungen/) beginnt bei den ersten Zügen.

Der Zug, in dem du deine Vorbereitung verlassen hast, ist nach einer Partie trotzdem das Nützlichste, was du notieren kannst. Der Leitfaden, wie du [deine Partien analysierst](/de/blog/schachpartien-analysieren/), zeigt, wie daraus das nächste Abspiel zum Lernen wird.

## Methode

**Daten.** Die [offene Datenbank von lichess](https://database.lichess.org/) (Lizenz CC0), Datei der gewerteten Partien vom November 2026: :study-value{of="counts.gamesRead"} Partien, in einem einzigen Durchgang gelesen, ohne sie zu speichern.

**Behaltene Partien.** Gewertete Blitz-, Schnellschach- und klassische Partien, nach der Bedenkzeit, die lichess in den Header `Event` schreibt, mit beiden bekannten Wertungen, einem normalen Ergebnis (Sieg, Niederlage oder Remis, abgebrochene Partien ausgeschlossen) und mindestens 10 Zügen. Es bleiben :study-value{of="counts.kept.total"}.

**Stichprobe.** Eine Partie von :study-value{of="definitions.sampleEvery"}, ausgewählt über einen Hash ihrer lichess-ID, also bei jedem Durchlauf dieselben Partien: :study-value{of="counts.sampled.total"} Partien.

**Das Buch.** Die Stellungen, die in diesem Monat in mindestens :study-value{of="definitions.book.threshold"} Partien zwischen zwei Spielern ab 2200 erreicht wurden, alle Bedenkzeiten zusammen, innerhalb ihrer ersten 40 Halbzüge. Es wird aus dem ganzen Monat gebaut, :study-value{of="counts.bookGames"} Partien, und enthält :study-value{of="counts.bookPositions"} Stellungen. Eine Stellung ignoriert die Zugzähler, eine Zugumstellung landet also wieder im Buch.

**Das Buch verlassen.** Der erste Zug, der zu einer Stellung außerhalb des Buchs führt. Der Spieler, der diesen Zug macht, „weicht zuerst ab“. Eine Partie, die später per Zugumstellung ins Buch zurückkehrt, hat es mit diesem Zug trotzdem verlassen.

**Stufe.** Die Gruppe ist die des Durchschnitts beider lichess-Wertungen, in Gruppen von 200 Punkten, von „unter 1000“ bis „ab 2200“. „Gleiche Stärke“ heißt höchstens 100 Punkte auseinander. lichess-Wertungen sind keine Elo-Zahlen der FIDE.

**Eröffnungen.** Jede Partie trägt den Familiennamen (den Teil vor dem Doppelpunkt) der letzten benannten Stellung, die sie in ihren ersten 20 Zügen erreicht, aus der Eröffnungsliste von lichess (CC0).

**Statistik.** Für den Zug des Abweichens Median und Quartile. Für die Punkte der Mittelwert mit einem 95-%-Konfidenzintervall (Wilson-Methode). Eine Zelle mit weniger als 2.000 Partien wird nicht veröffentlicht und zeigt „zu wenige Partien“.

**Empfindlichkeit.** Mit einem Buch ab 25 statt 50 Partien bleibt der Median ab 2200 bei Zug :study-value{of="sensitivity.25.leavingMedian.7.median"}. Mit einem Buch ab 100 Partien geht er auf Zug :study-value{of="sensitivity.100.leavingMedian.7.median"}, und die Punkte des Spielers, der zuerst abweicht, auf :study-value{of="sensitivity.100.leaverScore.7.score" format="percent"}. Die Schlüsse halten: Die Mediane verschieben sich um höchstens einen Zug, die Punkte um wenige Zehntel.

**Grenzen.** Ein Monat, auf einer Seite, auf der Blitz dominiert. Das Buch ist das, was starke lichess-Spieler spielen, keine Buchtheorie und keine Engine-Theorie. Die Punkte des Spielers, der zuerst abweicht, mischen schwache Züge mit gewollten Überraschungen. Und diese Zahlen beschreiben Zusammenhänge, keine Ursachen.

**Nachrechnen.** Das Skript liegt im [Repository der Website](https://github.com/TristanBonnal/caissio-site): `npm run study:opening-depth -- 2026-11` baut die Datei mit den Aggregaten neu, aus der jede Zahl dieser Seite stammt. Die Tabellen kannst du unten herunterladen, unter der Lizenz CC BY 4.0. Die Studie wird jedes Jahr mit einem neueren Monat unter derselben Adresse wiederholt.
