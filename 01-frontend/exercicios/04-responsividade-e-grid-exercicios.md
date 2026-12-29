![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Responsividade e Grid

Nesta ficha, pões as páginas de um canal de clips a funcionar em todas as larguras. Os exercícios 1 a 14 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-por-adaptar](../../exemplos/frontend/falhei-outra-vez-por-adaptar/README.md), fora do teu site, e põe as respostas escritas num `respostas.md` lá dentro. Para rever: o [guia do tema](../04-responsividade-e-grid.md) e o [laboratório](../laboratorios/04-responsividade-e-grid-laboratorio.md).

## O cenário

O Falhei Outra Vez é um canal inventado, com clips de coisas que correm mal. Quem fez as páginas só as viu num ecrã largo. Adapta-as mudando só o CSS: em nenhum exercício é preciso mexer no HTML.

Os exercícios 1 a 12 mudam o `estilos.css`, menos o 7 e o 10, que se respondem no `respostas.md`. A folha serve a página dos clips, `index.html`, e a dos diretos, `diretos.html`. Testa as páginas na barra de dispositivos.

## Nada sai do ecrã

### Exercício 1: O cartaz que não cabe

O cartaz amarelo da página dos clips tem 640 píxeis de largura e sai do ecrã de um telemóvel. Escreve uma regra que o resolva, e que sirva também para as outras imagens das duas páginas.

| Largura do ecrã | O cartaz |
| ---: | --- |
| 320 píxeis | 280 por 70 |
| 1280 píxeis | 640 por 160 |

Rever: [Uma imagem não pode ser mais larga do que a caixa](../04-responsividade-e-grid.md#uma-imagem-não-pode-ser-mais-larga-do-que-a-caixa).

### Exercício 2: O aviso que não encolhe

Na página dos diretos, o aviso amarelo tem 480 píxeis de largura em qualquer ecrã. Muda uma linha do CSS dele. A 1280 píxeis, continua com 480. A 320, cabe no ecrã, e a página deixa de mexer para o lado.

Rever: [Uma página, muitos ecrãs](../04-responsividade-e-grid.md#uma-página-muitos-ecrãs).

### Exercício 3: O grito

A página dos clips ainda mexe para o lado a 320 píxeis, por causa do título do último clip. Acrescenta uma linha ao CSS que resolva isto em todo o texto das duas páginas. As palavras que cabem na linha continuam inteiras.

Rever: [Um texto comprido não pode sair da caixa](../04-responsividade-e-grid.md#um-texto-comprido-não-pode-sair-da-caixa).

## As grelhas

### Exercício 4: Os três mais vistos

Os três clips mais vistos estão uns por baixo dos outros. Põe-nos em três colunas iguais, com `1rem` de espaço entre elas. A 1280 píxeis, cada uma fica com 349. Por agora, basta que funcione nessa largura.

Rever: [A Grid arruma em linhas e colunas](../04-responsividade-e-grid.md#a-grid-arruma-em-linhas-e-colunas).

### Exercício 5: O sushi e a conversa

Na página dos diretos, a caixa com a classe `direto` tem duas secções, o sushi e a conversa. Põe-nas lado a lado, com `1rem` de espaço, e a do sushi com o triplo da largura da outra. A 1280 píxeis, as secções ficam com 798 e 266, e o desenho do sushi com os seus 640. Também aqui, basta que funcione nessa largura.

Rever: [A Grid arruma em linhas e colunas](../04-responsividade-e-grid.md#a-grid-arruma-em-linhas-e-colunas).

### Exercício 6: A parede dos clips

Em "Os outros clips", o último estica até encher a linha toda. Passa a lista `clips` do Flexbox para uma grelha, em que cada clip tem pelo menos 16rem. Tira o CSS que só servia no Flexbox.

| Largura do ecrã | Clips por linha |
| ---: | ---: |
| 320 píxeis | 1 |
| 768 píxeis | 2 |
| 1280 píxeis | 4 |

Em todas as larguras, o clip dos gritos tem a largura dos outros.

Rever: [O minmax e o auto-fill escolhem o número de colunas](../04-responsividade-e-grid.md#o-minmax-e-o-auto-fill-escolhem-o-número-de-colunas).

### Exercício 7: Quantas colunas cabem

A página dos emblemas do canal, que não está na pasta, tem esta regra:

```css
.emblemas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
  gap: 1rem;
}
```

O elemento com esta classe pode ter as larguras seguintes. Para cada uma, diz no `respostas.md` quantas colunas há e com quantos píxeis fica cada coluna, arredondados às unidades.

**a)** 280 píxeis.

**b)** 500 píxeis.

**c)** 336 píxeis.

**d)** 1080 píxeis.

Rever: [O minmax e o auto-fill escolhem o número de colunas](../04-responsividade-e-grid.md#o-minmax-e-o-auto-fill-escolhem-o-número-de-colunas) e [As unidades: px e rem](../03-css-e-flexbox.md#as-unidades-px-e-rem).

### Exercício 8: O muro dos pensos

Na página dos diretos, os oito pensos passam a uma grelha, com `1rem` de espaço. O número de colunas muda sozinho com a largura, sem nenhuma media query:

| Largura do ecrã | Pensos por linha |
| ---: | ---: |
| 320 píxeis | 1 |
| 768 píxeis | 3 |
| 1280 píxeis | 5 |

Escolhe a largura mínima de cada penso, num número inteiro de `rem`. Num comentário por cima da regra, escreve a conta que mostra que ela serve a 768 e a 1280 píxeis.

Rever: [O minmax e o auto-fill escolhem o número de colunas](../04-responsividade-e-grid.md#o-minmax-e-o-auto-fill-escolhem-o-número-de-colunas).

<details>
<summary>Pista</summary>

A 768 píxeis, os pensos têm 728 para eles, e a 1280 têm 1080. Com uma largura mínima grande demais, cabem menos pensos do que os pedidos. Com uma pequena demais, cabem mais.

</details>

## As media queries

### Exercício 9: Os mais vistos no telemóvel

As três colunas do exercício 4 não servem num telemóvel. Muda o CSS para os três clips mais vistos só ficarem lado a lado a partir de 45rem. Abaixo disso, ficam uns por baixo dos outros.

| Largura do ecrã | Colunas |
| ---: | ---: |
| 320 píxeis | 1 |
| 719 píxeis | 1 |
| 720 píxeis | 3 |

Rever: [Uma media query muda a arrumação a partir de uma largura](../04-responsividade-e-grid.md#uma-media-query-muda-a-arrumação-a-partir-de-uma-largura).

### Exercício 10: Que regra vale em cada largura

A folha de outra página do canal acaba com estas três regras, por esta ordem:

```css
.recordes {
  display: grid;
  gap: 1rem;
}

@media (min-width: 36rem) {
  .recordes {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 60rem) {
  .recordes {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
```

Para cada largura do viewport, diz no `respostas.md` quantas colunas tem a lista.

**a)** 500 píxeis.

**b)** 576 píxeis.

**c)** 800 píxeis.

**d)** 1280 píxeis.

**e)** Na alínea d), as duas media queries valem. Explica qual das duas dá as colunas, e porquê.

Rever: [Uma media query muda a arrumação a partir de uma largura](../04-responsividade-e-grid.md#uma-media-query-muda-a-arrumação-a-partir-de-uma-largura) e [A ordem no ficheiro: a última regra ganha](../03-css-e-flexbox.md#a-ordem-no-ficheiro-a-última-regra-ganha).

### Exercício 11: Os dois anúncios

Na página dos clips, a caixa com a classe `anuncios` tem dois anúncios. Lado a lado, cada um tem de ter 20rem ou mais. Põe-nos lado a lado, com a mesma largura e `1rem` de espaço, a partir da largura em que os dois cabem.

Faz a conta do ponto de mudança e escreve-a num comentário por cima da media query. Testa essa largura e um píxel a menos.

Rever: [O ponto de mudança escolhe-se pelo conteúdo](../04-responsividade-e-grid.md#o-ponto-de-mudança-escolhe-se-pelo-conteúdo).

<details>
<summary>Pista</summary>

Volta à tabela da conta, no guia, e confirma cada linha dela no CSS desta página.

</details>

### Exercício 12: O direto no telemóvel

A 320 píxeis, a conversa do exercício 5 fica apertada ao lado do sushi. No telemóvel, passa para baixo dele. Nos ecrãs largos, fica como está.

O ponto de mudança escolhes tu, a olhar para a página. Num comentário por cima da media query, diz o que passa a caber na conversa a partir dessa largura. Testa a tua largura e um píxel a menos, e confirma no browser o que o comentário diz.

Rever: [O ponto de mudança escolhe-se pelo conteúdo](../04-responsividade-e-grid.md#o-ponto-de-mudança-escolhe-se-pelo-conteúdo).

### Exercício 13: A página do colega

Um colega fez a página dos bastidores, `bastidores.html`. A folha dela, `bastidores.css`, diz no início o que devia fazer. No browser, as miniaturas estão uma por linha em todas as larguras. As duas colunas aparecem no telemóvel e desaparecem no computador.

São dois erros, cada um numa linha. Corrige-os, até a página cumprir isto:

| Largura do ecrã | As miniaturas e o material | Miniaturas por linha |
| ---: | --- | ---: |
| 320 píxeis | Um por baixo do outro | 1 |
| 639 píxeis | Um por baixo do outro | 3 |
| 640 píxeis | Lado a lado | 2 |
| 1280 píxeis | Lado a lado | 3 |

Um dos erros não tem o triângulo amarelo no separador Styles. Escreve o relatório desse, em três linhas, num comentário no fim do `bastidores.css`:

```css
/* Caso: o que devia aparecer e o que apareceu, e em que largura.
   Causa: porque é que acontece.
   Mudei: a linha, antes e depois. */
```

Rever: [O minmax e o auto-fill escolhem o número de colunas](../04-responsividade-e-grid.md#o-minmax-e-o-auto-fill-escolhem-o-número-de-colunas) e [Uma media query muda a arrumação a partir de uma largura](../04-responsividade-e-grid.md#uma-media-query-muda-a-arrumação-a-partir-de-uma-largura).

## A página toda

### Exercício 14: O convidado da semana

A página `convidado.html` tem a sua folha, `convidado.css`, e no telemóvel foge para o lado. Corrige o `convidado.css` até se cumprirem estes casos:

- a 320, a 768 e a 1280 píxeis, a página não mexe para o lado;
- em todas as larguras, o desenho mantém a proporção;
- a 1280, o desenho tem 600 por 300 píxeis.

Por cima de cada regra ou linha que acrescentaste ou mudaste, escreve num comentário que causa ela corrige.

Rever: [A página testa-se em várias larguras, com o zoom e com o teclado](../04-responsividade-e-grid.md#a-página-testa-se-em-várias-larguras-com-o-zoom-e-com-o-teclado).

<details>
<summary>Pista</summary>

Depois de cada correção, volta a testar a 320 píxeis. A página pode continuar a mexer, por outra causa.

</details>

## Desafios

1. No muro dos pensos, troca o `auto-fill` por `auto-fit` e apaga cinco pensos do HTML, ficando com três. Compara as duas versões a 1280 píxeis e explica a diferença no `respostas.md`. No fim, volta a pôr os oito pensos e o `auto-fill`.
2. Abre a página dos clips a 1000 píxeis. Depois, nas definições do browser, aumenta o tamanho da letra para "Muito grande" e volta a olhar. Explica no `respostas.md` o que mudou na arrumação, e porque é que um ponto de mudança em `rem` ajuda quem precisa de letra maior. No fim, volta a pôr o tamanho da letra que tinhas.

## Critérios de conclusão

- A 320, a 768 e a 1280 píxeis, nenhuma das quatro páginas mexe para o lado, e as imagens mantêm a proporção.
- Os clips, os pensos e as miniaturas têm o número de colunas pedido em cada largura, e o último tem a largura dos outros.
- Os mais vistos, os anúncios e o direto ficam numa coluna no telemóvel e lado a lado nos ecrãs largos.
- Os comentários têm a conta dos pensos, a dos anúncios, a razão do ponto de mudança do direto e as causas da página do convidado.
- O `bastidores.css` acaba com o relatório de um erro, em três linhas.
- O `respostas.md` tem as respostas dos exercícios 7 e 10.
- Entregas a pasta do canal, com as páginas, as folhas de estilos e o `respostas.md`, como o professor indicar.

![Rodapé](../../imagens/rodape.png)
