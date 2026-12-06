---
title: "Calcul Elo FIDE : variation et performance"
description: "Indiquez votre classement, votre coefficient K et vos parties : le score attendu, votre variation Elo et votre performance, d'après les tables FIDE."
name: "Calcul Elo"
summary: "Indiquez votre classement, votre coefficient K et vos résultats pour obtenir votre variation Elo et votre performance, d'après les tables FIDE."
date: "2026-12-06"
faq:
  - q: "Pourquoi mon résultat diffère-t-il d'un autre calculateur ?"
    a: "Beaucoup de calculateurs utilisent la formule logistique, 1 / (1 + 10^(-D/400)). La FIDE utilise sa propre table de scores attendus, arrondis au centième, et arrondit la variation une seule fois par période. L'écart est faible, mais ce calculateur donne les chiffres de la FIDE."
  - q: "Puis-je m'en servir pour mon classement lichess ou chess.com ?"
    a: "Pas vraiment. lichess utilise Glicko-2, et chess.com une variante de Glicko, où la variation dépend aussi de la certitude du système sur votre classement. Ce calculateur suit le seul règlement FIDE."
  - q: "Quel coefficient K choisir ?"
    a: "K = 40 jusqu'à 30 parties classées terminées, et jusqu'à la fin de l'année de vos 18 ans tant que vous êtes sous 2300. K = 20 sous 2400. K = 10 dès que votre classement publié a atteint 2400, définitivement. Le bouton « Trouver mon K » applique ces règles pour vous."
  - q: "Que dit la performance ?"
    a: "Le classement auquel votre score serait exactement celui attendu : la moyenne des adversaires plus l'écart qui correspond à votre pourcentage. Sur un seul tournoi, elle varie beaucoup : c'est une photo, pas un classement."
---

## La méthode FIDE, étape par étape

Ce calculateur suit le règlement FIDE des classements en vigueur depuis le 1er mars 2024, avec la modification applicable depuis le 1er octobre 2025. Il utilise les tables du règlement, pas une formule approchée.

1. **Score attendu.** Pour chaque partie, l'écart de classement entre vous et votre adversaire donne votre score attendu, lu dans la table 8.1.2 : 0,50 entre égaux, 0,64 pour un joueur classé 100 points au-dessus, 0,76 à 200 points.
2. **La règle des 400 points.** Pour un joueur classé sous 2650, un écart de plus de 400 points compte pour 400. Depuis octobre 2025, les joueurs classés 2650 ou plus utilisent l'écart réel.
3. **Variation par partie.** Votre score (1, ½ ou 0) moins votre score attendu : +0,36 pour une victoire contre un joueur classé 100 points de moins.
4. **Coefficient K.** La somme de ces écarts est multipliée par K : 40, 20 ou 10 selon votre situation. Si K multiplié par le nombre de parties dépasse 700, K devient le plus grand entier qui reste sous 700.
5. **Arrondi.** La variation totale est arrondie une seule fois, à l'entier le plus proche, 0,5 étant arrondi en s'éloignant de zéro.

Une victoire contre un adversaire de même classement avec K = 20 : 1 − 0,50 = 0,50, fois 20, soit +10.

## La performance

Votre performance, c'est la moyenne des classements de vos adversaires plus l'écart que la table 8.1.1 donne pour votre pourcentage. Trois parties contre des joueurs classés 1800 pour 1,5 point : 50 %, un écart de 0, une performance de 1800. Marquer 75 % ajoute 193 points.

## Ce que le calculateur ne fait pas

Il ne calcule ni les classements rapide et blitz, qui ont leur propre règlement, ni un premier classement, qui suit d'autres règles. Les adversaires doivent être classés, de 1400, le plus bas classement FIDE, à 3000.

Le règlement FIDE change de temps en temps. Cette page nomme l'édition qu'elle suit, et nous vérifions chaque année s'il en existe une nouvelle.
