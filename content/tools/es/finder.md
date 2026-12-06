---
title: "Nombre de una apertura de ajedrez: búscalo"
description: "Pega jugadas, un PGN o un FEN: el nombre de la apertura y su código ECO según la lista de lichess, la posición y la página de la apertura."
name: "El nombre de una apertura"
summary: "Pega jugadas, un PGN o un FEN para obtener el nombre de la apertura, su código ECO y la posición a la que llega la línea."
date: "2026-12-06"
faq:
  - q: "¿Qué es un código ECO?"
    a: "Una letra y dos cifras, de A00 a E99, que la Enciclopedia de Aperturas de Ajedrez da a cada familia de aperturas. B12 es la Caro-Kann del avance; C60, la Española. Las bases de datos y los sitios de juego los usan para agrupar partidas, así que el código te ayuda a encontrar más partidas en la misma línea."
  - q: "¿Por qué mi partida recibe un nombre más corto de lo que esperaba?"
    a: "La herramienta da el nombre de la última posición de tu línea que lo tiene en la lista. Cuando la partida sale de la teoría conocida, se queda con el nombre de la última posición con nombre. Si tu rival salió del libro en la jugada 5, el nombre se queda ahí."
  - q: "¿Reconoce las transposiciones?"
    a: "Sí. Los nombres pertenecen a las posiciones, no al orden de las jugadas: una línea que llega al Gambito de dama rehusado por 1.Cf3 d5 2.c4 e6 3.d4 recibe el mismo nombre que una que empezó con 1.d4."
  - q: "¿Lo que pego se envía a algún sitio?"
    a: "No. La lista de aperturas se descarga una vez, y luego tus jugadas se leen y se buscan en tu navegador. Nada de lo que escribes sale de tu dispositivo."
---

## De dónde salen los nombres

Los nombres y los códigos salen de la lista de aperturas que lichess publica con licencia libre (CC0), la misma que usa la app Caïssio. Tiene unas 3.900 posiciones con nombre, cada una con su código ECO y su nombre habitual en inglés. Cuando Caïssio traduce un nombre, como hace con las líneas de sus repertorios listos, lo ves también en español.

Un nombre pertenece a una posición, no a una serie de jugadas. La herramienta repite tu línea jugada a jugada y se queda con la última posición que tiene nombre. Por eso una transposición recibe el nombre correcto, y una partida larga recibe el nombre del punto en que salió de la lista.

## Qué puedes pegar

- **Jugadas**: «1.e4 c6 2.d4 d5 3.e5», con o sin números. En esta página, la herramienta lee primero las letras españolas, con R para el rey y T para la torre, y después las inglesas: «Cf3» y «Nf3» funcionan las dos.
- **Un PGN**: cópialo de lichess, de chess.com o de tu base de datos. Las cabeceras, los comentarios, las variantes y signos como «!?» se ignoran; solo se lee la línea principal.
- **Un FEN**: una sola posición. La herramienta le pone nombre si está en la lista, sin necesitar las jugadas que llevaron hasta ella.

Si una jugada no se puede hacer, la herramienta dice cuál, con su número y el bando que juega, y deja tu texto tal cual para que lo corrijas.

## Del nombre a la línea

Ponerle nombre a la apertura es el primer paso para analizar una partida: cuando sabes dónde dejaste tu preparación, sabes qué línea revisar. Nuestra guía sobre [cómo analizar tus partidas de ajedrez](/es/blog/como-analizar-tus-partidas-de-ajedrez/) explica lo que viene después.

Cuando tu línea forma parte de uno de los doce repertorios listos de Caïssio, la herramienta te lleva a la página de la apertura: los planes, las posiciones clave y el error más frecuente en ese punto. Suele ser el camino más corto para entender por qué todo se torció en la jugada 12.
