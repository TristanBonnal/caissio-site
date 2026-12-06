---
title: "Nome da abertura de xadrez: ache pelos lances"
description: "Cole lances, um PGN ou uma FEN: o nome da abertura e o código ECO pela lista do lichess, a posição e a página da abertura."
name: "O nome da abertura"
summary: "Cole lances, um PGN ou uma FEN para ver o nome da abertura, o código ECO e a posição a que a linha chega."
date: "2026-12-06"
faq:
  - q: "O que é um código ECO?"
    a: "Uma letra e dois algarismos, de A00 a E99, que a Enciclopédia de Aberturas de Xadrez dá a cada família de aberturas. B12 é a Caro-Kann Avanço; C60, a Ruy López. Bancos de dados e sites de jogo usam esses códigos para agrupar partidas, então o código ajuda você a achar mais partidas na mesma linha."
  - q: "Por que minha partida recebe um nome mais curto do que eu esperava?"
    a: "A ferramenta dá o nome da última posição da sua linha que tem nome na lista. Quando a partida sai da teoria conhecida, fica com o nome da última posição nomeada. Se o adversário saiu do livro no lance 5, o nome para ali."
  - q: "Ela reconhece transposições?"
    a: "Sim. Os nomes pertencem às posições, não à ordem dos lances: uma linha que chega ao Gambito da Dama Recusado por 1.Cf3 d5 2.c4 e6 3.d4 recebe o mesmo nome de uma que começou com 1.d4."
  - q: "O que eu colo é enviado para algum lugar?"
    a: "Não. A lista de aberturas é baixada uma vez, e depois seus lances são lidos e procurados no seu navegador. Nada do que você digita sai do seu aparelho."
---

## De onde vêm os nomes

Os nomes e os códigos vêm da lista de aberturas que o lichess publica sob licença livre (CC0), a mesma que o app Caïssio usa. São cerca de 3.900 posições com nome, cada uma com seu código ECO e seu nome usual em inglês. Quando o Caïssio traduz um nome, como faz com as linhas dos seus repertórios prontos, você também vê o nome em português.

Um nome pertence a uma posição, não a uma sequência de lances. A ferramenta repete sua linha lance a lance e guarda a última posição que tem nome. É por isso que uma transposição recebe o nome certo, e que uma partida longa recebe o nome do ponto em que saiu da lista.

## O que você pode colar

- **Lances**: "1.e4 c6 2.d4 d5 3.e5", com ou sem números. Nesta página, a ferramenta lê primeiro as letras em português (R, D, T, B, C) e depois as em inglês: "Cf3" e "Nf3" funcionam.
- **Um PGN**: copie do lichess, do chess.com ou do seu banco de dados. Cabeçalhos, comentários, variantes e sinais como "!?" são ignorados; só a linha principal é lida.
- **Uma FEN**: uma única posição. A ferramenta dá o nome se ela estiver na lista, sem precisar dos lances que levaram até ali.

Se um lance não puder ser jogado, a ferramenta diz qual, com o número e o lado que joga, e mantém seu texto como você digitou para que você corrija.

## Do nome à linha

Dar nome à abertura é o primeiro passo para analisar uma partida: quando você sabe onde deixou sua preparação, sabe qual linha revisar. Nosso guia sobre [como analisar suas partidas de xadrez](/pt-br/blog/como-analisar-suas-partidas-de-xadrez/) explica o que vem depois.

Quando sua linha faz parte de um dos doze repertórios prontos do Caïssio, a ferramenta leva à página da abertura: os planos, as posições-chave e o erro mais comum naquele ponto. Costuma ser o caminho mais curto para entender por que tudo desandou no lance 12.
