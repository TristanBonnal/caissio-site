---
title: "Nom d'une ouverture d'échecs : le trouver"
description: "Collez des coups, un PGN ou une FEN : le nom de l'ouverture et son code ECO d'après la liste de lichess, la position et la page de l'ouverture."
name: "Le nom d'une ouverture"
summary: "Collez des coups, un PGN ou une FEN pour obtenir le nom de l'ouverture, son code ECO et la position atteinte."
date: "2026-12-06"
faq:
  - q: "Qu'est-ce qu'un code ECO ?"
    a: "Une lettre et deux chiffres, de A00 à E99, que l'Encyclopédie des ouvertures d'échecs donne à chaque famille d'ouvertures. B12, c'est la Caro-Kann avance ; C60, la Partie espagnole. Les bases de données et les sites de jeu s'en servent pour classer les parties : le code vous aide à en trouver d'autres dans la même ligne."
  - q: "Pourquoi ma partie a-t-elle un nom plus court que prévu ?"
    a: "L'outil donne le nom de la dernière position de votre ligne qui en a un dans la liste. Une fois sortie de la théorie connue, la partie garde le nom de la dernière position nommée. Si votre adversaire a quitté le livre au 5e coup, le nom s'arrête là."
  - q: "Reconnaît-il les transpositions ?"
    a: "Oui. Les noms appartiennent aux positions, pas aux ordres de coups : une ligne qui arrive au Gambit Dame refusé par 1.Cf3 d5 2.c4 e6 3.d4 reçoit le même nom qu'une partie commencée par 1.d4."
  - q: "Ce que je colle est-il envoyé quelque part ?"
    a: "Non. La liste des ouvertures est téléchargée une fois, puis vos coups sont lus et cherchés dans votre navigateur. Rien de ce que vous saisissez ne quitte votre appareil."
---

## D'où viennent les noms

Les noms et les codes viennent de la liste d'ouvertures que lichess publie sous licence libre (CC0), la même que celle de l'app Caïssio. Elle compte environ 3 900 positions nommées, chacune avec son code ECO et son nom anglais usuel. Quand Caïssio traduit un nom, comme pour les lignes de ses répertoires prêts, vous le voyez aussi en français.

Un nom appartient à une position, pas à une suite de coups. L'outil rejoue votre ligne coup par coup et garde la dernière position qui porte un nom. C'est pour cela qu'une transposition reçoit le bon nom, et qu'une longue partie reçoit le nom du moment où elle a quitté la liste.

## Ce que vous pouvez coller

- **Des coups** : « 1.e4 c6 2.d4 d5 3.e5 », avec ou sans numéros. Sur cette page, l'outil lit d'abord les lettres françaises (R, D, T, F, C), puis les lettres anglaises : « Cf3 » et « Nf3 » marchent tous les deux.
- **Un PGN** : copiez-le depuis lichess, chess.com ou votre base. Les en-têtes, les commentaires, les variantes et les signes comme « !? » sont ignorés ; seule la ligne principale est lue.
- **Une FEN** : une seule position. L'outil la nomme si elle est dans la liste, sans avoir besoin des coups qui y mènent.

Si un coup est impossible, l'outil dit lequel, avec son numéro et le camp au trait, et garde votre texte tel quel pour que vous le corrigiez.

## Du nom à la ligne

Nommer l'ouverture est la première étape de l'analyse d'une partie : une fois que vous savez où vous avez quitté votre prépa, vous savez quelle ligne revoir. Notre guide pour [analyser ses parties d'échecs](/blog/analyser-ses-parties-d-echecs/) explique la suite.

Quand votre ligne fait partie d'un des douze répertoires prêts de Caïssio, l'outil renvoie à la page de l'ouverture : les plans, les positions clés et l'erreur la plus fréquente à cet endroit. C'est souvent le plus court chemin pour comprendre pourquoi tout a déraillé au 12e coup.
