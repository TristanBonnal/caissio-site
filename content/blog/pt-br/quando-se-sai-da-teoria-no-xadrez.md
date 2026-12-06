---
title: "Quando se sai da teoria no xadrez?"
description: "5,2 milhões de partidas do lichess de novembro de 2026: o lance em que se sai da teoria em cada nível e como pontua quem sai primeiro."
date: "2026-12-06"
takeaways:
  - "Metade das partidas sai da teoria dos jogadores fortes no lance 3 abaixo de 1000, no 4 de 1000 a 1999 e no 6 a partir de 2200."
  - "Entre jogadores do mesmo nível, quem sai primeiro da teoria pontua menos de 50 % em toda faixa: de 47,4 % abaixo de 1000 a 48,9 % a partir de 2200."
  - "A diferença é pequena e não diz nada sobre as causas: sair cedo vem com uma pontuação um pouco menor, sem provar que a provoca."
  - "A Siciliana passa de 5 % das partidas entre 1000 e 1199 para 17,6 % a partir de 2200; o peão da dama domina abaixo de 1600."
translationKey: "study-opening-depth"
study: "opening-depth-2026-11"
---

Ontem à noite, no blitz, o adversário joga no lance 4 algo que você nunca viu. Você está fora da sua preparação e o relógio está correndo. É normal sair da teoria tão cedo? E quem sai primeiro paga por isso?

Em vez de chutar, contamos. Pegamos todas as partidas ranqueadas do lichess de novembro de 2026, ficamos com :study-value{of="counts.kept.total"} partidas de blitz, rápidas e clássicas, e acompanhamos lance a lance uma amostra de :study-value{of="counts.sampled.total"} delas. Três perguntas:

- em que lance as partidas saem da teoria, por nível e por ritmo?
- quem sai primeiro da teoria pontua menos contra um adversário do mesmo nível?
- quais aberturas são jogadas em cada nível, e com que resultado?

Aqui, “a teoria” tem um sentido preciso: as posições que os jogadores fortes do lichess (2200 ou mais) alcançam em pelo menos :study-value{of="definitions.book.threshold"} partidas do mês. Chamamos isso de “o livro”. Uma partida sai do livro no primeiro lance que leva a uma posição fora dele. Os detalhes estão no [método](#método).

## A teoria acaba cedo, até entre jogadores fortes

Abaixo de 1000, metade das partidas já está fora do livro no lance :study-value{of="leaving.all.0.median"}. Entre 1000 e 1999, no lance :study-value{of="leaving.all.4.median"}. É preciso chegar a 2000 para a mediana passar ao lance :study-value{of="leaving.all.6.median"}, e a 2200 ou mais para chegar ao lance :study-value{of="leaving.all.7.median"}.

::study-chart{chart="leaving" title="Lance em que as partidas saem do livro, por nível" alt="O lance mediano de saída do livro sobe com o rating, do lance 3 abaixo de 1000 ao lance 6 a partir de 2200, tanto no blitz quanto nas rápidas."}
::

Blitz e rápidas seguem quase a mesma curva. As clássicas são raras demais no lichess para ler em todas as faixas: abaixo de 1000 e a partir de 2200, a amostra tem poucas partidas. Depois do lance 20, quase ninguém continua no livro: :study-value{of="leaving.all.7.stillInBook" format="percent"} das partidas a partir de 2200.

Ou seja, a partida que “sai da teoria no lance 4” não tem nada de estranho. É a partida típica da maioria dos níveis. O que muda quando o rating sobe é aguentar dois ou três lances a mais nas linhas que os jogadores fortes escolhem.

## Quem sai primeiro pontua um pouco menos

Aqui contamos só partidas entre jogadores do mesmo nível, com no máximo 100 pontos de diferença. Quem faz o primeiro lance fora do livro pontua, em média, :study-value{of="leaverScore.all.0.score" format="percent"} abaixo de 1000 e :study-value{of="leaverScore.all.7.score" format="percent"} a partir de 2200. Uma vitória vale um ponto, um empate vale meio.

::study-chart{chart="leaverScore" title="Pontuação de quem sai primeiro do livro, mesmo nível" alt="Em todas as faixas, quem sai primeiro do livro pontua um pouco menos de 50 %, de 47,4 % abaixo de 1000 a 48,9 % a partir de 2200."}
::

Os intervalos são estreitos, porque as partidas se contam às centenas de milhares. A diferença é real, mas pequena: de um a três pontos em cada cem. Nas rápidas ela é um pouco maior nos níveis mais baixos, com :study-value{of="leaverScore.rapid.1.score" format="percent"} entre 1000 e 1199.

Cuidado para não ler este gráfico ao contrário. Ele não diz que sair da teoria faz perder. Um lance fora do livro muitas vezes é um lance mais fraco, e pode ser esse lance, e não a saída em si, que custa pontos. Por outro lado, uma surpresa preparada também sai do livro. O relógio, o cansaço e a preparação do adversário também pesam. Estes números mostram uma correlação, não uma causa.

## As aberturas de cada nível

Abaixo de 1600, a família mais jogada é a abertura do peão da dama: as saídas com 1.d4 que não se encaixam em nenhuma abertura mais precisa. Ela representa :study-value{of="openings.0.top.0.share" format="percent"} das partidas abaixo de 1000. Depois, a Siciliana assume a liderança e não larga mais: :study-value{of="openings.1.top.5.share" format="percent"} das partidas entre 1000 e 1199, :study-value{of="openings.7.top.0.share" format="percent"} a partir de 2200.

::study-chart{chart="openings" title="Aberturas mais jogadas, do nível mais baixo ao mais alto" alt="Abaixo de 1000, a abertura do peão da dama é a família mais jogada; a partir de 2200, a Siciliana representa 17,6 % das partidas, bem à frente das outras."}
::

As saídas sem nome preciso (peão do rei, peão da dama) perdem espaço conforme o nível sobe, e as defesas clássicas tomam o lugar delas: Siciliana, Francesa, Caro-Kann. A Inglesa entra no topo da tabela a partir de 1800, e com ela as brancas pontuam :study-value{of="openings.7.top.3.whiteScore" format="percent"} a partir de 2200.

## O que isso muda na sua preparação

Se a maioria das partidas sai da teoria antes do lance 5, quinze lances de preparação numa linha só raramente servem. Vale mais saber os cinco ou seis primeiros lances das suas aberturas contra as respostas que você realmente enfrenta, e entender o plano que vem depois. É o método do nosso guia para [aprender uma abertura](/pt-br/blog/como-aprender-uma-abertura-de-xadrez/), e cada [página de abertura](/pt-br/aberturas/) parte dos primeiros lances.

O lance em que você saiu da sua preparação continua sendo a coisa mais útil para anotar depois da partida. O guia para [analisar suas partidas](/pt-br/blog/como-analisar-suas-partidas-de-xadrez/) mostra como transformá-lo na próxima linha para aprender.

## Método

**Dados.** A [base aberta do lichess](https://database.lichess.org/) (licença CC0), arquivo de partidas ranqueadas de novembro de 2026: :study-value{of="counts.gamesRead"} partidas, lidas numa única passada sem armazená-las.

**Partidas mantidas.** Partidas ranqueadas de blitz, rápidas e clássicas, pelo ritmo que o lichess escreve no cabeçalho `Event`, com os dois ratings conhecidos, um resultado normal (vitória, derrota ou empate, sem partidas abandonadas) e pelo menos 10 lances. Sobram :study-value{of="counts.kept.total"}.

**Amostra.** Uma partida em cada :study-value{of="definitions.sampleEvery"}, escolhida por uma impressão digital do seu identificador no lichess, portanto sempre a mesma a cada cálculo: :study-value{of="counts.sampled.total"} partidas.

**O livro.** As posições alcançadas em pelo menos :study-value{of="definitions.book.threshold"} partidas do mês entre dois jogadores com 2200 ou mais, todos os ritmos juntos, nos seus 40 primeiros meios-lances. Ele é construído com o mês inteiro, :study-value{of="counts.bookGames"} partidas, e tem :study-value{of="counts.bookPositions"} posições. Uma posição ignora os contadores de lances, então uma transposição volta para o livro.

**Saída do livro.** O primeiro lance que leva a uma posição fora do livro. Quem faz esse lance “sai primeiro”. Uma partida que depois volta ao livro por transposição saiu dele mesmo assim naquele lance.

**Nível.** A faixa é a da média dos dois ratings do lichess, em faixas de 200 pontos, de “menos de 1000” a “2200 ou mais”. “Mesmo nível” quer dizer no máximo 100 pontos de diferença. Ratings do lichess não são ratings FIDE.

**Aberturas.** Cada partida recebe o nome da família (a parte antes dos dois-pontos) da última posição com nome que ela alcança nos seus 20 primeiros lances, segundo a lista de aberturas do lichess (CC0).

**Estatística.** Para o lance de saída, a mediana e os quartis. Para a pontuação, a média de pontos com um intervalo de confiança de 95 % (método de Wilson). Uma célula com menos de 2000 partidas não é publicada e mostra “poucas partidas”.

**Sensibilidade.** Com um livro de 25 partidas em vez de 50, a mediana a partir de 2200 fica no lance :study-value{of="sensitivity.25.leavingMedian.7.median"}. Com um livro de 100 partidas, ela passa ao lance :study-value{of="sensitivity.100.leavingMedian.7.median"}, e a pontuação de quem sai primeiro a :study-value{of="sensitivity.100.leaverScore.7.score" format="percent"}. As conclusões não mudam: as medianas se movem um lance no máximo, as pontuações alguns décimos.

**Limites.** Um único mês, num único site, onde o blitz domina. O livro é o que os jogadores fortes do lichess jogam, não a teoria dos livros nem a dos motores. A pontuação de quem sai primeiro mistura lances fracos e surpresas planejadas. E estes números descrevem correlações, não causas.

**Reproduzir.** O script está no [repositório do site](https://github.com/TristanBonnal/caissio-site): `npm run study:opening-depth -- 2026-11` reconstrói o arquivo de agregados de onde vem cada número desta página. As tabelas podem ser baixadas logo abaixo, sob licença CC BY 4.0. O estudo será refeito todo ano com um mês mais recente, no mesmo endereço.
