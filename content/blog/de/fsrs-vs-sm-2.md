---
title: "FSRS oder SM-2: Spaced Repetition im Schach"
description: "SM-2 stammt von 1987, FSRS lernt aus deinen Wiederholungen. Was der offene Benchmark mit 10.000 Anki-Nutzern zeigt und was das für deine Eröffnungen heißt."
date: "2026-12-08"
takeaways:
  - "SM-2 verteilt die Wiederholungen nach einer festen Regel, für alle gleich und seit 1987 unverändert."
  - "FSRS modelliert dein Gedächtnis: Für jeden Zug schätzt es die Wahrscheinlichkeit, dass du ihn noch weißt, und passt sich deinen Antworten an."
  - "Im öffentlichen Benchmark mit Anki-Wiederholungen sagt FSRS das Erinnern für fast jeden Nutzer besser voraus als SM-2."
  - "Diese Daten stammen von Anki-Karten, nicht von Schachzügen, deshalb testet Caïssio FSRS-6 zusätzlich an simulierten Repertoires."
  - "Bei einem Repertoire mit Hunderten Zügen wiederholst du mit FSRS, was du gleich vergessen würdest, nicht, was der Kalender sagt."
translationKey: "fsrs-vs-sm-2"
---

Ein Eröffnungsrepertoire zu behalten heißt, Hunderte Züge zu behalten, von denen du die meisten nur alle drei Monate brauchst. Spaced Repetition löst das: Du wiederholst einen Zug, kurz bevor du ihn vergessen würdest, nicht zu früh (verschwendete Zeit) und nicht zu spät (verlorener Zug). Die ganze Frage ist, *wann* dieses „kurz bevor“ kommt. Zwei Algorithmen beantworten sie sehr unterschiedlich: SM-2, der Klassiker, und FSRS, der Neuling.

## SM-2: eine feste Regel seit 1987

SM-2 wurde 1987 von Piotr Woźniak für SuperMemo entworfen ([Originalbeschreibung](https://super-memory.com/english/ol/sm2.htm)). Seine Logik passt in ein paar Zeilen:

- die erste Wiederholung kommt nach 1 Tag, die zweite nach 6 Tagen;
- danach ist jedes Intervall das vorige mal einem „Leichtigkeitsfaktor“, der bei 2,5 beginnt;
- der Faktor sinkt, wenn du dich schwertust (nie unter 1,3), und das Intervall beginnt von vorn, wenn du scheiterst.

Das ist einfach und robust, was sein langes Leben erklärt: Anki nutzte es jahrelang als Standard. Aber die Regel ist für alle gleich. SM-2 weiß nicht, ob *du* schnell oder langsam vergisst, und es sagt nie, wie wahrscheinlich du dich heute an einen Zug erinnerst: Es legt ein Datum fest, keine Wahrscheinlichkeit.

## FSRS: ein Modell deines Gedächtnisses

FSRS (*Free Spaced Repetition Scheduler*) geht von einem Gedächtnismodell mit drei Größen aus, die seine Autoren so definieren ([ABC of FSRS](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS)):

- **Abrufbarkeit**: die Wahrscheinlichkeit, sich zu einem bestimmten Zeitpunkt an die Information zu erinnern;
- **Stabilität**: die Zeit in Tagen, in der diese Wahrscheinlichkeit von 100 % auf 90 % fällt;
- **Schwierigkeit**: wie schwer es ist, die Stabilität mit jeder Wiederholung zu erhöhen.

Du wählst eine **gewünschte Behaltensquote**, zum Beispiel 90 %, und FSRS plant jede Wiederholung für den Moment, in dem deine Erinnerungswahrscheinlichkeit auf diesen Wert fällt. Seine 21 Parameter (in FSRS-6) lassen sich dann an deinen eigenen Verlauf anpassen: Der Algorithmus lernt, wie du vergisst.

## Was der öffentliche Benchmark misst

Das Team von Open Spaced Repetition veröffentlicht einen [offenen Benchmark](https://github.com/open-spaced-repetition/srs-benchmark): Jeder Algorithmus muss Wiederholung für Wiederholung vorhersagen, ob sich der Nutzer erinnert, auf den echten Verläufen von 9.999 Anki-Nutzern (fast 350 Millionen ausgewertete Wiederholungen). Drei Maße:

- **Log Loss**: der Abstand zwischen vorhergesagter Wahrscheinlichkeit und tatsächlichem Ergebnis (niedriger ist besser);
- **RMSE (bins)**: der Kalibrierungsfehler, also ob „90 % vorhergesagt“ wirklich 90 % erinnert heißt (niedriger ist besser);
- **AUC**: wie gut er die Züge, die du weißt, von denen trennt, die du vergisst (höher ist besser, 0,5 ist Zufall).

| Algorithmus | Log Loss | RMSE (bins) | AUC |
|---|---|---|---|
| FSRS-6, Parameter an jeden Nutzer angepasst | 0,346 | 0,065 | 0,703 |
| FSRS-6, Standardparameter | 0,366 | 0,092 | 0,694 |
| SM-2 | 0,653 | 0,170 | 0,590 |

<p class="caption">Mittelwerte über die 9.999 Nutzer, von uns berechnet aus den Ergebnisdateien des Benchmarks (<code>FSRS-6-short</code>, <code>FSRS-6-default-short</code>, <code>SM2-short</code>), abgerufen am 3. Dezember 2026. Die Zeile für angepasstes FSRS-6 stimmt genau mit dem README des Benchmarks überein.</p>

Auf denselben Daten sagt angepasstes FSRS-6 für **99,6 %** der Nutzer besser voraus als SM-2 (niedrigerer Log Loss). Selbst mit Standardparametern, ohne etwas über dich zu lernen, ist FSRS-6 bei **95,7 %** besser. Die 99,6 % stimmen mit der Zahl überein, die [Expertium](https://expertium.github.io/Benchmark.html), ein Mitwirkender des Projekts, veröffentlicht hat.

### Die Grenzen des Vergleichs

SM-2 wurde nicht dafür gebaut, eine Wahrscheinlichkeit vorherzusagen. Der Benchmark setzt einen Umrechner von Intervall zu Wahrscheinlichkeit darauf, und seine Autoren räumen ein, dass kein Vergleich zwischen FSRS und SM-2 ganz fair ist. Der Benchmark misst die Güte der Vorhersage; die bei den Wiederholungen gesparte Zeit ist eine andere Frage. Das FSRS-Wiki nennt „20–30 % weniger Wiederholungen bei gleicher Behaltensquote“, fügt aber hinzu, dass die Zahl aus sehr alten Simulationen stammt und mit Vorsicht zu genießen ist.

## Und für Schacheröffnungen?

Diese Daten stammen von Anki-Karten (Vokabeln, Medizin, Sprachen), nicht von Schachzügen. Ein Repertoire hat seine Eigenheiten: Züge verketten sich zu Varianten, manche Abspiele kommen in deinen Partien vor, andere nie. Deshalb nutzt Caïssio FSRS-6 und testet es an simulierten Repertoires: 60 Abspiele, rund 300 Stellungen, 20 virtuelle Lernende über ein Jahr.

Diese Simulationen zeigen den Preis jedes Prozentpunkts Behaltensquote. Wenn ganze Varianten nachgespielt werden:

| Gewünschte Behaltensquote | Wiederholte Züge pro Tag | Durchschnittliche Kenntnis des Repertoires |
|---|---|---|
| 85 % | 10,6 | 94,1 % |
| 90 % | 13,4 | 95,4 % |
| 95 % | 20,5 | 96,7 % |

<p class="caption">Quelle: Simulation des Planers von Caïssio, 20 Seeds × 365 Tage, 10 % der Tage ohne Training (Projektdokumentation, Oktober 2026).</p>

Von 90 % auf 95 % zu gehen kostet über 50 % mehr Wiederholungen für 1,3 Punkte mehr Kenntnis. Daher der Standard von Caïssio: **90 %**, in den Einstellungen von 80 bis 99 % einstellbar.

In der Praxis, in Caïssio:

- jeder Zug deines Repertoires hat sein eigenes FSRS-Gedächtnis;
- die tägliche Sitzung fasst die fälligen Züge in möglichst wenigen Varianten zusammen, die du ganz nachspielst, wie in einer Partie;
- nach 640 Wiederholungen bietet Caïssio an, die Parameter an deinen Verlauf anzupassen, und übernimmt sie nur, wenn sie deine letzten Wiederholungen besser vorhersagen als die bisherigen;
- der Statistikbildschirm vergleicht deine tatsächliche Behaltensquote über 30 Tage mit der gewünschten.

## Kurz gesagt

SM-2 ist immer noch eine gute, einfache Regel. FSRS ist ein Modell: Es schätzt jederzeit die Wahrscheinlichkeit, dass du dich an einen Zug erinnerst, und passt sich deinem Gedächtnis an. Auf öffentlichen Daten sagt es für fast jeden Nutzer besser voraus als SM-2. Bei einem Repertoire mit mehreren hundert Zügen ist das der Unterschied zwischen Wiederholen nach Kalender und Wiederholen dessen, was du gerade zu vergessen drohst.

Beide Ansätze findest du in Eröffnungs-Apps: Unser Vergleich [Die besten Apps, um Schacheröffnungen zu lernen](/de/blog/eroeffnungstrainer-apps/) zeigt, wie fünf davon die Wiederholungen planen.
