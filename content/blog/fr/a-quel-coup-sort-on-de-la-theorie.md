---
title: "À quel coup sort-on de la théorie aux échecs ?"
description: "5,2 millions de parties lichess de novembre 2026 : le coup où l'on quitte la théorie selon son niveau, et le score de celui qui en sort le premier."
date: "2026-12-06"
takeaways:
  - "En médiane, une partie quitte la théorie des forts joueurs au 3e coup sous 1000, au 4e de 1000 à 1999, au 6e à 2200 et plus."
  - "À niveau égal, celui qui sort le premier de la théorie marque moins de 50 % partout : de 47,4 % sous 1000 à 48,9 % à 2200 et plus."
  - "L'écart est faible et ne dit rien des causes : sortir tôt va avec un score un peu plus bas, sans prouver qu'il le provoque."
  - "La sicilienne passe de 5 % des parties entre 1000 et 1199 à 17,6 % à 2200 et plus ; la partie du pion dame domine sous 1600."
translationKey: "study-opening-depth"
study: "opening-depth-2026-11"
---

Hier soir, en blitz, l'adversaire joue un coup que vous n'avez jamais vu au 4e coup. Vous voilà hors de votre prépa, la pendule tourne. Est-ce normal de sortir si tôt de la théorie ? Et celui qui en sort le premier, est-ce qu'il le paie ?

Plutôt que de deviner, on a compté. Nous avons pris toutes les parties classées de lichess de novembre 2026, gardé :study-value{of="counts.kept.total"} parties de blitz, rapide et classique, et suivi en détail un échantillon de :study-value{of="counts.sampled.total"} d'entre elles. Trois questions :

- à quel coup les parties quittent-elles la théorie, selon le niveau et la cadence ?
- celui qui sort le premier de la théorie marque-t-il moins de points, face à un adversaire de même niveau ?
- quelles ouvertures joue-t-on à chaque niveau, et avec quel score ?

Ici, « la théorie » a un sens précis : les positions que les forts joueurs de lichess (2200 et plus) atteignent dans au moins :study-value{of="definitions.book.threshold"} parties du mois. On l'appelle « le livre ». Une partie en sort au premier coup qui mène à une position absente de ce livre. Le détail est dans la [méthode](#méthode).

## La théorie s'arrête tôt, même chez les forts joueurs

Sous 1000, la moitié des parties quittent le livre au coup :study-value{of="leaving.all.0.median"} ou avant. Entre 1000 et 1999, c'est au coup :study-value{of="leaving.all.4.median"}. Il faut monter à 2000 pour voir la médiane passer au coup :study-value{of="leaving.all.6.median"}, et à 2200 et plus pour atteindre le coup :study-value{of="leaving.all.7.median"}.

::study-chart{chart="leaving" title="Coup où les parties quittent le livre, par niveau" alt="La médiane du coup de sortie du livre monte avec le classement, du 3e coup sous 1000 au 6e à 2200 et plus, en blitz comme en rapide."}
::

Le blitz et le rapide suivent presque la même courbe. La partie longue est trop rare sur lichess pour être lue partout : sous 1000 et à 2200 et plus, elle compte trop peu de parties dans l'échantillon. Au-delà du 20e coup, presque plus personne n'est dans le livre : :study-value{of="leaving.all.7.stillInBook" format="percent"} des parties à 2200 et plus.

Autrement dit, la partie qui « sort de la théorie au 4e coup » n'a rien d'anormal. C'est la partie typique de la plupart des niveaux. Ce qui change avec le classement, c'est surtout de tenir deux ou trois coups de plus dans les lignes jouées par les forts joueurs.

## Celui qui sort le premier marque un peu moins

On ne garde ici que les parties entre joueurs de même niveau, à 100 points d'écart au plus. Le joueur qui joue le premier coup hors du livre marque, en moyenne, :study-value{of="leaverScore.all.0.score" format="percent"} sous 1000 et :study-value{of="leaverScore.all.7.score" format="percent"} à 2200 et plus. Le score compte une victoire pour un point et une nulle pour un demi.

::study-chart{chart="leaverScore" title="Score de celui qui sort le premier du livre, à niveau égal" alt="Dans toutes les tranches, celui qui sort le premier du livre marque un peu moins de 50 %, entre 47,4 % sous 1000 et 48,9 % à 2200 et plus."}
::

Les intervalles sont étroits, parce que les parties se comptent par centaines de milliers. L'écart est donc bien réel, mais il est petit : un à trois points de score sur cent. En rapide, il est un peu plus marqué aux niveaux modestes, avec :study-value{of="leaverScore.rapid.1.score" format="percent"} entre 1000 et 1199.

Attention à ne pas lire ce graphique à l'envers. Il ne dit pas que sortir de la théorie fait perdre. Un coup hors du livre est souvent un coup plus faible, et c'est peut-être ce coup, pas la sortie elle-même, qui coûte des points. À l'inverse, une surprise préparée sort aussi du livre. La pendule, la fatigue ou la prépa de l'adversaire jouent aussi. Ces chiffres montrent une corrélation, pas une cause.

## Les ouvertures de chaque niveau

Sous 1600, la famille la plus jouée est la partie du pion dame, c'est-à-dire les débuts en 1.d4 qui n'entrent dans aucune ouverture plus précise. Elle représente :study-value{of="openings.0.top.0.share" format="percent"} des parties sous 1000. Ensuite, la sicilienne prend la tête et ne la lâche plus : :study-value{of="openings.1.top.5.share" format="percent"} des parties entre 1000 et 1199, :study-value{of="openings.7.top.0.share" format="percent"} à 2200 et plus.

::study-chart{chart="openings" title="Ouvertures les plus jouées, du plus bas au plus haut niveau" alt="Sous 1000, la partie du pion dame est la famille la plus jouée ; à 2200 et plus, la sicilienne représente 17,6 % des parties, loin devant les autres."}
::

Les débuts sans nom précis (partie du pion roi, partie du pion dame) reculent quand le niveau monte, au profit des défenses classiques : sicilienne, française, Caro-Kann. La partie anglaise apparaît dans le haut du tableau à partir de 1800, et les Blancs y marquent :study-value{of="openings.7.top.3.whiteScore" format="percent"} à 2200 et plus.

## Ce que ça change pour votre prépa

Si la plupart des parties quittent la théorie avant le 5e coup, une prépa de quinze coups dans une seule ligne sert rarement. Mieux vaut savoir les cinq ou six premiers coups de vos ouvertures contre les réponses qu'on vous joue vraiment, et comprendre le plan qui suit. C'est la méthode de notre guide pour [apprendre une ouverture](/blog/apprendre-une-ouverture-aux-echecs/), et chaque [page d'ouverture](/ouvertures/) part des premiers coups.

Le coup où vous sortez de votre prépa reste le plus utile à noter après la partie. Le guide pour [analyser vos parties](/blog/analyser-ses-parties-d-echecs/) explique comment en faire la prochaine ligne à apprendre.

## Méthode

**Données.** La [base ouverte de lichess](https://database.lichess.org/) (licence CC0), fichier des parties classées de novembre 2026 : :study-value{of="counts.gamesRead"} parties, lues en un seul passage sans les stocker.

**Parties retenues.** Parties classées en blitz, rapide et classique, selon la cadence que lichess inscrit dans l'en-tête `Event`, avec les deux classements connus, un résultat normal (victoire, défaite ou nulle, hors parties abandonnées) et au moins 10 coups. Il en reste :study-value{of="counts.kept.total"}.

**Échantillon.** Une partie sur :study-value{of="definitions.sampleEvery"}, choisie par une empreinte de son identifiant lichess, donc la même à chaque calcul : :study-value{of="counts.sampled.total"} parties.

**Le livre.** Les positions atteintes dans au moins :study-value{of="definitions.book.threshold"} parties du mois entre deux joueurs classés 2200 ou plus, toutes cadences confondues, sur leurs 40 premiers demi-coups. Il est construit sur le mois entier, soit :study-value{of="counts.bookGames"} parties, et compte :study-value{of="counts.bookPositions"} positions. Une position ne tient pas compte des compteurs de coups : une transposition retombe donc dans le livre.

**Sortie du livre.** Le premier coup qui mène à une position absente du livre. Le joueur qui joue ce coup « sort le premier ». Une partie qui revient plus tard dans le livre par transposition en est quand même sortie à ce coup-là.

**Niveau.** La tranche est celle de la moyenne des deux classements lichess, par tranches de 200 points, de « moins de 1000 » à « 2200 et plus ». « Même niveau » veut dire au plus 100 points d'écart. Les classements lichess ne sont pas des classements FIDE.

**Ouvertures.** Chaque partie prend le nom de famille (la partie avant les deux-points) de la dernière position nommée qu'elle atteint dans ses 20 premiers coups, d'après la liste d'ouvertures de lichess (CC0).

**Statistiques.** Pour le coup de sortie, la médiane et les quartiles. Pour le score, la moyenne des points avec un intervalle de confiance à 95 % (méthode de Wilson). Une cellule de moins de 2000 parties n'est pas publiée et porte la mention « trop peu de parties ».

**Sensibilité.** Avec un livre à 25 parties au lieu de 50, la médiane à 2200 et plus reste au coup :study-value{of="sensitivity.25.leavingMedian.7.median"}. Avec un livre à 100 parties, elle passe au coup :study-value{of="sensitivity.100.leavingMedian.7.median"}, et le score de celui qui sort le premier à :study-value{of="sensitivity.100.leaverScore.7.score" format="percent"}. Les conclusions ne changent pas : les médianes bougent d'un coup au plus, les scores de quelques dixièmes.

**Limites.** Un seul mois, sur un seul site, où le blitz domine. Le livre est ce que jouent les forts joueurs de lichess, pas la théorie des livres ni celle des moteurs. Le score de celui qui sort le premier mélange des coups faibles et des surprises voulues. Et ces chiffres décrivent des corrélations, pas des causes.

**Reproduire.** Le script est dans le [dépôt du site](https://github.com/TristanBonnal/caissio-site) : `npm run study:opening-depth -- 2026-11` reconstruit le fichier d'agrégats d'où vient chaque chiffre de cette page. Les tableaux sont téléchargeables plus bas, sous licence CC BY 4.0. L'étude sera refaite chaque année sur un mois plus récent, à la même adresse.
