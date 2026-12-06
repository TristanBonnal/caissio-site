---
title: "Calculadora de Elo FIDE: variação e performance"
description: "Informe seu rating, seu coeficiente K e suas partidas: a pontuação esperada, sua variação de Elo e sua performance, pelas tabelas da FIDE."
name: "Calculadora de Elo"
summary: "Informe seu rating, seu coeficiente K e seus resultados para ver sua variação de Elo e sua performance, pelas tabelas da FIDE."
date: "2026-12-06"
faq:
  - q: "Por que meu resultado não bate com outra calculadora?"
    a: "Muitas calculadoras usam a fórmula logística, 1 / (1 + 10^(-D/400)). A FIDE usa a própria tabela de pontuações esperadas, arredondadas ao centésimo, e arredonda a variação uma única vez por período. A diferença é pequena, mas esta calculadora dá os números da FIDE."
  - q: "Serve para meu rating do lichess ou do chess.com?"
    a: "Não exatamente. O lichess usa Glicko-2 e o chess.com uma variante do Glicko, em que a variação depende também de quanto o sistema tem certeza do seu rating. Esta calculadora segue só o regulamento da FIDE."
  - q: "Qual coeficiente K escolher?"
    a: "K = 40 até completar 30 partidas válidas, e até o fim do ano em que você faz 18 enquanto estiver abaixo de 2300. K = 20 abaixo de 2400. K = 10 assim que seu rating publicado chegou a 2400, para sempre. O botão \"Achar meu K\" aplica essas regras para você."
  - q: "O que a performance me diz?"
    a: "O rating com o qual sua pontuação seria exatamente a esperada: a média dos adversários mais a diferença que corresponde ao seu percentual. Num único torneio ela varia muito: é uma foto, não um rating."
---

## O método da FIDE, passo a passo

Esta calculadora segue o regulamento de rating da FIDE em vigor desde 1º de março de 2024, com a alteração que vale desde 1º de outubro de 2025. Ela usa as tabelas do regulamento, não uma fórmula aproximada.

1. **Pontuação esperada.** Em cada partida, a diferença de rating entre você e o adversário dá sua pontuação esperada, lida na tabela 8.1.2: 0,50 entre iguais, 0,64 para quem tem 100 pontos a mais, 0,76 com 200.
2. **A regra dos 400 pontos.** Para quem tem menos de 2650, uma diferença de mais de 400 pontos conta como 400. Desde outubro de 2025, quem tem 2650 ou mais usa a diferença real.
3. **Variação por partida.** Seu resultado (1, ½ ou 0) menos sua pontuação esperada: +0,36 por vencer alguém com 100 pontos a menos.
4. **Coeficiente K.** A soma dessas diferenças é multiplicada por K: 40, 20 ou 10, conforme o seu caso. Se K vezes o número de partidas passar de 700, K vira o maior número inteiro que mantém o produto em 700 ou menos.
5. **Arredondamento.** A variação total é arredondada uma única vez, para o inteiro mais próximo, e 0,5 é arredondado para longe do zero.

Uma vitória contra um adversário com o mesmo rating e K = 20: 1 − 0,50 = 0,50, vezes 20, ou seja +10.

## A performance

Sua performance é a média de rating dos adversários mais a diferença que a tabela 8.1.1 dá para o seu percentual. Três partidas contra jogadores de 1800 com 1,5 ponto: 50 %, diferença 0, performance 1800. Fazer 75 % soma 193 pontos.

## O que a calculadora não faz

Ela não calcula o rating de rápidas nem de blitz, que têm regulamento próprio, nem um primeiro rating, que segue outras regras. Os adversários precisam ter rating, de 1400, o mínimo da FIDE, até 3000.

O regulamento da FIDE muda de tempos em tempos. Esta página indica a edição que segue, e verificamos todo ano se saiu uma nova.
