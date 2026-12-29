![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: CSS e Flexbox

Nesta ficha, dás aspeto às páginas de um canal de clips, com uma folha de estilos tua. Os exercícios 1 a 27 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-sem-css](../../exemplos/frontend/falhei-outra-vez-sem-css/README.md), fora do teu site, e põe as respostas escritas num `respostas.md` lá dentro. Para rever: o [guia do tema](../03-css-e-flexbox.md) e o [laboratório](../laboratorios/03-css-e-flexbox-laboratorio.md).

## O cenário

O canal chama-se Falhei Outra Vez e mostra clips de coisas que correm mal. É inventado. As páginas dos clips, `index.html`, e dos diretos, `diretos.html`, só têm HTML. Vais construindo o `estilos.css` delas de exercício para exercício. Só mudas o HTML quando o exercício o diz.

As cores do canal são estas:

| Cor | Código | Onde |
| --- | --- | --- |
| Verde-água | `#bfe9da` | O fundo das páginas |
| Tinta | `#20263a` | O texto e o cabeçalho |
| Amarelo | `#ffe27a` | Os avisos e o foco no cabeçalho |
| Vermelho | `#c81f2d` | Os selos |
| Vermelho-escuro | `#9c1420` | As ligações do texto |

## As regras e os seletores

### Exercício 1: As partes de uma regra

Responde no `respostas.md`.

**a)** Diz qual é o seletor e quais são as propriedades e os valores desta regra:

```css
.clips h3 {
  color: #20263a;
  font-size: 1.125rem;
}
```

**b)** Esta regra devia pôr o texto do rodapé ao centro e cinzento, mas não faz nada disso. Encontra os dois erros e escreve a regra corrigida:

```css
footer {
  text-align center;
  color: #55555;
}
```

Rever: [Uma regra de CSS: seletor, propriedade e valor](../03-css-e-flexbox.md#uma-regra-de-css-seletor-propriedade-e-valor) e [As cores](../03-css-e-flexbox.md#as-cores).

### Exercício 2: A primeira regra

Cria o `estilos.css`, com o fundo e a cor do texto do canal, e liga-lhe as duas páginas. Quando acabares, a página dos clips e a dos diretos têm as mesmas cores.

Rever: [A folha de estilos externa](../03-css-e-flexbox.md#a-folha-de-estilos-externa) e [As cores](../03-css-e-flexbox.md#as-cores).

### Exercício 3: Que elementos apanha cada seletor

Este é um pedaço do HTML de outra página do canal:

```html
<header>
  <p class="nome">Falhei Outra Vez</p>
  <nav>
    <a href="index.html">Clips</a>
    <a href="diretos.html">Diretos</a>
  </nav>
</header>
<main>
  <h1>A pior semana de sempre</h1>
  <p class="destaque">Três clips, três pensos.</p>
  <p>O quarto clip não se vê, porque a câmara também caiu.</p>
  <p>Mais desastres na <a href="bastidores.html">página dos bastidores</a>.</p>
</main>
```

Para cada seletor, diz no `respostas.md` quantos elementos apanha e quais são:

**a)** `p`

**b)** `.destaque`

**c)** `nav a`

**d)** `main a`

**e)** `header p`

Rever: [O seletor de classe](../03-css-e-flexbox.md#o-seletor-de-classe) e [O seletor descendente](../03-css-e-flexbox.md#o-seletor-descendente).

### Exercício 4: Só a lista dos clips

A página dos clips tem três listas: o menu, os clips e a lista "Antes de comentares". Tira as bolinhas e o recuo à lista dos clips, e só a essa. Para isso, dá-lhe uma classe no HTML, com o nome `clips`. As outras duas listas ficam como estavam.

Rever: [O seletor de classe](../03-css-e-flexbox.md#o-seletor-de-classe).

### Exercício 5: As ligações do cabeçalho

O cabeçalho das duas páginas passa a ter o fundo da cor da tinta. As ligações do menu ficam brancas, e as do conteúdo e do rodapé não mudam. Não acrescentes classes ao HTML.

Rever: [O seletor descendente](../03-css-e-flexbox.md#o-seletor-descendente) e [A herança](../03-css-e-flexbox.md#a-herança).

### Exercício 6: Que regra ganha

Em cada alínea, diz no `respostas.md` de que cor fica o texto e qual é a razão. A razão pode ser a ordem no ficheiro, a especificidade, a herança ou uma regra do browser. Usa o HTML do exercício 3.

**a)** De que cor ficam os parágrafos do `main`?

```css
p {
  color: #222222;
}

p {
  color: #444444;
}
```

**b)** De que cor fica o parágrafo "Três clips, três pensos."?

```css
.destaque {
  color: #c81f2d;
}

p {
  color: #222222;
}
```

**c)** Com esta única regra, de que cor fica o parágrafo do quarto clip? E a ligação "página dos bastidores"?

```css
main {
  color: #333333;
}
```

Rever: [A herança](../03-css-e-flexbox.md#a-herança), [A ordem no ficheiro: a última regra ganha](../03-css-e-flexbox.md#a-ordem-no-ficheiro-a-última-regra-ganha) e [A especificidade: o seletor mais preciso ganha](../03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

### Exercício 7: As ligações do texto

As ligações das duas páginas ficam na cor da tinta, com duas exceções. As do cabeçalho continuam brancas, e as do conteúdo principal passam para o vermelho-escuro. No `estilos.css`, a regra de todas as ligações, com o seletor `a`, fica por baixo das outras duas.

Rever: [A especificidade: o seletor mais preciso ganha](../03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

## O texto e as cores com nome

### Exercício 8: rem em píxeis

Responde no `respostas.md`. O título de um clip tem `font-size: 1.125rem`, o rodapé tem `font-size: 0.875rem`, e o espaço entre os clips é `gap: 1.5rem`.

**a)** Quantos píxeis tem cada um, com a letra do browser a 16 píxeis?

**b)** Uma pessoa que vê mal aumenta a letra do browser para 20 píxeis. Quantos píxeis passa a ter cada um?

**c)** Noutra página, o texto tem `font-size: 1.25rem` e o título tem `font-size: 22px`. Com a letra do browser a 20 píxeis, qual fica maior, o texto ou o título? Porquê?

Rever: [As unidades: px e rem](../03-css-e-flexbox.md#as-unidades-px-e-rem).

### Exercício 9: A letra do canal

Dá às duas páginas estas letras e estes tamanhos. Escreve os tamanhos em `rem`.

| O quê | Letra | Tamanho | Mais |
| --- | --- | --- | --- |
| O texto todo | `"Trebuchet MS", "Segoe UI", sans-serif` | O do browser | Linhas com 1,45 vezes o tamanho da letra |
| Os `h1` | `Impact, Haettenschweiler, sans-serif` | 56 píxeis | Sem negrito |
| Os `h2` | A mesma dos `h1` | 28 píxeis | Sem negrito |
| Os `h3` | A do texto | 18 píxeis | |
| O rodapé | A do texto | 14 píxeis | |

Rever: [O tipo de letra e o tamanho do texto](../03-css-e-flexbox.md#o-tipo-de-letra-e-o-tamanho-do-texto) e [As unidades: px e rem](../03-css-e-flexbox.md#as-unidades-px-e-rem).

### Exercício 10: As cores com nome

Escreve as cinco cores do canal em variáveis de CSS e usa-as nas regras que já tens. A página fica igual. Para confirmares, muda o valor da cor da tinta para `#5b1f6b`: o texto e o cabeçalho mudam ao mesmo tempo. Volta a pôr a cor que estava.

A partir daqui, usa sempre as variáveis nas regras novas. O branco pode ficar escrito.

Rever: [As variáveis de CSS](../03-css-e-flexbox.md#as-variáveis-de-css).

## As caixas

### Exercício 11: A largura de um cartaz

Um cartaz do canal é uma caixa com esta regra:

```css
.cartaz {
  width: 400px;
  padding: 20px;
  border: 5px solid #20263a;
  margin: 30px;
}
```

Responde no `respostas.md`.

**a)** Que largura ocupa a caixa no ecrã, da borda esquerda à borda direita, sem o `box-sizing`?

**b)** E com `box-sizing: border-box`?

**c)** E quanto espaço ocupa a caixa na linha, contando também a margem, sem o `box-sizing`?

Rever: [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa) e [A largura de uma caixa e o box-sizing](../03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing).

### Exercício 12: A caixa do aviso

Na página dos diretos, o elemento com a classe `aviso` passa a ser uma caixa amarela. Tem uma borda de 4 píxeis, da cor da tinta, e 1rem de espaço interior. Deixa ficar as margens que o browser dá aos textos: por isso, por cima e por baixo vê-se mais do que 1rem.

Rever: [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa) e [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos).

### Exercício 13: A página que foge para o lado

Um colega fez a página dos recordes, `recordes.html`, com a folha `recordes.css`. A página mexe para o lado em todas as larguras. Encontra no inspetor a caixa que sai, e corrige o problema no `recordes.css` com uma só regra, que sirva para todas as caixas da página. As regras que lá estão não mudam.

Rever: [A largura de uma caixa e o box-sizing](../03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing).

### Exercício 14: A largura do conteúdo e a do aviso

**a)** Nas duas páginas, o conteúdo principal fica ao centro e não passa de 70rem de largura. Tem 1.5rem de espaço interior, em cima e em baixo, e 1.25rem dos lados.

**b)** O aviso não passa de 30rem de largura, e fica com os cantos um pouco redondos.

Nos 70rem e nos 30rem já entram o espaço interior e a borda. Põe o browser no ecrã todo, com as ferramentas encostadas em baixo, e passa o rato pelo `main` no Elements. A caixa dele tem 1120 píxeis de largura, e a do aviso tem 480. Uma só regra, no princípio do `estilos.css`, trata dessa conta em todas as caixas, também nas dos exercícios seguintes.

Rever: [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa), [A largura de uma caixa e o box-sizing](../03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing) e [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos).

## O Flexbox

### Exercício 15: O menu numa linha

Nas duas páginas, as ligações do menu ficam lado a lado, com 1.25rem de espaço entre elas. A lista não tem bolinhas, recuo nem margem.

Rever: [O Flexbox põe os filhos lado a lado](../03-css-e-flexbox.md#o-flexbox-põe-os-filhos-lado-a-lado).

### Exercício 16: O rodapé ao centro

No rodapé das duas páginas, o texto e a ligação ficam juntos, ao centro, na mesma linha. Há 1.5rem entre os dois, e estão alinhados pelo meio da altura.

Rever: [O espaço entre os itens e o alinhamento](../03-css-e-flexbox.md#o-espaço-entre-os-itens-e-o-alinhamento).

### Exercício 17: O cabeçalho

Arruma o cabeçalho das duas páginas assim:

- o penso à esquerda e o menu à direita, alinhados pelo meio da altura;
- 1rem de espaço interior, em cima e em baixo, e 1.25rem dos lados;
- nenhum espaço entre o cabeçalho e os lados da janela.

O rodapé ganha também 1.25rem de espaço interior, só dos lados. Num comentário por cima da regra `header`, escreve o contraste que o browser mede entre o branco das ligações e o fundo.

Rever: [O espaço entre os itens e o alinhamento](../03-css-e-flexbox.md#o-espaço-entre-os-itens-e-o-alinhamento), [O browser já tem estilos](../03-css-e-flexbox.md#o-browser-já-tem-estilos) e [O contraste entre o texto e o fundo](../03-css-e-flexbox.md#o-contraste-entre-o-texto-e-o-fundo).

<details>
<summary>Pista</summary>

Para o espaço à volta do cabeçalho, procura no separador Styles que elemento tem uma margem que vem dos estilos do browser.

</details>

### Exercício 18: A parede dos clips

Os clips ficam lado a lado e passam à linha seguinte quando não cabem. Cada um parte de 20rem, a largura das miniaturas, e cresce até encher a linha. Entre eles há 1rem. As miniaturas não crescem, e sobra espaço à direita delas.

| Janela | Clips por linha |
| --- | --- |
| Larga, com o browser no ecrã todo | 3, e depois 2 |
| A mais estreita que o browser deixar | 1 |

Rever: [Os itens que passam à linha seguinte e crescem](../03-css-e-flexbox.md#os-itens-que-passam-à-linha-seguinte-e-crescem).

### Exercício 19: Os próximos diretos

Na página dos diretos, cada direto passa a ser um cartão branco. Tem uma borda da cor da tinta e espaço interior. O título dele leva a letra dos `h1`, sem negrito, com 24 píxeis, escritos em `rem`. A lista fica sem bolinhas nem recuo, com 1rem entre os cartões.

- Numa janela larga, com o browser no ecrã todo, os três cartões ficam na mesma linha, com o mesmo tamanho.
- Na janela mais estreita que o browser deixar, ficam um por baixo do outro, cada um com a largura toda.
- Em nenhuma largura a página mexe para o lado.

A largura de partida escolhes tu. Num comentário, escreve qual é e a conta que mostra que ela serve nas duas janelas.

Rever: [Os itens que passam à linha seguinte e crescem](../03-css-e-flexbox.md#os-itens-que-passam-à-linha-seguinte-e-crescem), [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos) e [O tipo de letra e o tamanho do texto](../03-css-e-flexbox.md#o-tipo-de-letra-e-o-tamanho-do-texto).

<details>
<summary>Pista</summary>

A janela mais estreita tem perto de 500 píxeis. Experimenta valores no separador Styles e vê quando é que um cartão salta para baixo.

</details>

## O position

### Exercício 20: Que position para cada caso

Para cada caso, diz no `respostas.md` que valor do `position` usavas e a partir de onde contam as distâncias:

**a)** uma ligação "Voltar ao topo" que está sempre no canto de baixo da janela, mesmo quando se desce a página;

**b)** o número de visualizações, por cima do canto de uma miniatura;

**c)** um título que fica 5 píxeis abaixo do sítio dele, sem o que está à volta mexer;

**d)** um menu que está a meio da página e fica preso ao topo da janela quando lá chega.

**e)** Na alínea c), o título leva `top: 5px` ou `bottom: 5px`? Porquê?

Rever: [Parte 7: Tirar uma caixa do sítio com o position](../03-css-e-flexbox.md#parte-7-tirar-uma-caixa-do-sítio-com-o-position).

### Exercício 21: O rodapé preso

Enquanto a página dos clips não chega ao fim, o rodapé fica preso ao fundo da janela, com a ligação "Voltar ao topo" à vista. No fim da página, está no lugar dele e não tapa nada. Dá-lhe também o fundo das páginas, para o texto não se misturar com o que passa por trás.

Rever: [O position sticky e o fixed prendem uma caixa à janela](../03-css-e-flexbox.md#o-position-sticky-e-o-fixed-prendem-uma-caixa-à-janela).

### Exercício 22: O selo do clip novo

O clip do telemóvel saiu hoje. No `index.html`, acrescenta esta linha dentro do `<li>` dele, antes da imagem:

```html
<strong class="novo">Novo</strong>
```

O selo fica por cima da miniatura, no canto de cima, à esquerda, a 0.5rem do topo e da esquerda dela. Tem o fundo vermelho, o texto branco e um pouco de espaço interior.

Rever: [O position absolute e a caixa de referência](../03-css-e-flexbox.md#o-position-absolute-e-a-caixa-de-referência).

### Exercício 23: O direto adiado

O sushi foi adiado. No `diretos.html`, acrescenta esta linha no fim do primeiro cartão, antes do `</li>`:

```html
<strong class="adiado">Adiado</strong>
```

- No cartão, o selo fica em baixo, à esquerda, a 1rem de cada uma dessas bordas.
- O fundo dele tem um contraste de 4,5 ou mais com o texto que leva.
- Em nenhuma largura da janela tapa o texto do cartão.
- Os três cartões continuam a arrumar-se como no exercício 19.

Testa numa janela larga e na mais estreita que o browser deixar.

Rever: [O position absolute e a caixa de referência](../03-css-e-flexbox.md#o-position-absolute-e-a-caixa-de-referência) e [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa).

### Exercício 24: O cabeçalho preso

O cabeçalho fica preso ao topo da janela, para o menu estar sempre à mão quando se desce a página dos clips. Nada passa por cima dele, nem o selo do clip novo.

Rever: [O position sticky e o fixed prendem uma caixa à janela](../03-css-e-flexbox.md#o-position-sticky-e-o-fixed-prendem-uma-caixa-à-janela) e [O z-index decide que caixa fica à frente](../03-css-e-flexbox.md#o-z-index-decide-que-caixa-fica-à-frente).

## Os estados

### Exercício 25: O rato e o foco

Em todas as ligações das duas páginas:

- com o rato por cima, o sublinhado do texto fica com 3 píxeis de grossura;
- com o foco do teclado, a ligação ganha uma moldura de 3 píxeis, da cor da tinta, que não encosta às letras da ligação.

Rever: [As pseudo-classes :hover e :focus-visible](../03-css-e-flexbox.md#as-pseudo-classes-hover-e-focus-visible).

### Exercício 26: O foco no cabeçalho

Percorre a página com a tecla Tab. No cabeçalho, a moldura do exercício 25 não se vê. Escreve uma regra nova, sem mudares a que já tens:

- a moldura das ligações do cabeçalho é amarela;
- a das outras ligações continua da cor da tinta;
- a regra nova fica acima da do exercício 25 no ficheiro, e ganha na mesma.

Num comentário por cima dela, explica porque ganha, se não é a última.

Rever: [O foco tem de se ver](../03-css-e-flexbox.md#o-foco-tem-de-se-ver) e [A especificidade: o seletor mais preciso ganha](../03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

## A folha do colega

### Exercício 27: Os recordes que não ficam vermelhos

O `recordes.css` diz no início o que devia fazer, e ainda falha em duas coisas. O título não tem o tamanho pedido, e os recordes batidos esta semana não estão a vermelho. São dois erros, cada um numa linha. Corrige-os sem trocares as regras de sítio e sem usares `!important`.

Só um deles tem o triângulo amarelo no separador Styles. Do outro, escreve o relatório em três linhas, num comentário no fim do `recordes.css`:

```css
/* Caso: o que devia aparecer e o que apareceu.
   Causa: porque é que acontece.
   Mudei: a linha, antes e depois. */
```

Rever: [O inspetor mostra a regra que ganhou](../03-css-e-flexbox.md#o-inspetor-mostra-a-regra-que-ganhou) e [A especificidade: o seletor mais preciso ganha](../03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

## Desafios

1. Um colega quer juntar esta folha ao canal. Diz no `respostas.md` que dois problemas de acessibilidade ela cria e como os corrigias:

   ```css
   a {
     text-decoration: none;
   }

   a:focus {
     outline: none;
   }
   ```

2. Quando o rato passa por cima de um cartão dos diretos, a borda do cartão muda de cor. Escolhe uma cor com 3 ou mais de contraste com o fundo da página, medido no Contrast Checker do fim do guia. Para uma borda, 3 chega.

## Critérios de conclusão

- As duas páginas do canal têm o aspeto todo no `estilos.css`, com as cores em variáveis.
- O HTML só ganhou os dois `link`, a classe `clips` e os dois selos.
- O cabeçalho, o rodapé, os clips e os diretos ficam como os exercícios pedem, numa janela larga e na mais estreita.
- Nenhuma das três páginas mexe para o lado.
- O cabeçalho e o rodapé continuam à vista quando se desce a página, e nada passa por cima deles.
- Os selos ficam nos cantos pedidos, e o do direto adiado não tapa o texto.
- O foco vê-se em todas as ligações. Se o rodapé preso tapar uma, desce a página.
- O `estilos.css` tem os três comentários pedidos: o contraste do cabeçalho, a conta da largura dos cartões e a razão da regra do foco.
- O `recordes.css` está corrigido e acaba com o relatório de um erro, em três linhas.
- O `respostas.md` tem as respostas dos exercícios 1, 3, 6, 8, 11 e 20, com o número do exercício e a letra da alínea.
- A pasta do canal, com as páginas, as duas folhas de estilos e o `respostas.md`, é o que entregas, como o professor indicar.

![Rodapé](../../imagens/rodape.png)
