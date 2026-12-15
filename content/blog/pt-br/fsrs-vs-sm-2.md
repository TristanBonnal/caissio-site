---
title: "FSRS vs SM-2: repetição espaçada e aberturas"
description: "O SM-2 é de 1987; o FSRS aprende com as suas revisões. O que mostra o benchmark público com 10 mil usuários do Anki, e o que muda para as suas aberturas."
date: "2026-12-03"
takeaways:
  - "O SM-2 espaça as revisões com uma regra fixa, igual para todos, sem mudanças desde 1987."
  - "O FSRS modela a sua memória: para cada lance, estima a probabilidade de você se lembrar dele e se ajusta às suas respostas."
  - "No benchmark público de revisões do Anki, o FSRS prevê melhor que o SM-2 para quase todos os usuários."
  - "Esses dados vêm de cartões do Anki, não de lances de xadrez: por isso o Caïssio também testa o FSRS-6 em repertórios simulados."
  - "Num repertório de centenas de lances, o FSRS faz você revisar o que está prestes a esquecer, não o que o calendário manda."
translationKey: "fsrs-vs-sm-2"
---

Lembrar de um repertório de aberturas é lembrar de centenas de lances, e a maioria você só usa uma vez a cada três meses. A repetição espaçada resolve exatamente isso: você revisa um lance logo antes de esquecê-lo, nem cedo demais (tempo perdido) nem tarde demais (lance perdido). A questão toda é *quando* chega esse "logo antes". Dois algoritmos respondem de jeitos bem diferentes: o SM-2, o clássico, e o FSRS, o recém-chegado.

## SM-2: uma regra fixa desde 1987

O SM-2 foi criado por Piotr Woźniak para o SuperMemo em 1987 ([descrição original](https://super-memory.com/english/ol/sm2.htm)). A lógica dele cabe em poucas linhas:

- a primeira revisão vem depois de 1 dia, a segunda depois de 6;
- depois disso, cada intervalo é o anterior multiplicado por um "fator de facilidade" que começa em 2,5;
- o fator cai quando você tem dificuldade (nunca abaixo de 1,3), e o intervalo recomeça quando você erra.

É simples e robusto, o que explica a vida longa: o Anki usou o SM-2 como padrão por anos. Mas a regra é a mesma para todo mundo. O SM-2 não sabe se *você* esquece rápido ou devagar, e nunca diz qual a chance de você lembrar de um lance hoje: ele marca uma data, não uma probabilidade.

## FSRS: um modelo da sua memória

O FSRS (*Free Spaced Repetition Scheduler*) parte de um modelo da memória com três variáveis, definidas assim pelos autores ([ABC of FSRS](https://github.com/open-spaced-repetition/awesome-fsrs/wiki/ABC-of-FSRS), em inglês):

- **recuperabilidade**: a probabilidade de lembrar da informação num dado momento;
- **estabilidade**: o tempo, em dias, para essa probabilidade cair de 100% para 90%;
- **dificuldade**: o quanto é difícil aumentar a estabilidade a cada revisão.

Você escolhe uma **retenção desejada**, por exemplo 90%, e o FSRS agenda cada revisão para o momento em que a sua probabilidade de lembrar cai a esse nível. Os 21 parâmetros dele (no FSRS-6) podem depois ser ajustados ao seu próprio histórico: o algoritmo aprende como você esquece.

## O que o benchmark público mede

A equipe do Open Spaced Repetition publica um [benchmark aberto](https://github.com/open-spaced-repetition/srs-benchmark): cada algoritmo precisa prever, revisão por revisão, se o usuário vai lembrar, com base nos históricos reais de 9.999 usuários do Anki (quase 350 milhões de revisões avaliadas). Três medidas:

- **log loss**: a distância entre a probabilidade prevista e o resultado real (quanto menor, melhor);
- **RMSE (bins)**: o erro de calibração, ou seja, se "90% previsto" quer dizer mesmo 90% lembrado (quanto menor, melhor);
- **AUC**: o quanto ele separa bem os lances que você vai lembrar dos que vai esquecer (quanto maior, melhor; 0,5 é o acaso).

| Algoritmo | Log loss | RMSE (bins) | AUC |
|---|---|---|---|
| FSRS-6, parâmetros ajustados a cada usuário | 0,346 | 0,065 | 0,703 |
| FSRS-6, parâmetros padrão | 0,366 | 0,092 | 0,694 |
| SM-2 | 0,653 | 0,170 | 0,590 |

<p class="caption">Médias sobre os 9.999 usuários, calculadas por nós a partir dos arquivos de resultados publicados pelo benchmark (<code>FSRS-6-short</code>, <code>FSRS-6-default-short</code>, <code>SM2-short</code>), consultados em 3 de dezembro de 2026. A linha do FSRS-6 ajustado bate exatamente com o README do benchmark.</p>

Com os mesmos dados, o FSRS-6 ajustado prevê melhor que o SM-2 (log loss menor) para **99,6%** dos usuários. Mesmo com os parâmetros padrão, sem aprender nada sobre você, o FSRS-6 se sai melhor para **95,7%** deles. O número de 99,6% bate com o publicado por [Expertium](https://expertium.github.io/Benchmark.html), colaborador do projeto.

### Os limites da comparação

O SM-2 não foi feito para prever uma probabilidade. O benchmark coloca sobre ele um conversor de intervalo para probabilidade, e os autores reconhecem que nenhuma comparação entre FSRS e SM-2 é totalmente justa. O que o benchmark mede é a qualidade da previsão; o tempo economizado nas revisões é outra questão. A wiki do FSRS fala em "20–30% menos revisões para a mesma retenção", mas avisa que o número vem de simulações bem antigas e deve ser visto com cautela.

## E para as aberturas de xadrez?

Esses dados vêm de cartões do Anki (vocabulário, medicina, idiomas), não de lances de xadrez. Um repertório tem suas particularidades: os lances se encadeiam em variantes, algumas linhas aparecem nas suas partidas e outras nunca. Por isso o Caïssio usa o FSRS-6 e o testa com repertórios simulados: 60 linhas, cerca de 300 posições, 20 alunos virtuais ao longo de um ano.

Essas simulações mostram o preço de cada ponto de retenção, quando se repetem variantes inteiras:

| Retenção desejada | Lances de revisão por dia | Conhecimento médio do repertório |
|---|---|---|
| 85% | 10,6 | 94,1% |
| 90% | 13,4 | 95,4% |
| 95% | 20,5 | 96,7% |

<p class="caption">Fonte: simulação do agendador do Caïssio, 20 sementes × 365 dias, 10% dos dias sem treino (documentação do projeto, outubro de 2026).</p>

Passar de 90% para 95% custa mais de 50% de revisões a mais por 1,3 ponto de conhecimento. Daí o padrão do Caïssio: **90%**, ajustável de 80 a 99% nas configurações.

Na prática, no Caïssio:

- cada lance do seu repertório tem sua própria memória FSRS;
- a sessão diária agrupa os lances pendentes no mínimo de variantes, que você repete inteiras, como numa partida;
- depois de 640 revisões, o Caïssio propõe ajustar os parâmetros ao seu histórico, e só os adota se eles preverem suas revisões mais recentes melhor do que os parâmetros atuais;
- a tela de Estatísticas compara a sua retenção real nos últimos 30 dias com a retenção desejada.

## Resumindo

O SM-2 continua sendo uma regra boa e simples. O FSRS é um modelo: a cada momento ele estima a probabilidade de você lembrar de um lance, e se adapta à sua memória. Com dados públicos, ele prevê melhor que o SM-2 para quase todos os usuários. Para um repertório de algumas centenas de lances, é a diferença entre revisar o que o calendário manda e revisar o que você está mesmo prestes a esquecer.

As duas abordagens aparecem nos apps de aberturas: nosso comparativo [Melhores apps para aprender aberturas de xadrez](/pt-br/blog/apps-para-aprender-aberturas-de-xadrez/) mostra como cinco deles agendam as revisões.
