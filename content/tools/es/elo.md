---
title: "Calculadora Elo FIDE: cambio y performance"
description: "Indica tu Elo, tu coeficiente K y tus partidas: la puntuación esperada, tu cambio de Elo y tu performance, con las tablas de la FIDE."
name: "Calculadora Elo"
summary: "Indica tu Elo, tu coeficiente K y tus resultados para obtener tu cambio de Elo y tu performance, con las tablas de la FIDE."
date: "2026-12-06"
faq:
  - q: "¿Por qué mi resultado no coincide con otra calculadora?"
    a: "Muchas calculadoras usan la fórmula logística, 1 / (1 + 10^(-D/400)). La FIDE usa su propia tabla de puntuaciones esperadas, redondeadas a la centésima, y redondea el cambio una sola vez por periodo. La diferencia es pequeña, pero esta calculadora da los números de la FIDE."
  - q: "¿Sirve para mi Elo de lichess o de chess.com?"
    a: "No del todo. lichess usa Glicko-2 y chess.com una variante de Glicko, donde el cambio depende también de lo seguro que está el sistema de tu Elo. Esta calculadora sigue solo el reglamento de la FIDE."
  - q: "¿Qué coeficiente K elijo?"
    a: "K = 40 hasta completar 30 partidas valederas, y hasta el final del año en que cumples 18 mientras estés por debajo de 2300. K = 20 por debajo de 2400. K = 10 en cuanto tu Elo publicado ha llegado a 2400, para siempre. El botón «Encontrar mi K» aplica estas reglas por ti."
  - q: "¿Qué me dice la performance?"
    a: "El Elo con el que tu puntuación sería justo la esperada: la media de tus rivales más la diferencia que corresponde a tu porcentaje. En un solo torneo varía mucho: es una foto, no un Elo."
---

## El método de la FIDE, paso a paso

Esta calculadora sigue el reglamento de rating de la FIDE en vigor desde el 1 de marzo de 2024, con la modificación que se aplica desde el 1 de octubre de 2025. Usa las tablas del reglamento, no una fórmula aproximada.

1. **Puntuación esperada.** En cada partida, la diferencia de Elo entre tú y tu rival da tu puntuación esperada, leída en la tabla 8.1.2: 0,50 entre iguales, 0,64 para un jugador con 100 puntos más, 0,76 con 200.
2. **La regla de los 400 puntos.** Para un jugador con menos de 2650, una diferencia de más de 400 puntos cuenta como 400. Desde octubre de 2025, los jugadores con 2650 o más usan la diferencia real.
3. **Cambio por partida.** Tu resultado (1, ½ o 0) menos tu puntuación esperada: +0,36 por ganar a un jugador con 100 puntos menos.
4. **Coeficiente K.** La suma de esas diferencias se multiplica por K: 40, 20 o 10 según tu caso. Si K por el número de partidas pasa de 700, K pasa a ser el mayor número entero que lo deja en 700 o menos.
5. **Redondeo.** El cambio total se redondea una sola vez, al entero más cercano, y 0,5 se redondea alejándose de cero.

Una victoria contra un rival con tu mismo Elo y K = 20: 1 − 0,50 = 0,50, por 20, o sea +10.

## La performance

Tu performance es la media de Elo de tus rivales más la diferencia que la tabla 8.1.1 da para tu porcentaje. Tres partidas contra jugadores de 1800 con 1,5 puntos: 50 %, una diferencia de 0, una performance de 1800. Hacer el 75 % suma 193 puntos.

## Lo que la calculadora no hace

No calcula el Elo de rápidas ni de blitz, que tienen su propio reglamento, ni un primer Elo, que sigue otras reglas. Los rivales deben tener Elo, de 1400, el mínimo de la FIDE, a 3000.

El reglamento de la FIDE cambia de vez en cuando. Esta página indica la edición que sigue, y comprobamos cada año si hay una nueva.
