---
title: "¿Cuándo se sale de la teoría en ajedrez?"
description: "5,2 millones de partidas de lichess de noviembre de 2026: la jugada en que se sale de la teoría según el nivel, y cómo puntúa quien sale primero."
date: "2026-12-06"
takeaways:
  - "La mitad de las partidas sale de la teoría de los jugadores fuertes en la jugada 3 bajo 1000, en la 4 de 1000 a 1999 y en la 6 desde 2200."
  - "A igual nivel, quien sale primero de la teoría puntúa menos del 50 % en todos los tramos: del 47,4 % bajo 1000 al 48,9 % desde 2200."
  - "La diferencia es pequeña y no dice nada de las causas: salir pronto va con una puntuación algo menor, sin probar que la provoque."
  - "La Siciliana pasa del 5 % de las partidas entre 1000 y 1199 al 17,6 % desde 2200; el peón de dama manda por debajo de 1600."
translationKey: "study-opening-depth"
study: "opening-depth-2026-11"
---

Anoche, en blitz, tu rival juega en la jugada 4 algo que nunca habías visto. Estás fuera de tu preparación y el reloj corre. ¿Es normal salir tan pronto de la teoría? ¿Y quien sale primero lo paga?

En vez de adivinar, contamos. Tomamos todas las partidas puntuables de lichess de noviembre de 2026, nos quedamos con :study-value{of="counts.kept.total"} partidas de blitz, rápidas y clásicas, y seguimos jugada a jugada una muestra de :study-value{of="counts.sampled.total"}. Tres preguntas:

- ¿en qué jugada salen las partidas de la teoría, según el nivel y el ritmo?
- ¿quien sale primero de la teoría puntúa menos frente a un rival de su nivel?
- ¿qué aperturas se juegan en cada nivel, y con qué resultado?

Aquí «la teoría» tiene un sentido preciso: las posiciones que los jugadores fuertes de lichess (2200 o más) alcanzan en al menos :study-value{of="definitions.book.threshold"} partidas del mes. Lo llamamos «el libro». Una partida sale del libro en la primera jugada que lleva a una posición que no está en él. Los detalles están en el [método](#método).

## La teoría se acaba pronto, incluso entre jugadores fuertes

Por debajo de 1000, la mitad de las partidas ya está fuera del libro en la jugada :study-value{of="leaving.all.0.median"}. Entre 1000 y 1999, en la jugada :study-value{of="leaving.all.4.median"}. Hay que llegar a 2000 para que la mediana pase a la jugada :study-value{of="leaving.all.6.median"}, y a 2200 o más para alcanzar la jugada :study-value{of="leaving.all.7.median"}.

::study-chart{chart="leaving" title="Jugada en que las partidas salen del libro, por nivel" alt="La jugada mediana de salida del libro sube con el Elo, de la jugada 3 por debajo de 1000 a la 6 desde 2200, tanto en blitz como en rápidas."}
::

Blitz y rápidas siguen casi la misma curva. Las clásicas son demasiado escasas en lichess para leerlas en todos los tramos: por debajo de 1000 y desde 2200, la muestra tiene muy pocas. Pasada la jugada 20, casi nadie sigue en el libro: el :study-value{of="leaving.all.7.stillInBook" format="percent"} de las partidas desde 2200.

O sea, la partida que «sale de la teoría en la jugada 4» no tiene nada de raro. Es la partida típica de casi todos los niveles. Lo que cambia al subir es aguantar dos o tres jugadas más en las líneas que eligen los jugadores fuertes.

## Quien sale primero puntúa un poco menos

Aquí solo contamos partidas entre jugadores del mismo nivel, con 100 puntos de diferencia como máximo. Quien hace la primera jugada fuera del libro puntúa, de media, un :study-value{of="leaverScore.all.0.score" format="percent"} por debajo de 1000 y un :study-value{of="leaverScore.all.7.score" format="percent"} desde 2200. Una victoria vale un punto y unas tablas, medio.

::study-chart{chart="leaverScore" title="Puntuación de quien sale primero del libro, a igual nivel" alt="En todos los tramos, quien sale primero del libro puntúa algo menos del 50 %, del 47,4 % por debajo de 1000 al 48,9 % desde 2200."}
::

Los intervalos son estrechos, porque las partidas se cuentan por cientos de miles. La diferencia es real, pero pequeña: de uno a tres puntos de cada cien. En rápidas es algo mayor en los niveles modestos, con un :study-value{of="leaverScore.rapid.1.score" format="percent"} entre 1000 y 1199.

Ojo con leer este gráfico al revés. No dice que salir de la teoría haga perder. Una jugada fuera del libro suele ser una jugada más floja, y puede que sea esa jugada, y no la salida en sí, la que cuesta puntos. Al revés, una sorpresa preparada también sale del libro. El reloj, el cansancio y la preparación del rival también cuentan. Estas cifras muestran una correlación, no una causa.

## Las aperturas de cada nivel

Por debajo de 1600, la familia más jugada es la apertura de peón de dama: las salidas con 1.d4 que no encajan en ninguna apertura más concreta. Supone el :study-value{of="openings.0.top.0.share" format="percent"} de las partidas por debajo de 1000. Después, la Siciliana toma la delantera y ya no la suelta: el :study-value{of="openings.1.top.5.share" format="percent"} de las partidas entre 1000 y 1199, el :study-value{of="openings.7.top.0.share" format="percent"} desde 2200.

::study-chart{chart="openings" title="Aperturas más jugadas, del nivel más bajo al más alto" alt="Por debajo de 1000, la apertura de peón de dama es la familia más jugada; desde 2200, la Siciliana supone el 17,6 % de las partidas, muy por delante del resto."}
::

Las salidas sin nombre preciso (peón de rey, peón de dama) pierden peso al subir el nivel, en favor de las defensas clásicas: Siciliana, Francesa, Caro-Kann. La Inglesa entra en lo alto de la tabla a partir de 1800, y con ella las blancas puntúan un :study-value{of="openings.7.top.3.whiteScore" format="percent"} desde 2200.

## Qué cambia para tu preparación

Si la mayoría de las partidas sale de la teoría antes de la jugada 5, quince jugadas de preparación en una sola línea rara vez sirven. Mejor saber las cinco o seis primeras jugadas de tus aperturas contra las respuestas que de verdad te juegan, y entender el plan que viene después. Es el método de nuestra guía para [aprender una apertura](/es/blog/como-aprender-una-apertura-de-ajedrez/), y cada [página de apertura](/es/aperturas/) parte de las primeras jugadas.

La jugada en que saliste de tu preparación sigue siendo lo más útil que anotar después de la partida. La guía para [analizar tus partidas](/es/blog/como-analizar-tus-partidas-de-ajedrez/) explica cómo convertirla en la próxima línea que aprender.

## Método

**Datos.** La [base abierta de lichess](https://database.lichess.org/) (licencia CC0), archivo de partidas puntuables de noviembre de 2026: :study-value{of="counts.gamesRead"} partidas, leídas en una sola pasada sin guardarlas.

**Partidas retenidas.** Partidas puntuables de blitz, rápidas y clásicas, según el ritmo que lichess escribe en la cabecera `Event`, con los dos Elo conocidos, un resultado normal (victoria, derrota o tablas, sin partidas abandonadas) y al menos 10 jugadas. Quedan :study-value{of="counts.kept.total"}.

**Muestra.** Una partida de cada :study-value{of="definitions.sampleEvery"}, elegida por una huella de su identificador de lichess, así que siempre la misma en cada cálculo: :study-value{of="counts.sampled.total"} partidas.

**El libro.** Las posiciones alcanzadas en al menos :study-value{of="definitions.book.threshold"} partidas del mes entre dos jugadores de 2200 o más, todos los ritmos juntos, en sus 40 primeras medias jugadas. Se construye con el mes entero, :study-value{of="counts.bookGames"} partidas, y tiene :study-value{of="counts.bookPositions"} posiciones. Una posición no tiene en cuenta los contadores de jugadas, así que una transposición vuelve al libro.

**Salida del libro.** La primera jugada que lleva a una posición que no está en el libro. Quien hace esa jugada «sale primero». Una partida que luego vuelve al libro por transposición salió de él igualmente en esa jugada.

**Nivel.** El tramo es el de la media de los dos Elo de lichess, en tramos de 200 puntos, de «menos de 1000» a «2200 o más». «Mismo nivel» significa 100 puntos de diferencia como máximo. Los Elo de lichess no son Elo FIDE.

**Aperturas.** Cada partida toma el nombre de familia (lo que va antes de los dos puntos) de la última posición con nombre que alcanza en sus 20 primeras jugadas, según la lista de aperturas de lichess (CC0).

**Estadística.** Para la jugada de salida, la mediana y los cuartiles. Para la puntuación, la media de puntos con un intervalo de confianza del 95 % (método de Wilson). Una celda con menos de 2000 partidas no se publica y dice «muy pocas partidas».

**Sensibilidad.** Con un libro de 25 partidas en vez de 50, la mediana desde 2200 se queda en la jugada :study-value{of="sensitivity.25.leavingMedian.7.median"}. Con un libro de 100 partidas, pasa a la jugada :study-value{of="sensitivity.100.leavingMedian.7.median"}, y la puntuación de quien sale primero al :study-value{of="sensitivity.100.leaverScore.7.score" format="percent"}. Las conclusiones no cambian: las medianas se mueven una jugada como mucho, las puntuaciones unas décimas.

**Límites.** Un solo mes, en un solo sitio, donde domina el blitz. El libro es lo que juegan los jugadores fuertes de lichess, no la teoría de los libros ni la de los motores. La puntuación de quien sale primero mezcla jugadas flojas y sorpresas buscadas. Y estas cifras describen correlaciones, no causas.

**Reproducir.** El script está en el [repositorio del sitio](https://github.com/TristanBonnal/caissio-site): `npm run study:opening-depth -- 2026-11` reconstruye el archivo de agregados del que sale cada cifra de esta página. Las tablas se pueden descargar más abajo, con licencia CC BY 4.0. El estudio se repetirá cada año con un mes más reciente, en la misma dirección.
