---
title: "FSRS ou SM-2 : répétition espacée et ouvertures"
description: "SM-2 date de 1987, FSRS apprend de vos révisions. Ce que dit le benchmark public sur 10 000 utilisateurs d'Anki, et ce que ça change pour vos ouvertures."
date: "2026-12-03"
takeaways:
  - "SM-2 espace les révisions selon une règle fixe, la même pour tous, inchangée depuis 1987."
  - "FSRS modélise votre mémoire : pour chaque coup, il estime la probabilité que vous vous en souveniez et s'ajuste à vos réponses."
  - "Sur le benchmark public des révisions Anki, FSRS prédit mieux que SM-2 pour la quasi-totalité des utilisateurs."
  - "Ces données viennent de cartes Anki, pas de coups d'échecs : Caïssio teste donc aussi FSRS-6 sur des répertoires simulés."
  - "Pour un répertoire de plusieurs centaines de coups, FSRS fait réviser ce que vous allez oublier, pas ce que dit le calendrier."
translationKey: "fsrs-vs-sm-2"
---

Retenir un répertoire d'ouvertures, c'est retenir des centaines de coups dont la plupart ne servent qu'une fois tous les trois mois. La répétition espacée règle ce problème : on revoit un coup juste avant de l'oublier, ni trop tôt (temps perdu), ni trop tard (coup perdu). Toute la question est de savoir *quand* tombe ce « juste avant ». Deux algorithmes y répondent très différemment : SM-2, le classique, et FSRS, le plus récent.

## SM-2 : une règle fixe depuis 1987

SM-2 a été conçu par Piotr Woźniak pour SuperMemo en 1987 ([description originale](https://super-memory.com/english/ol/sm2.htm)). Sa logique tient en quelques lignes :

- la première révision a lieu après 1 jour, la deuxième après 6 jours ;
- ensuite, chaque intervalle est le précédent multiplié par un « facteur de facilité », qui part de 2,5 ;
- ce facteur baisse quand vous peinez (sans descendre sous 1,3) et l'intervalle repart de zéro quand vous échouez.

C'est simple et robuste, ce qui explique sa longévité : Anki l'a utilisé par défaut pendant des années. Mais la règle est la même pour tout le monde. SM-2 ne sait pas si *vous* oubliez vite ou lentement, et il ne dit jamais quelle chance vous avez de retrouver un coup aujourd'hui : il fixe une date, sans probabilité.

## FSRS : un modèle de votre mémoire

FSRS (*Free Spaced Repetition Scheduler*) part d'un modèle de la mémoire à trois variables, définies ainsi par ses auteurs ([ABC of FSRS](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS)) :

- **la récupérabilité** : la probabilité de retrouver l'information à un instant donné ;
- **la stabilité** : le temps, en jours, pour que cette probabilité passe de 100 % à 90 % ;
- **la difficulté** : à quel point il est dur d'augmenter la stabilité à chaque révision.

Vous choisissez une **rétention visée**, par exemple 90 %, et FSRS planifie chaque révision au moment où la probabilité de vous souvenir tombe à ce niveau. Ses 21 paramètres (version FSRS-6) peuvent ensuite être ajustés à votre propre historique : l'algorithme apprend votre façon d'oublier.

## Ce que mesure le benchmark public

L'équipe Open Spaced Repetition publie un [benchmark ouvert](https://github.com/open-spaced-repetition/srs-benchmark) : chaque algorithme doit prédire, révision par révision, si l'utilisateur va se souvenir, sur les historiques réels de 9 999 utilisateurs d'Anki (près de 350 millions de révisions évaluées). Trois mesures :

- **log loss** : l'écart entre la probabilité prédite et le résultat réel (plus bas = mieux) ;
- **RMSE (bins)** : l'erreur de calibration, c'est-à-dire si « 90 % prédits » correspond bien à 90 % de réussite (plus bas = mieux) ;
- **AUC** : la capacité à distinguer les coups qu'on retrouvera de ceux qu'on oubliera (plus haut = mieux, 0,5 = hasard).

| Algorithme | Log loss | RMSE (bins) | AUC |
|---|---|---|---|
| FSRS-6, paramètres ajustés à chaque utilisateur | 0,346 | 0,065 | 0,703 |
| FSRS-6, paramètres par défaut | 0,366 | 0,092 | 0,694 |
| SM-2 | 0,653 | 0,170 | 0,590 |

<p class="caption">Moyennes sur les 9 999 utilisateurs, calculées par nos soins à partir des fichiers de résultats publiés par le benchmark (<code>FSRS-6-short</code>, <code>FSRS-6-default-short</code>, <code>SM2-short</code>), consultés le 3 décembre 2026. La ligne FSRS-6 ajusté reproduit exactement celle du README du benchmark.</p>

Dans le même jeu de données, FSRS-6 ajusté prédit mieux que SM-2 (log loss plus faible) pour **99,6 %** des utilisateurs. Même avec ses paramètres par défaut, sans rien apprendre de vous, FSRS-6 fait mieux pour **95,7 %** d'entre eux. Ces 99,6 % recoupent le chiffre publié par [Expertium](https://expertium.github.io/Benchmark.html), contributeur du projet.

### Les limites de la comparaison

SM-2 n'a pas été conçu pour prédire une probabilité. Le benchmark lui ajoute un convertisseur intervalle → probabilité, et ses auteurs reconnaissent qu'aucune comparaison entre FSRS et SM-2 n'est parfaitement équitable. Ce que le benchmark mesure, c'est la qualité de la prédiction ; le gain en temps de révision est une autre question. Le wiki de FSRS avance « 20 à 30 % de révisions en moins pour la même rétention », mais précise lui-même que ce chiffre vient de simulations anciennes, à prendre avec des pincettes.

## Et pour les ouvertures d'échecs ?

Ces données viennent de cartes Anki (vocabulaire, médecine, langues), pas de coups d'échecs. Un répertoire a ses particularités : les coups s'enchaînent en variantes, certaines lignes reviennent dans vos parties, d'autres jamais. C'est pourquoi Caïssio utilise FSRS-6 en le testant sur des répertoires simulés : 60 lignes, environ 300 positions, 20 apprenants virtuels sur un an.

Ces simulations montrent le prix de chaque point de rétention. Quand on rejoue des variantes entières :

| Rétention visée | Coups de révision par jour | Connaissance moyenne du répertoire |
|---|---|---|
| 85 % | 10,6 | 94,1 % |
| 90 % | 13,4 | 95,4 % |
| 95 % | 20,5 | 96,7 % |

<p class="caption">Source : simulation du moteur de Caïssio, 20 graines × 365 jours, 10 % de jours sans entraînement (documentation du projet, octobre 2026).</p>

Passer de 90 % à 95 % coûte plus de 50 % de révisions en plus pour 1,3 point de connaissance. D'où le réglage par défaut de Caïssio : **90 %**, modifiable entre 80 et 99 % dans les réglages.

Concrètement, dans Caïssio :

- chaque coup de votre répertoire a sa propre mémoire FSRS ;
- la séance du jour regroupe les coups dus en un minimum de variantes, que vous rejouez entières comme en partie ;
- après 640 révisions, Caïssio propose d'ajuster les paramètres à votre historique, et ne les adopte que s'ils prédisent mieux vos révisions les plus récentes que les paramètres en place ;
- l'écran Statistiques compare votre rétention réelle sur 30 jours à la rétention visée.

## En résumé

SM-2 reste une bonne règle simple. FSRS est un modèle : il estime à chaque instant la probabilité que vous retrouviez un coup, et il s'ajuste à votre mémoire. Sur les données publiques, il prédit mieux que SM-2 pour la quasi-totalité des utilisateurs. Pour un répertoire de plusieurs centaines de coups, c'est la différence entre réviser au hasard du calendrier et réviser ce que vous êtes vraiment sur le point d'oublier.

Ces deux approches se retrouvent dans les applis d'ouvertures : notre comparatif [Meilleures applis pour apprendre ses ouvertures](/blog/applis-pour-apprendre-ses-ouvertures/) indique, pour cinq d'entre elles, comment chacune planifie les révisions.
