---
title: "FSRS vs SM-2: repetición espaciada y aperturas"
description: "SM-2 es de 1987; FSRS aprende de tus repasos. Lo que muestra el benchmark público con 10.000 usuarios de Anki, y lo que cambia para tus aperturas."
date: "2026-12-03"
takeaways:
  - "SM-2 espacia los repasos con una regla fija, igual para todos, sin cambios desde 1987."
  - "FSRS modela tu memoria: para cada jugada estima la probabilidad de que la recuerdes y se ajusta a tus respuestas."
  - "En el benchmark público de repasos de Anki, FSRS predice mejor que SM-2 para casi todos los usuarios."
  - "Esos datos vienen de tarjetas de Anki, no de jugadas de ajedrez: por eso Caïssio prueba también FSRS-6 con repertorios simulados."
  - "Con un repertorio de cientos de jugadas, FSRS te hace repasar lo que estás a punto de olvidar, no lo que marca el calendario."
translationKey: "fsrs-vs-sm-2"
---

Recordar un repertorio de aperturas es recordar cientos de jugadas, y la mayoría solo te hacen falta una vez cada tres meses. La repetición espaciada resuelve justo eso: repasas una jugada justo antes de olvidarla, ni demasiado pronto (tiempo perdido) ni demasiado tarde (jugada perdida). Toda la cuestión está en *cuándo* llega ese «justo antes». Dos algoritmos responden de forma muy distinta: SM-2, el clásico, y FSRS, el recién llegado.

## SM-2: una regla fija desde 1987

SM-2 lo diseñó Piotr Woźniak para SuperMemo en 1987 ([descripción original](https://super-memory.com/english/ol/sm2.htm)). Su lógica cabe en pocas líneas:

- el primer repaso llega al cabo de 1 día, el segundo al cabo de 6;
- después, cada intervalo es el anterior multiplicado por un «factor de facilidad» que empieza en 2,5;
- el factor baja cuando te cuesta (nunca por debajo de 1,3), y el intervalo vuelve a empezar cuando fallas.

Es simple y robusto, y eso explica su larga vida: Anki lo usó por defecto durante años. Pero la regla es la misma para todo el mundo. SM-2 no sabe si *tú* olvidas rápido o despacio, y nunca dice qué probabilidad tienes de recordar una jugada hoy: fija una fecha, no una probabilidad.

## FSRS: un modelo de tu memoria

FSRS (*Free Spaced Repetition Scheduler*) parte de un modelo de la memoria con tres variables, que sus autores definen así ([ABC of FSRS](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS), en inglés):

- **recuperabilidad**: la probabilidad de recordar la información en un momento dado;
- **estabilidad**: el tiempo, en días, que tarda esa probabilidad en bajar del 100 % al 90 %;
- **dificultad**: lo difícil que es aumentar la estabilidad en cada repaso.

Eliges una **retención deseada**, por ejemplo el 90 %, y FSRS programa cada repaso para el momento en que tu probabilidad de recordar baja a ese nivel. Sus 21 parámetros (en FSRS-6) pueden ajustarse después a tu propio historial: el algoritmo aprende cómo olvidas tú.

## Lo que mide el benchmark público

El equipo de Open Spaced Repetition publica un [benchmark abierto](https://github.com/open-spaced-repetition/srs-benchmark): cada algoritmo tiene que predecir, repaso a repaso, si el usuario recordará, sobre los historiales reales de 9.999 usuarios de Anki (casi 350 millones de repasos evaluados). Tres medidas:

- **log loss**: la distancia entre la probabilidad predicha y el resultado real (cuanto más bajo, mejor);
- **RMSE (bins)**: el error de calibración, es decir, si «90 % predicho» significa de verdad 90 % recordado (cuanto más bajo, mejor);
- **AUC**: lo bien que separa las jugadas que recordarás de las que olvidarás (cuanto más alto, mejor; 0,5 es el azar).

| Algoritmo | Log loss | RMSE (bins) | AUC |
|---|---|---|---|
| FSRS-6, parámetros ajustados a cada usuario | 0,346 | 0,065 | 0,703 |
| FSRS-6, parámetros por defecto | 0,366 | 0,092 | 0,694 |
| SM-2 | 0,653 | 0,170 | 0,590 |

<p class="caption">Medias sobre los 9.999 usuarios, calculadas por nosotros a partir de los archivos de resultados que publica el benchmark (<code>FSRS-6-short</code>, <code>FSRS-6-default-short</code>, <code>SM2-short</code>), consultados el 3 de diciembre de 2026. La fila de FSRS-6 ajustado coincide exactamente con el README del benchmark.</p>

Con los mismos datos, FSRS-6 ajustado predice mejor que SM-2 (log loss más bajo) para el **99,6 %** de los usuarios. Incluso con sus parámetros por defecto, sin aprender nada de ti, FSRS-6 lo hace mejor para el **95,7 %**. La cifra del 99,6 % coincide con la que publica [Expertium](https://expertium.github.io/Benchmark.html), colaborador del proyecto.

### Los límites de la comparación

SM-2 no se diseñó para predecir una probabilidad. El benchmark le añade un convertidor de intervalo a probabilidad, y sus autores reconocen que ninguna comparación entre FSRS y SM-2 es del todo justa. Lo que mide el benchmark es la calidad de la predicción; el tiempo ahorrado en repasos es otra cuestión. La wiki de FSRS habla de «un 20–30 % menos de repasos para la misma retención», pero añade que la cifra viene de simulaciones muy antiguas y que hay que tomarla con cautela.

## ¿Y para las aperturas de ajedrez?

Estos datos vienen de tarjetas de Anki (vocabulario, medicina, idiomas), no de jugadas de ajedrez. Un repertorio tiene sus particularidades: las jugadas se encadenan en variantes, algunas líneas salen en tus partidas y otras nunca. Por eso Caïssio usa FSRS-6 y lo prueba con repertorios simulados: 60 líneas, unas 300 posiciones, 20 alumnos virtuales durante un año.

Estas simulaciones muestran lo que cuesta cada punto de retención, cuando se repiten variantes enteras:

| Retención deseada | Jugadas de repaso al día | Conocimiento medio del repertorio |
|---|---|---|
| 85 % | 10,6 | 94,1 % |
| 90 % | 13,4 | 95,4 % |
| 95 % | 20,5 | 96,7 % |

<p class="caption">Fuente: simulación del planificador de Caïssio, 20 semillas × 365 días, 10 % de días sin entrenar (documentación del proyecto, octubre de 2026).</p>

Pasar del 90 % al 95 % cuesta más de un 50 % de repasos extra por 1,3 puntos de conocimiento. De ahí el valor por defecto de Caïssio: **90 %**, ajustable entre el 80 y el 99 % en los ajustes.

En la práctica, en Caïssio:

- cada jugada de tu repertorio tiene su propia memoria FSRS;
- la sesión diaria agrupa las jugadas pendientes en el mínimo de variantes, que repites enteras, como en una partida;
- al llegar a 640 repasos, Caïssio te propone ajustar los parámetros a tu historial, y solo los adopta si predicen tus repasos más recientes mejor que los parámetros actuales;
- la pantalla de Estadísticas compara tu retención real de los últimos 30 días con la retención deseada.

## En resumen

SM-2 sigue siendo una regla buena y sencilla. FSRS es un modelo: en cada momento estima la probabilidad de que recuerdes una jugada, y se adapta a tu memoria. Con datos públicos, predice mejor que SM-2 para casi todos los usuarios. Para un repertorio de varios cientos de jugadas, es la diferencia entre repasar lo que dice el calendario y repasar lo que de verdad estás a punto de olvidar.

Las dos aproximaciones están en las apps de aperturas: nuestra comparativa [Mejores apps para aprender aperturas de ajedrez](/es/blog/apps-para-aprender-aperturas-de-ajedrez/) indica cómo planifican los repasos cinco de ellas.
