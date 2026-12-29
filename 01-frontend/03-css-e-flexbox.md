![Cabeçalho](../imagens/cabecalho.png)

# CSS e Flexbox

Neste guia aprendes a dar aspeto às tuas páginas com CSS, sem mudar o que o HTML diz. Vês como se escreve uma regra, como se escolhem os elementos e qual ganha quando duas regras discordam. Depois arrumas caixas lado a lado com o Flexbox e pões uma caixa num sítio exato com o `position`. No exemplo, uma página sobre os mobs do Minecraft, as criaturas do jogo, ganha céu, terra e cartões.

Usa o que viste nos guias anteriores. Rever: [Três linguagens, três trabalhos](01-web-e-planeamento.md#três-linguagens-três-trabalhos), [As ferramentas do programador](01-web-e-planeamento.md#as-ferramentas-do-programador) e [Atributos](02-html-e-semantica.md#atributos). Para praticar: [laboratório](laboratorios/03-css-e-flexbox-laboratorio.md) e [ficha de exercícios](exercicios/03-css-e-flexbox-exercicios.md).

## Neste guia

1. [Parte 1: Uma folha de estilos](#parte-1-uma-folha-de-estilos)
2. [Parte 2: Escolher os elementos](#parte-2-escolher-os-elementos)
3. [Parte 3: Quando duas regras discordam](#parte-3-quando-duas-regras-discordam)
4. [Parte 4: Texto, cor e unidades](#parte-4-texto-cor-e-unidades)
5. [Parte 5: Cada elemento é uma caixa](#parte-5-cada-elemento-é-uma-caixa)
6. [Parte 6: Arrumar com o Flexbox](#parte-6-arrumar-com-o-flexbox)
7. [Parte 7: Tirar uma caixa do sítio com o position](#parte-7-tirar-uma-caixa-do-sítio-com-o-position)
8. [Parte 8: Estados e acessibilidade](#parte-8-estados-e-acessibilidade)
9. [Exemplo guiado: o Sobrevive à Noite com CSS](#exemplo-guiado-o-sobrevive-à-noite-com-css)

## Parte 1: Uma folha de estilos

### Uma regra de CSS: seletor, propriedade e valor

O Sobrevive à Noite diz que mobs podes encontrar na primeira noite de um mundo de Minecraft. Só com HTML, é texto preto em fundo branco, igual a qualquer outra página. Para pôr a terra do jogo no fundo, escreve-se uma **regra** de CSS:

```css
body {
  background-color: #7a5230;
}
```

A regra diz "no `body`, a cor do fundo é `#7a5230`", um castanho. O **seletor**, antes das chavetas, diz a que elementos a regra se aplica. Entre as chavetas vêm as declarações. Cada declaração tem uma propriedade, o que se muda, e um valor, como fica. Aqui, a propriedade é `background-color`, a cor do fundo, e o valor é `#7a5230`.

Uma regra pode ter várias declarações, uma por linha, e um comentário entre `/*` e `*/`, que o browser ignora:

```css
/* A terra do jogo, com o texto a branco. */
body {
  color: #ffffff;
  background-color: #7a5230;
}
```

A forma tem de ser exata. Depois da propriedade vêm dois pontos, e cada declaração acaba num ponto e vírgula. As chavetas abrem-se e fecham-se sempre aos pares. Quando alguma coisa falha, a página não mostra erro nenhum: o browser ignora o que não percebe e continua.

| O que escreveste | O que o browser faz |
| --- | --- |
| `colour: #ffffff;` | Não conhece a propriedade, e ignora essa declaração |
| `color: branco;` | Não percebe o valor, porque os nomes das cores são em inglês, e ignora essa declaração |
| `color: #ffffff` sem o `;`, com outra declaração por baixo | Lê as duas como uma só, e perdes também a que está certa. É o erro que mais engana |

### A folha de estilos externa

As regras escrevem-se num ficheiro só delas, com a extensão `.css`: a folha de estilos. Nas aulas chama-se `estilos.css` e fica na pasta do site, ao lado das páginas. Cada página liga-se à folha com um elemento `link`, dentro do `head`, a seguir ao `title`:

```html
<link rel="stylesheet" href="estilos.css">
```

O `rel="stylesheet"` diz que o ficheiro é uma folha de estilos, e o `href` é o caminho para ele, como o de uma ligação. O `link` é um elemento vazio, como o `img`, sem etiqueta de fecho.

Neste tema, o Sobrevive à Noite tem duas páginas, e as duas ligam-se ao mesmo `estilos.css`. Mudar a cor do fundo nesse ficheiro muda-a nas duas de uma vez.

O erro típico é ligar a folha só na página inicial. A outra página abre sem aspeto nenhum, porque cada página precisa do seu `link`.

<details>
<summary>Para ires mais longe: o CSS dentro do HTML</summary>

O CSS também se pode escrever dentro de uma página, num elemento `style` dentro do `head`, ou no atributo `style` de um elemento, como `<h1 style="color: #7a5230">`. Vais encontrar as duas formas em código de outras pessoas. Têm um problema: o estilo fica preso àquela página ou àquele elemento, e para mudar o site inteiro tens de procurar em todos os ficheiros. Nas aulas, o CSS vai sempre na folha de estilos externa.

</details>

### O browser já tem estilos

Sem nenhuma folha de estilos, um `h1` já aparece grande e a negrito, e uma ligação aparece azul e sublinhada. Uma lista tem bolinhas e um recuo à esquerda. Ninguém escreveu isso na página.

Cada browser tem uma folha de estilos dele, com o aspeto de partida de cada elemento. São os **estilos do browser**. As tuas regras juntam-se a eles e mudam só o que disserem. Quando uma regra tua e uma do browser dão valores diferentes à mesma propriedade, ganha sempre a tua.

Alguns estilos do browser vão incomodar-te:

| Elemento | O que o browser lhe dá | Como se tira |
| --- | --- | --- |
| `body` | Uma margem de 8 píxeis à volta | `margin: 0;` |
| `p`, `h1`, `h2` e `h3` | Uma margem em cima e em baixo | `margin: 0;` |
| `ul` e `ol` | Uma margem em cima e em baixo, um recuo à esquerda e as bolinhas ou os números | `margin: 0;`, `padding: 0;` e `list-style: none;` |

Quando aparece um espaço que não escreveste, a causa costuma estar aqui. A faixa branca à volta da página é a margem do `body`, e quem a deu foi o browser.

## Parte 2: Escolher os elementos

### O seletor de elemento

O seletor mais simples é o nome de um elemento, como o `body` da secção anterior. Aplica-se a todos os elementos desse tipo, em todas as páginas que usam a folha de estilos.

Para dar as mesmas declarações a vários tipos de elementos, separam-se os seletores com vírgulas, um por linha:

```css
h2,
h3 {
  margin: 0;
  line-height: 1.2;
}
```

Esta regra tira a margem a todos os `h2` e a todos os `h3`, e aproxima-lhes as linhas.

Um seletor de elemento apanha sempre mais do que estás a ver. Uma regra para o `p`, escrita a pensar nas dicas dos mobs, muda também os parágrafos do cabeçalho e do rodapé.

### O seletor de classe

O Sobrevive à Noite tem três listas: o menu, os mobs e os passos antes de escurecer. Os mobs vão ser cartões, e as outras listas não. Um seletor `ul` apanhava também o menu. É preciso dar um nome à lista dos mobs.

Esse nome é uma **classe**, que se escreve no HTML com o atributo `class`:

```html
<ul class="cartoes">
```

No CSS, o seletor de classe é o nome da classe com um ponto à frente:

```css
.cartoes {
  padding: 0;
  list-style: none;
}
```

A regra aplica-se a todos os elementos com a classe `cartoes`, e só a esses. As outras duas listas não mudam.

A classe não muda o que o elemento é. O `ul` continua a ser uma lista, para o browser e para um leitor de ecrã. Uma classe pode estar em vários elementos, e um elemento pode ter várias, separadas por espaços, como `class="painel largo"`.

Os nomes das classes escrevem-se em minúsculas, sem espaços e sem acentos, com hífenes entre as palavras. Escolhe um nome que diga o que o elemento é, como `cartoes`. Um nome como `caixa-cinzenta` fica errado no dia em que mudares a cor.

### O seletor descendente

O menu é um `ul` dentro do `nav`. Para mudar só essa lista, sem lhe dar uma classe, escreve-se o seletor do pai, um espaço e o seletor do filho:

```css
nav ul {
  list-style: none;
}
```

O espaço quer dizer "dentro de". Esta regra aplica-se aos `ul` que estão dentro de um `nav`, mesmo com outros elementos pelo meio. Chama-se **seletor descendente**.

O mesmo serve com classes. Estes são os quatro que mais vais usar no Sobrevive à Noite:

| Seletor | O que apanha |
| --- | --- |
| `nav ul` | A lista do menu |
| `header a` | As ligações do cabeçalho, e não as do conteúdo |
| `.cartoes li` | Cada cartão de mob |
| `.cartoes p` | Os parágrafos que estão dentro dos cartões |

O `li.cartoes`, sem espaço, procura um `li` que tenha ele próprio a classe `cartoes`. No Sobrevive à Noite, quem tem a classe é o `ul`, e por isso essa regra não apanhava nada.

<details>
<summary>Para ires mais longe: o seletor de id</summary>

Um elemento com o atributo `id="horario"` pode ser escolhido no CSS com `#horario`, com um cardinal à frente. Como o `id` é único na página, a regra serve só para esse elemento. Um `id` vale mais do que qualquer número de classes, e por isso ganha a quase todas as outras regras. Nas aulas, o `id` usa-se para as ligações para uma secção, e não para dar aspeto.

</details>

## Parte 3: Quando duas regras discordam

### A herança

Uma só regra no `header` põe o texto dele a branco, e os parágrafos lá dentro mudam sem ninguém os escolher:

```css
header {
  color: #ffffff;
  background-color: #1f1d2b;
}
```

Isto acontece por **herança**: algumas propriedades passam do pai para os filhos, e dos filhos para os filhos deles. Um elemento herda o valor do pai, a não ser que uma regra lhe dê outro.

| Herdam-se | Não se herdam |
| --- | --- |
| A cor do texto, `color` | O fundo, `background-color` |
| O tipo e o tamanho da letra | As margens e o espaço interior |
| A altura da linha, `line-height` | As bordas e a largura |

As ligações são a exceção que mais engana. Os estilos do browser dão ao `a` uma cor própria, o azul. Uma regra para o elemento, mesmo uma do browser, ganha sempre à herança:

```text
body          color: #1f1d2b, da tua regra
└── header    color: #ffffff, da tua regra
    └── nav           herda o branco
        └── ul        herda o branco
            └── li    herda o branco
                └── a     azul, da regra do browser para o a
```

O texto do cabeçalho fica branco, mas as ligações ficam azuis sobre o fundo escuro. Para as pôr brancas, precisas de uma regra tua para elas, como `header a`.

### A ordem no ficheiro: a última regra ganha

Às vezes, duas regras tuas com o mesmo seletor dão valores diferentes à mesma propriedade:

```css
p {
  color: #1f1d2b;
  margin: 0;
}

p {
  color: #555555;
}
```

Os parágrafos ficam com `#555555`, o cinzento mais claro. Quando duas regras com o mesmo seletor discordam, ganha a que vem depois no ficheiro.

A ordem só decide a propriedade em que as regras discordam. A segunda regra não fala da margem, e por isso o `margin: 0` da primeira continua a valer.

A mesma regra vale dentro de um só bloco. Quando duas linhas da mesma regra dão valor à mesma coisa, fica a de baixo.

Por isso, uma folha de estilos escreve-se do geral para o particular. Primeiro vem o `body`, depois os títulos e as zonas da página, e no fim os casos especiais, que precisam de ganhar.

### A especificidade: o seletor mais preciso ganha

A ordem não é tudo. Nesta folha, os cartões ficam com 16 píxeis de espaço interior, apesar de a regra do `li` vir depois:

```css
.cartoes li {
  padding: 16px;
}

li {
  padding: 0;
}
```

O seletor `.cartoes li` é mais preciso do que `li`: não diz "todos os `li`", diz "os `li` da lista de cartões". A precisão de um seletor chama-se **especificidade**. Entre as tuas regras, ganha sempre a mais específica, esteja onde estiver no ficheiro.

Para comparar dois seletores, conta primeiro as classes, e ganha o que tiver mais. Se empatarem, conta os nomes de elementos. Se empatarem outra vez, decide a ordem no ficheiro.

| Regra A | Regra B, mais abaixo no ficheiro | Ganha | Porquê |
| --- | --- | --- | --- |
| `li` | `li` | B | Empatam em tudo, e decide a ordem |
| `.cartoes li` | `li` | A | Uma classe contra nenhuma |
| `header a` | `a` | A | Nenhuma classe, mas dois elementos contra um |
| `main ul` | `.cartoes` | B | Uma classe vale mais do que qualquer número de elementos |

A forma como o browser escolhe, entre várias regras, a que dá o valor a uma propriedade chama-se **cascata**. O diagrama mostra as perguntas, pela ordem em que o browser as faz:

```mermaid
flowchart TD
    q1["Há regras para este elemento com esta propriedade?"] -- não --> q0["A propriedade herda-se?"]
    q0 -- sim --> her["Fica o valor do pai"]
    q0 -- não --> ini["Fica o valor de partida, como um fundo transparente"]
    q1 -- "só uma" --> uma["Ganha essa"]
    q1 -- "várias" --> q2["Uma é tua e outra do browser?"]
    q2 -- sim --> tua["Ganha a tua"]
    q2 -- "não, são todas tuas" --> q3["Uma é mais específica?"]
    q3 -- sim --> esp["Ganha a mais específica"]
    q3 -- não --> ult["Ganha a última no ficheiro"]
```

Se nenhuma regra apanha o elemento, fica o valor herdado do pai, ou o valor de partida da propriedade. Se várias regras discordam, as tuas ganham às do browser. Entre as tuas, ganha a mais específica, e, entre as igualmente específicas, a última no ficheiro.

<details>
<summary>Para ires mais longe: o !important</summary>

Uma declaração com `!important` no fim, como `color: red !important;`, ganha a todas as outras, seja qual for a especificidade. Parece prático, mas a seguir só outro `!important` lhe ganha, e a folha de estilos enche-se deles. Quando uma regra não ganha, procura no inspetor porquê, em vez de a forçar.

</details>

### O inspetor mostra a regra que ganhou

Quando uma regra não faz o que esperavas, não adivinhes: pergunta ao browser. O inspetor são os separadores Elements e Styles das ferramentas do programador. No Elements, carrega no elemento que te interessa. Ao lado da árvore, o Styles mostra todas as regras que o apanham. A que ganha está em cima, e as que perdem em baixo.

| O que vês no Styles | O que quer dizer |
| --- | --- |
| Uma declaração riscada | Perdeu para outra regra, que está mais acima. Torna o teu seletor mais específico, ou junta a declaração à regra que ganhou |
| Riscada, com um triângulo amarelo | O browser não a percebeu, e ignorou-a |
| `estilos.css:67`, à direita | O ficheiro e a linha da regra |
| `user agent stylesheet` | Uma regra dos estilos do browser |
| `Inherited from header` | O que vem a seguir foi herdado do `header` |
| A tua regra não aparece | O seletor não apanha este elemento |

O separador Computed, ao lado do Styles, mostra o valor final de cada propriedade, o que ficou depois de todas as decisões. Carregando na seta ao lado de um valor, vês a regra de onde ele veio.

No separador Styles também podes mudar um valor, ou desligar uma declaração com a caixa que aparece ao lado dela quando passas o rato. O efeito vê-se logo. Mudas a cópia da folha que o browser tem na memória, e não o ficheiro. Ao recarregar a página, tudo volta ao que estava. Rever: [Mudar o DOM não muda o ficheiro](01-web-e-planeamento.md#mudar-o-dom-não-muda-o-ficheiro).

Quando encontrares o valor certo, escreve-o no `estilos.css`, ou perde-lo.

## Parte 4: Texto, cor e unidades

### As unidades: px e rem

Os tamanhos escrevem-se com um número e uma unidade, sem espaço entre eles: `16px` ou `1rem`. As duas unidades que vais usar mais são estas:

- `px`, o píxel, um tamanho fixo;
- `rem`, um tamanho que depende da letra do `html`, a raiz da página: `1rem` é esse tamanho, que nos browsers vem com 16 píxeis.

Uma pessoa que vê mal pode aumentar a letra nas definições do browser. Uma página feita em `rem` cresce com ela, e uma página feita em `px` fica igual:

| Valor | Com a letra de 16 píxeis | Com a letra aumentada para 20 píxeis |
| --- | ---: | ---: |
| `1rem` | 16 | 20 |
| `1.5rem` | 24 | 30 |
| `24px` | 24 | 24 |

Por isso, nas aulas, os tamanhos de letra e os espaços escrevem-se em `rem`. O `px` fica para o que não precisa de crescer com o texto, como a grossura de uma borda.

Para passar de píxeis para `rem`, divide-se por 16. Uma caixa de 272 píxeis são 17rem.

O erro típico é achar que o `rem` conta a partir do `body`. Se deres ao `body` um `font-size`, o tamanho da letra, de 18 píxeis, `1rem` continua a ser 16, porque quem conta é o `html`.

### O tipo de letra e o tamanho do texto

O tipo de letra muda-se com a propriedade `font-family`. Não sabes que tipos de letra há no computador de quem abre a página. Por isso, dás uma lista, separada por vírgulas, e o browser usa o primeiro que encontrar:

```css
body {
  font-family: Verdana, "DejaVu Sans", sans-serif;
}
```

A Verdana vem no Windows e no macOS. A `"DejaVu Sans"` é parecida e vem em muitos computadores com Linux. O último, `sans-serif`, quer dizer "qualquer letra sem os pequenos traços nas pontas", e garante que há sempre alguma. Um nome com espaços vai entre aspas.

Há mais quatro propriedades de texto que vais usar:

| Propriedade | O que muda | Exemplo |
| --- | --- | --- |
| `font-size` | O tamanho da letra | `font-size: 1.25rem;` |
| `font-weight` | A grossura da letra | `font-weight: bold;`, a negrito, ou `normal` |
| `line-height` | A altura de cada linha | `line-height: 1.5;` |
| `text-align` | O alinhamento do texto | `text-align: center;`, ao centro, ou `left` |

O `line-height` escreve-se sem unidade. O `1.5` quer dizer uma vez e meia o tamanho da letra. Num texto comprido, linhas mais afastadas leem-se melhor. Num título de duas linhas, com letra grande, `1.2` chega.

Os números decimais escrevem-se com ponto. O `1,5`, com vírgula, não é um número para o browser, e ele ignora a declaração.

### Uma letra guardada no site

A lista do `font-family` só usa letras que já estão no computador de quem abre a página. Para usares outra, guardas o ficheiro dela na pasta do site e dás-lhe um nome com a regra `@font-face`. É uma regra especial: começa por `@` e não tem seletor.

```css
@font-face {
  font-family: "Patrick Hand";
  src: url("letras/patrick-hand.ttf");
}
```

O `font-family` desta regra não muda a letra de nenhum elemento: só dá o nome à letra. O `url` diz onde está o ficheiro, com um caminho que conta a partir da folha de estilos. Depois, o nome usa-se como o de qualquer outra letra, no princípio de uma lista:

```css
h1 {
  font-family: "Patrick Hand", Verdana, sans-serif;
}
```

São precisas as duas peças. Só com o `@font-face`, a letra tem um nome, mas nada na página a usa. Só com a regra do `h1`, ou com o caminho errado no `url`, o browser não encontra a letra e usa a Verdana.

As letras das Google Fonts, em `fonts.google.com`, têm uma licença que deixa guardá-las num site, desde que o ficheiro da licença vá com elas. Quando a letra não é tua, o README do site diz de onde veio e que licença tem.

### As cores

As cores escrevem-se de várias maneiras. As duas que vais usar são o nome em inglês, como `white` ou `black`, e o código hexadecimal, como `#7a5230`. O código começa por um cardinal e tem seis algarismos e letras, de `0` a `9` e de `a` a `f`. Ninguém os decora: escolhe-se a cor na janela de escolher cores e copia-se o código.

Há duas propriedades de cor que se usam sempre juntas: `color`, a cor do texto, e `background-color`, a cor do fundo.

```css
footer {
  color: #ffffff;
  background-color: #1f1d2b;
}
```

O rodapé fica com texto branco sobre um fundo quase preto. Mudar só uma das duas é o erro típico: com o fundo escuro e o texto como estava, preto, ninguém lê o rodapé.

No separador Styles, ao lado de cada cor, há um quadrado colorido. Carregando nele, abre-se a janela de escolher cores, onde podes experimentar outras e copiar o código.

### As variáveis de CSS

O quase preto do Sobrevive à Noite está no cabeçalho, no rodapé e no foco das ligações. Para mudar esse tom, tinhas de mudar três regras, e é fácil esquecer uma. Uma **variável de CSS** dá um nome a um valor, que se escreve uma vez e se usa em vários sítios:

```css
:root {
  --cor-escura: #1f1d2b;
}

header {
  background-color: var(--cor-escura);
}

footer {
  background-color: var(--cor-escura);
}
```

O nome da variável começa por dois hífenes, como `--cor-escura`. Para a usar, escreve-se `var(`, o nome e o parêntese a fechar. O `:root` é um seletor especial, com dois pontos à frente, que apanha sempre o elemento `html`, o que embrulha a página toda. As variáveis herdam-se, e por isso uma variável escrita no `:root` serve para todos os elementos.

Dá às variáveis nomes em português que digam para que servem, como `--cor-escura` ou `--espaco`, ou de que coisa do site vêm, como `--cor-terra`. Um nome como `--castanho` fica a mentir quando mudares a cor.

O erro típico é trocar uma letra no nome. Com `var(--cor-escur)`, o browser não encontra a variável, e o cabeçalho fica sem fundo, também sem aviso.

## Parte 5: Cada elemento é uma caixa

### O modelo de caixa

Para o browser, cada elemento é um retângulo, mesmo quando não se vê. O cartão de um mob tem o texto, um espaço à volta do texto, uma borda e, por fora, um espaço até ao cartão seguinte. Esta forma de ver cada elemento chama-se **modelo de caixa**, e tem quatro camadas, de dentro para fora:

```text
┌──────────────────────────────── margin ────────────────────────────────┐
│  ┌──────────────────────────── border ──────────────────────────────┐  │
│  │  ┌──────────────────────── padding ───────────────────────────┐  │  │
│  │  │                                                            │  │  │
│  │  │            conteúdo: o texto, a imagem, os filhos          │  │  │
│  │  │                                                            │  │  │
│  │  └────────────────────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────────────┘
```

| Camada | Propriedade | O que é |
| --- | --- | --- |
| Conteúdo | `width` e `height` | O texto, a imagem ou os elementos filhos |
| Espaço interior | `padding` | O espaço entre o conteúdo e a borda, com o fundo da caixa |
| Borda | `border` | A linha à volta do espaço interior |
| Margem | `margin` | O espaço por fora da borda, que afasta a caixa das outras, sempre transparente |

O `padding` e o `margin` levam um, dois, três ou quatro valores:

| Valores | O que querem dizer |
| --- | --- |
| `padding: 1rem;` | Os quatro lados |
| `padding: 0.5rem 1rem;` | Em cima e em baixo; dos lados |
| `padding: 2rem 1rem 4rem;` | Em cima; dos lados; em baixo |
| `padding: 1rem 2rem 3rem 4rem;` | Em cima; à direita; em baixo; à esquerda |

Com quatro valores, a ordem é a dos ponteiros do relógio, a começar em cima. Cada lado tem também a sua propriedade: `margin-top`, `padding-left`, `border-bottom`.

O erro típico é trocar o `padding` pelo `margin`. Para afastar o texto da borda do cartão, é `padding`. Para afastar um cartão do outro, é `margin`.

No separador Computed, o topo mostra a caixa do elemento escolhido, com as quatro camadas e os seus tamanhos. E quando passas o rato por um elemento no Elements, a página pinta cada camada com uma cor.

### A largura de uma caixa e o box-sizing

Um painel tem `width: 300px`, `padding: 16px` e uma borda de 4 píxeis. Que largura ocupa no ecrã? Por omissão, 340 píxeis. O `width` diz só a largura do conteúdo, e o resto soma-se por fora:

```text
borda  espaço      conteúdo      espaço  borda
  4  +   16   +      300      +    16  +   4   =  340
```

A propriedade `box-sizing` muda a conta. Com o valor `border-box`, o `width` passa a medir a caixa inteira, até à borda. O conteúdo é que encolhe:

| `box-sizing` | O `width` mede | Largura no ecrã | Largura do conteúdo |
| --- | --- | ---: | ---: |
| `content-box`, por omissão | Só o conteúdo | 340 | 300 |
| `border-box` | O conteúdo, o espaço interior e a borda | 300 | 260 |

A diferença nota-se mais numa caixa com `width: 100%`. Com o `content-box`, tem a largura do pai mais o `padding` e a borda. Sai pelo lado direito, e a página mexe para o lado, com uma barra de deslocamento em baixo. Para encontrares a caixa que sai, passa o rato pelos elementos no Elements e vê a largura dela no Computed.

Por ser mais fácil de prever, põe-se o `border-box` em todos os elementos, logo no início da folha de estilos:

```css
* {
  box-sizing: border-box;
}
```

O seletor `*` apanha todos os elementos da página. Usa-se muito pouco, e esta é uma das poucas regras em que faz sentido. A margem fica sempre de fora da conta, com os dois valores.

Há mais uma largura que vais usar, a máxima. Num ecrã muito largo, as linhas de texto ficavam compridas demais para ler:

```css
main {
  max-width: 60rem;
  margin: 0 auto;
}
```

Com o `max-width`, a caixa ocupa a largura toda até aos 60rem, e daí para cima não cresce. O `margin: 0 auto` põe-na ao centro: `0` em cima e em baixo, e o espaço que sobra dividido por igual entre a esquerda e a direita.

### Fundos, bordas e cantos redondos

O fundo de uma caixa muda-se com `background-color`, e pinta o conteúdo e o espaço interior. A borda escreve-se com três valores, separados por espaços: a grossura, o estilo e a cor.

```css
.aviso {
  padding: 1rem;
  border: 4px solid #1f1d2b;
  border-radius: 0.5rem;
  background-color: #ffd34d;
}
```

O `solid` é uma linha contínua, e há outros estilos, como `dashed`, tracejada. O `border-radius` arredonda os cantos: quanto maior o valor, mais redondos. Esta caixa fica amarela, com uma borda escura e os cantos redondos.

Uma borda só num lado escreve-se com a propriedade desse lado, como `border-bottom: 2px solid #6b6b6b`, que põe uma linha por baixo.

A cor da borda também tem a sua propriedade, o `border-color`, que aceita uma cor por lado. Os painéis do Minecraft parecem ter relevo, porque têm a luz em cima e à esquerda, e a sombra em baixo e à direita:

```css
.painel {
  border: 4px solid;
  border-color: #f7f7f7 #6b6b6b #6b6b6b #f7f7f7;
}
```

As quatro cores vão pela ordem dos ponteiros do relógio, como no `padding`. A linha do `border-color` tem de vir depois da do `border`, porque o `border` dá uma cor aos quatro lados, mesmo quando não a escreves. Pela ordem contrária, ganhava ele, e o relevo desaparecia.

O fundo também pode ser uma imagem, com `background-image` e o caminho dela:

```css
body {
  background-color: #7a5230;
  background-image: url("imagens/terra.svg");
}
```

Uma imagem mais pequena do que a caixa repete-se, ao lado e por baixo, até a encher. A terra do Sobrevive à Noite é um quadrado de 64 píxeis, e a página inteira fica coberta de terra. Junta-lhe sempre uma `background-color` parecida, para o texto se ler enquanto a imagem não chega.

A forma de repetir também se escolhe. Com `background-repeat: repeat-x`, a imagem repete-se só para os lados. Com `background-position: bottom`, fica encostada ao fundo da caixa. É assim que se faz uma linha de relva por baixo do céu.

<details>
<summary>Para ires mais longe: o tamanho e a posição da imagem de fundo</summary>

O `background-size` dá outro tamanho à imagem de fundo, como `background-size: 2rem`. Em `rem`, a imagem cresce quando alguém aumenta a letra. O `background-position` também aceita duas medidas: a primeira é a distância à esquerda, e a segunda ao topo.

</details>

### Elementos de bloco e elementos em linha

Nem todas as caixas se comportam da mesma maneira. Um parágrafo começa sempre numa linha nova e ocupa a largura toda, mesmo com pouco texto. Um `strong` fica a meio da frase, do tamanho das palavras que marca.

O `p` é um **elemento de bloco**: começa numa linha nova e estica-se na largura do pai. O `strong` é um **elemento em linha**: fica no meio do texto, sem mudar de linha.

| | Elemento de bloco | Elemento em linha |
| --- | --- | --- |
| Exemplos | `h1`, `p`, `ul`, `li`, `header`, `main`, `section` | `a`, `strong`, `em` |
| Começa numa linha nova | Sim | Não |
| Largura | A do pai | A do texto que tem |
| O `width` e o `height` | Funcionam | Não fazem nada |
| A margem de cima e de baixo | Afasta as outras caixas | Não afasta nada |

É por isso que o `a` não ganha largura quando lhe dás um `width`. O `img` fica na linha do texto, mas é uma exceção: aceita o `width` e o `height`.

A propriedade `display` muda o comportamento de uma caixa: `display: block` torna-a de bloco, e `display: inline` torna-a em linha. Outro valor do `display` é o `flex`, o assunto da próxima parte.

## Parte 6: Arrumar com o Flexbox

### O Flexbox põe os filhos lado a lado

Os itens do menu aparecem uns por baixo dos outros, porque cada `li` é um elemento de bloco. No topo de um site, o que se quer é o menu numa linha: "Mobs" e "A primeira noite" lado a lado.

O **Flexbox** é a forma do CSS de arrumar caixas numa linha. Põe-se `display: flex` no pai, e os filhos passam a ficar lado a lado:

```css
nav ul {
  display: flex;
}
```

O elemento com `display: flex` chama-se **contentor**, e os seus filhos diretos são os itens. O Flexbox só arruma os filhos diretos:

```text
nav
└── ul        o contentor, com display: flex
    ├── li    item: fica lado a lado com o outro li
    │   └── a     não é item deste contentor
    └── li    item
        └── a     não é item deste contentor
```

O `display: flex` do `ul` arruma os `li`, e não mexe nas ligações, que estão um nível abaixo.

A pergunta que resolve quase todos os enganos é esta: quem é o pai direto das caixas que quero pôr lado a lado?

| Onde pões o `display: flex` | O que acontece no menu |
| --- | --- |
| No `nav` | Nada se nota: o `nav` tem um só filho, o `ul` |
| No `ul` | Os dois `li` ficam lado a lado |
| Nos `li` | Nada se nota: cada `li` tem um só filho, a ligação |

### O espaço entre os itens e o alinhamento

Com o `display: flex`, os itens ficam colados uns aos outros. Três propriedades do contentor arrumam-nos:

- `gap`: o espaço entre os itens, como `gap: 1rem`;
- `justify-content`: onde ficam os itens ao longo da linha;
- `align-items`: como se alinham os itens na altura.

O `justify-content` reparte o espaço que sobra na linha:

```text
flex-start, por omissão     ┌──────────────────────────────┐
                            │[A][B][C]                     │
                            └──────────────────────────────┘
center                      ┌──────────────────────────────┐
                            │          [A][B][C]           │
                            └──────────────────────────────┘
space-between               ┌──────────────────────────────┐
                            │[A]          [B]           [C]│
                            └──────────────────────────────┘
```

Com `flex-start`, os itens juntam-se ao início. Com `center`, ao centro. Com `space-between`, o primeiro vai para o início, o último para o fim, e o espaço que sobra fica entre eles.

O `align-items` decide na outra direção, a da altura. Vê-se quando um item é mais alto do que os outros:

```text
stretch, por omissão        center
┌───────────────┐           ┌───────────────┐
│ ┌───┐  ┌───┐  │           │ ┌───┐         │
│ │ A │  │ B │  │           │ │ A │  ┌───┐  │
│ │   │  │   │  │           │ │   │  │ B │  │
│ │   │  │   │  │           │ │   │  └───┘  │
│ └───┘  └───┘  │           │ └───┘         │
└───────────────┘           └───────────────┘
```

Com `stretch`, os itens esticam até à altura do mais alto. Com `center`, cada um fica com a sua altura, alinhado pelo meio.

O cabeçalho do Sobrevive à Noite usa as três. O `header` tem dois filhos, o parágrafo com o nome do site e o `nav`:

```css
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
```

O nome vai para a esquerda e o menu para a direita. Ficam alinhados pelo meio, mesmo com o desenho do nome mais alto do que o texto do menu. O `gap` garante que, numa janela estreita, nunca ficam colados.

O erro típico é pôr estas propriedades num item. O `justify-content` e o `align-items` escrevem-se no contentor, na mesma regra do `display: flex`.

### Os itens que passam à linha seguinte e crescem

Uma lista de cartões tem um problema que o menu não tem: os cartões podem não caber numa linha. Por omissão, o Flexbox encolhe os itens para caberem todos na mesma linha. Os seis mobs ficavam seis tiras estreitas, e o último saía pela direita.

A propriedade `flex-wrap: wrap`, no contentor, deixa os itens passar à linha seguinte quando não cabem. E duas propriedades dos itens dizem a largura de cada um:

- `flex-basis`: a largura de partida do item, como `17rem`;
- `flex-grow`: se o item cresce para ocupar o espaço que sobra na linha. Com `1`, cresce, e com `0`, o valor por omissão, não cresce.

```css
.cartoes {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.cartoes li {
  flex-basis: 17rem;
  flex-grow: 1;
}
```

Antes de leres o resultado, prevê: os 17rem são 272 píxeis. Quantos cartões ficam em cada linha, com 736 píxeis para a lista? E com 1024?

| Espaço da lista | Cartões que cabem | Largura de cada cartão |
| ---: | --- | ---: |
| 468 | 1, porque dois precisam de 560 | 468 |
| 736 | 2, porque três precisam de 848 | 360 |
| 1024 | 3, porque quatro precisam de 1136 | 331 |

O browser põe em cada linha os cartões que cabem com a largura de partida, a contar com o `gap`. Depois, o `flex-grow` fá-los crescer até encherem a linha.

Também o `flex-basis` e o `flex-grow` se notam quando faltam:

| Falta | O que se vê |
| --- | --- |
| `flex-basis` | Cada cartão parte da largura do texto que tem, e ficam com larguras diferentes |
| `flex-grow: 1` | Os cartões não crescem, e sobra um espaço vazio à direita |

O Flexbox muda o sítio onde as caixas aparecem, mas não muda a ordem delas no HTML. O teclado e o leitor de ecrã seguem a ordem do HTML. Rever: [O wireframe estreito e o largo têm a mesma ordem de leitura](01-web-e-planeamento.md#o-wireframe-estreito-e-o-largo-têm-a-mesma-ordem-de-leitura).

<details>
<summary>Para ires mais longe: as colunas e a ordem dos itens</summary>

A propriedade `flex-direction: column`, no contentor, põe os itens em coluna, de cima para baixo, sem mudar a ordem. A direção em que os itens se põem chama-se o eixo principal, e a que a corta, o eixo cruzado. Numa coluna, o `justify-content` passa a trabalhar na vertical.

O Flexbox tem também formas de mostrar os itens por outra ordem, como a propriedade `order` e o valor `row-reverse` do `flex-direction`. Mudam o ecrã sem mudar o HTML, e o foco do teclado passa a saltar de um lado para o outro. Quando a ordem tem de mudar, muda-se o HTML.

</details>

## Parte 7: Tirar uma caixa do sítio com o position

### O fluxo normal e o position relative

Até aqui, o browser pôs cada caixa no seu sítio. As de bloco ficam umas por baixo das outras, pela ordem do HTML, e os itens de um contentor flex lado a lado. Esta arrumação chama-se **fluxo normal**. Cada caixa ocupa o seu lugar, e esse lugar empurra as seguintes.

A propriedade `position` diz como uma caixa se põe na página. O valor por omissão é `static`: a caixa fica no fluxo normal. Com `position: relative`, a caixa desloca-se a partir do sítio onde estaria, com as propriedades `top`, `right`, `bottom` e `left`.

```css
.aviso {
  position: relative;
  top: 0.5rem;
  left: 1rem;
}
```

O aviso desce meio `rem` e avança `1rem` para a direita. O lugar onde estava continua reservado, e o que vem a seguir não sobe para o ocupar. O aviso pode passar por cima do que está à volta.

Os nomes das propriedades enganam. Dizem de que lado a caixa se afasta, e não para onde vai:

| Declaração | A caixa afasta-se | E por isso vai |
| --- | --- | --- |
| `top: 1rem` | do topo do seu lugar | para baixo |
| `bottom: 1rem` | do fundo do seu lugar | para cima |
| `left: 1rem` | da esquerda do seu lugar | para a direita |
| `right: 1rem` | da direita do seu lugar | para a esquerda |

Sem o `position: relative`, estas quatro propriedades não fazem nada, porque uma caixa `static` não se desloca.

### O position absolute e a caixa de referência

O Warden tem 250 corações, e ninguém o devia enfrentar na primeira noite. O cartão dele pede um selo "Foge" no canto de cima, à direita. No fluxo normal, o selo ficava no início do cartão e empurrava o resto.

Com `position: absolute`, a caixa sai do fluxo normal: deixa de ocupar lugar, e as outras arrumam-se como se ela não existisse. Fica num ponto exato de outra caixa, a **caixa de referência**, a uma distância dada pelo `top`, pelo `right`, pelo `bottom` e pelo `left`.

No HTML, o selo entra no início do cartão:

```html
<li>
  <strong class="selo">Foge</strong>
  <h2>Warden</h2>
  <p>Hostil, 250 corações. Larga um catalisador de sculk.</p>
</li>
```

No CSS, o cartão passa a ser a caixa de referência, e o selo vai para o canto:

```css
/* O cartão é a caixa de referência do selo. */
.cartoes li {
  position: relative;
  padding-top: 3rem;
}

.selo {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  padding: 0.25rem 0.5rem;
  color: #ffffff;
  background-color: #97212b;
}
```

O selo fica a meio `rem` do topo e da direita do cartão, por dentro da borda. Como não ocupa lugar, podia tapar o que lá está. O `padding-top` maior deixa-lhe espaço livre em cima.

```text
┌──────────────────────────────────────┐
│                               [Foge] │  o selo, no canto do cartão
│                                      │
│ Warden                               │
│ Hostil, 250 corações. Larga um ...   │
└──────────────────────────────────────┘
```

Para encontrar a caixa de referência, o browser sobe na árvore a partir do selo: o pai, o pai do pai, e assim por diante. A primeira caixa com um `position` diferente de `static` é a caixa de referência:

```mermaid
flowchart TD
    a["Começa no pai do selo"] --> b{"O position dele é diferente de static?"}
    b -- sim --> c["É esta a caixa de referência"]
    b -- não --> d{"Há mais algum elemento para cima?"}
    d -- sim --> e["Passa ao pai desse elemento"] --> b
    d -- não --> f["A referência é a primeira janela da página"]
```

Por isso, o cartão leva `position: relative`, sem `top` nem `left`. Não sai do seu lugar e passa a ser a referência.

O erro típico é esquecer o `position: relative` no cartão. O browser continua a subir e não encontra mais nenhum. A referência passa a ser a primeira janela da página, a que vês antes de descer. O selo vai para o canto dessa janela, longe do cartão.

Para arrumar a página, continua a usar-se o Flexbox. Uma caixa posta num ponto exato não se adapta ao ecrã. O `position: absolute` fica para casos como este, uma caixa pequena por cima de outra.

### O position sticky e o fixed prendem uma caixa à janela

Numa página comprida, o menu desaparece quando desces. Com `position: sticky` e `top: 0`, o cabeçalho fica preso no topo da janela enquanto desces.

```css
header {
  position: sticky;
  top: 0;
}
```

O `sticky` não tira a caixa do fluxo: o lugar dela continua reservado. Precisa de um limite: o `top: 0` prende-a ao topo da janela, e o `bottom: 0` ao fundo. Sem limite, não faz nada. Só fica preso enquanto o elemento que a contém está à vista. O cabeçalho está dentro do `body`, e por isso fica preso até ao fim da página.

Se a página tiver uma ligação "Voltar ao topo", põe o `id` do destino no `body`, e não no cabeçalho. Um cabeçalho preso já está à vista, e o browser não sobe a página para o mostrar.

Uma caixa presa tapa o que passa por trás dela, também uma ligação que tem o foco. Prende só caixas baixas, e testa a página com a tecla Tab.

Com `position: fixed`, a caixa sai do fluxo e fica presa à janela do browser, sempre no mesmo sítio, mesmo quando desces. Serve, por exemplo, para uma ligação "Voltar ao topo" no canto de baixo:

```css
.voltar-ao-topo {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
}
```

Uma caixa fixa não ocupa lugar e fica por cima do conteúdo, e num telemóvel pode tapar parte dele. Por isso, usa-se pouco, e pequena.

Os cinco valores do `position`, lado a lado:

| Valor | Fica no fluxo normal? | A partir de onde contam o `top`, o `right`, o `bottom` e o `left` |
| --- | --- | --- |
| `static`, por omissão | Sim | Não contam |
| `relative` | Sim, com o lugar reservado | Do lugar onde a caixa estaria |
| `absolute` | Não | Da caixa de referência |
| `fixed` | Não | Da janela do browser |
| `sticky` | Sim, com o lugar reservado | Da janela, enquanto o elemento que a contém está à vista |

### O z-index decide que caixa fica à frente

Quando duas caixas com um `position` diferente de `static` se sobrepõem, a que vem depois no HTML fica à frente. Imagina o Sobrevive à Noite com os cartões em `position: relative` e o cabeçalho em `sticky`. Quando desces, os cartões passam por cima do cabeçalho, porque vêm depois dele.

O `z-index` muda isso. Entre caixas com `position` diferente de `static`, a do número maior fica à frente. Com `z-index: 1`, o cabeçalho fica à frente dos cartões, que não têm `z-index`:

```css
header {
  position: sticky;
  top: 0;
  z-index: 1;
}
```

O erro típico é pôr o `z-index` num cabeçalho sem `position`: aí, não muda nada.

## Parte 8: Estados e acessibilidade

### As pseudo-classes :hover e :focus-visible

Uma ligação pode estar em estados diferentes: com o rato por cima, com o foco do teclado, já visitada. Para dar um aspeto a um estado, escreve-se o seletor, dois pontos e o nome do estado:

```css
a:hover {
  text-decoration-thickness: 3px;
}

a:focus-visible {
  outline: 4px solid #ffd34d;
  outline-offset: 3px;
}
```

O `:hover` e o `:focus-visible` são **pseudo-classes**: seletores de estado, que o browser aplica e deixa de aplicar sozinho.

| Pseudo-classe | Quando se aplica | O que muda neste exemplo |
| --- | --- | --- |
| `:hover` | Enquanto o rato está por cima | O sublinhado da ligação fica mais grosso |
| `:focus-visible` | Quando a ligação tem o foco e o browser o deve mostrar, como com a tecla Tab | A ligação ganha uma moldura amarela |

O `outline` é uma moldura à volta da caixa, por fora da borda, que não ocupa espaço e não empurra nada. Escreve-se como a borda, e o `outline-offset` afasta-a da ligação.

Na especificidade, uma pseudo-classe conta como uma classe: `header a:focus-visible` tem uma classe e dois elementos.

Entre o seletor e os dois pontos não há espaço. O `a :hover`, com espaço, procura elementos dentro da ligação, e a ligação não muda.

<details>
<summary>Para ires mais longe: o :focus, outros estados e os pseudo-elementos</summary>

Existe também o `:focus`, que se aplica sempre que o elemento tem o foco, mesmo quando se carrega numa ligação com o rato. O `:focus-visible` só se aplica quando o foco deve ver-se, e por isso é o que usamos para a moldura.

Há outras pseudo-classes de estado, como o `:disabled`. Aplica-se a um botão ou a um campo de formulário desligado, em que não se pode carregar nem escrever.

Parecidos com as pseudo-classes são os pseudo-elementos, com dois pares de dois pontos, como o `::before`. Acrescentam uma caixa decorativa antes do conteúdo de um elemento, sem mudar o HTML. Esta regra põe um pequeno quadrado de terra antes de cada título `h2`:

```css
h2::before {
  content: "";
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  margin-right: 0.5rem;
  background-color: #7a5230;
}
```

O `content` é obrigatório, mesmo vazio. Um pseudo-elemento serve só para decorar: o texto que se lê tem de estar no HTML, porque um leitor de ecrã pode não o ler.

</details>

### O foco tem de se ver

Quem usa o teclado sabe onde está pela moldura do foco. Os browsers desenham uma por omissão. Às vezes, num site, alguém a acha feia e escreve `outline: none`. A partir daí, quem anda com a tecla Tab deixa de saber onde está.

A regra é esta: o foco vê-se sempre. Podes mudar o aspeto da moldura, mas nunca a tiras sem pôr outra coisa no lugar.

A moldura também precisa de se distinguir do fundo, e um site tem mais do que um. Há duas formas de o resolver. A primeira é uma regra mais específica para a zona em que a moldura não se vê. Num site com a moldura escura e o cabeçalho escuro:

```css
a:focus-visible {
  outline: 4px solid #1f1d2b;
  outline-offset: 3px;
}

header a:focus-visible {
  outline-color: #ffffff;
}
```

A segunda regra ganha no cabeçalho, porque tem um elemento a mais no seletor. Muda só a cor da moldura, e a grossura e o afastamento continuam a vir da primeira.

A outra forma é uma moldura com duas cores, uma clara e outra escura, que se vê em qualquer fundo. O `box-shadow` com três zeros, uma grossura e uma cor desenha uma segunda linha à volta da caixa:

```css
a:focus-visible {
  outline: 4px solid #ffd34d;
  outline-offset: 3px;
  box-shadow: 0 0 0 3px #1f1d2b;
}
```

Sobre o cabeçalho escuro, vê-se o amarelo. Sobre um painel claro, vê-se a linha escura, e o amarelo à volta dela. É a que o Sobrevive à Noite usa.

### O contraste entre o texto e o fundo

Cinzento-claro sobre branco custa a ler a toda a gente, e para quem vê mal fica invisível. A diferença de claridade entre o texto e o fundo chama-se **contraste**. Mede-se com um número: 1 quer dizer nenhum, e 21 é o preto sobre branco. Num texto normal, o mínimo é 4,5.

| Texto | Fundo | Contraste | Chega? |
| --- | --- | ---: | --- |
| `#1f1d2b`, quase preto | `#a9d6f5`, o azul do céu | 10,7 | Sim |
| `#ffffff`, branco | `#7a5230`, a terra | 6,8 | Sim |
| `#ffffff`, branco | `#a9d6f5`, o azul do céu | 1,5 | Não |

O browser mede-o por ti. No separador Styles, carrega no quadrado colorido ao lado da cor do texto. Na janela de escolher cores, a linha `Contrast ratio` mostra o número do contraste com o fundo e uma marca a dizer se chega.

Quando o fundo tem uma imagem, o browser não sabe que cor fica atrás das letras, e a linha não aparece. Desliga por momentos o `background-image`, no separador Styles. O contraste aparece, medido com a `background-color`.

### As ligações continuam a parecer ligações

No meio de um parágrafo, uma ligação distingue-se do resto do texto pelo sublinhado e pela cor. Se tirares o sublinhado, só fica a cor, e há pessoas que não distinguem as cores. A informação nunca depende só da cor.

Por isso, as ligações dentro do texto ficam sublinhadas. No menu, onde está claro que tudo é uma ligação, podias tirar o sublinhado com `text-decoration: none`.

## Exemplo guiado: o Sobrevive à Noite com CSS

Neste exemplo, a página inicial e a da primeira noite, do Sobrevive à Noite, ganham uma folha de estilos, construída regra a regra. A ficha do Warden fica de fora, e a ligação para ela também. O HTML só usa o que viste no tema 02, mais o `link` e as classes `ceu`, `cartoes`, `casa` e `painel`. No cabeçalho, o nome do site era texto e é agora um desenho, com o nome no `alt`. O Sol, que estava ao lado dele, passou para o céu. Os ficheiros estão na pasta [sobrevive-a-noite-com-css](../exemplos/frontend/sobrevive-a-noite-com-css/README.md) dos exemplos. Para o seguires, copia a pasta e apaga tudo o que está no `estilos.css` da tua cópia.

### Passo 1: Decidir a cara do site

Antes de abrir o editor, decide-se o aspeto, e ele vem do assunto do site. Este é sobre o Minecraft, e a página pode ser um pedaço do jogo:

| Na página | O que vai parecer | Com que CSS |
| --- | --- | --- |
| O fundo | A terra | Uma imagem pequena, que se repete |
| O topo, com o título | O céu, com a relva por baixo | Um fundo azul e uma imagem que se repete só para os lados |
| Cada mob | Um painel do inventário, com relevo | Bordas claras em cima e à esquerda, e escuras nos outros lados |
| O que o mob larga | Uma casa do inventário | As mesmas bordas, ao contrário |

O inventário é a mochila do jogo, um quadro com uma casa para cada coisa. Os cartões dizem também de que lado está cada mob. Um hostil ataca-te, um neutro só te ataca se te meteres com ele, e um pacífico nunca ataca.

### Passo 2: A folha de estilos e a ligação

As duas páginas têm o `link`, a seguir ao `title`:

```html
<!-- A folha de estilos: o mesmo ficheiro dá o aspeto às duas páginas. -->
<link rel="stylesheet" href="estilos.css">
```

Para confirmar que a ligação funciona, a primeira regra é uma que se nota logo:

```css
body {
  background-color: #7a5230;
  background-image: url("imagens/terra.svg");
}
```

Recarregada a página, o fundo enche-se de terra. Se ficar só castanho, o caminho da imagem está errado. Se ficar branco, vê [Nenhuma regra funciona](#nenhuma-regra-funciona).

### Passo 3: As variáveis e o corpo da página

As cores e o espaço do site ficam com nome, no início do ficheiro. A seguir vem o `box-sizing` para todos. A regra do `body` passa a usar as variáveis e substitui a do passo 2:

```css
:root {
  --cor-texto: #1f1d2b;
  --cor-ceu: #a9d6f5;
  --cor-texto-ceu: #1f1d2b;
  --cor-terra: #7a5230;
  --cor-painel: #c9c9c9;
  --cor-luz: #f7f7f7;
  --cor-sombra: #6b6b6b;
  --cor-escura: #1f1d2b;
  --cor-foco: #ffd34d;
  --espaco: 1rem;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Verdana, "DejaVu Sans", sans-serif;
  font-size: 1rem;
  line-height: 1.5;
  color: var(--cor-texto);
  background-color: var(--cor-terra);
  background-image: url("imagens/terra.svg");
}
```

A letra passa à Verdana, as linhas afastam-se e o conteúdo encosta aos lados da janela. Três variáveis têm o mesmo valor, `#1f1d2b`, porque servem para coisas diferentes. Um dia, o texto do céu pode mudar sem o resto mudar com ele.

### Passo 4: O cabeçalho e o menu

```css
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--espaco);
  padding: var(--espaco);
  color: #ffffff;
  background-color: var(--cor-escura);
}

header p {
  margin: 0;
}

header img {
  display: block;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco);
  margin: 0;
  padding: 0;
  list-style: none;
}
```

O nome do site vai para a esquerda e o menu para a direita, numa faixa escura. O `flex-wrap` deixa o menu passar para baixo do nome quando não cabem os dois. O nome é uma imagem, um elemento em linha, e o browser deixa-lhe por baixo o espaço das pernas das letras, como a do "p". O `display: block` tira esse espaço.

As ligações do menu continuam azuis, agora sobre o escuro, e quase não se veem. A cor do `header` não lhes chega, porque o browser tem uma regra para o `a`:

```css
header a {
  color: #ffffff;
}
```

No inspetor, carrega-se na ligação "Mobs". O separador Styles mostra a regra `header a`, com o branco a valer. Mais abaixo está a regra `a:-webkit-any-link`, marcada `user agent stylesheet`, com a cor riscada.

### Passo 5: O céu e os títulos

```css
.ceu {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  padding: 2rem 1rem;
  padding-bottom: 4rem;
  color: var(--cor-texto-ceu);
  background-color: var(--cor-ceu);
  background-image: url("imagens/relva.svg");
  background-repeat: repeat-x;
  background-position: bottom;
}

h1 {
  max-width: 28rem;
  margin: 0;
  margin-bottom: var(--espaco);
  font-size: 2.25rem;
  line-height: 1.15;
}

h2,
h3 {
  margin: 0;
  font-size: 1.25rem;
  line-height: 1.2;
}
```

O título fica à esquerda e o Sol à direita, com o mesmo Flexbox do cabeçalho. A relva é uma imagem com 32 píxeis de altura, encostada ao fundo do céu. O `padding-bottom` maior deixa-lhe o espaço. Vem depois do `padding`, que também dá o de baixo, e ganha-lhe nesse lado.

### Passo 6: Os cartões dos mobs

```css
.cartoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco);
  max-width: 66rem;
  margin: 0 auto;
  padding: 2rem var(--espaco);
  list-style: none;
}

.cartoes li {
  flex-basis: 17rem;
  flex-grow: 1;
}

.cartoes li,
.painel {
  padding: var(--espaco);
  border: 4px solid;
  border-color: var(--cor-luz) var(--cor-sombra) var(--cor-sombra) var(--cor-luz);
  background-color: var(--cor-painel);
}

.cartoes p {
  margin: 0.25rem 0;
  margin-bottom: 0.5rem;
}
```

Num ecrã muito largo, a lista não passa dos 66rem e fica ao centro.

O aspeto de painel está numa regra com dois seletores, porque os painéis da outra página são iguais aos cartões. A largura dos cartões fica à parte, porque só serve para eles.

### Passo 7: A casa do inventário

Cada cartão tem o desenho do que o mob larga, com a classe `casa`:

```css
.casa {
  float: right;
  width: 5rem;
  height: 5rem;
  margin-left: var(--espaco);
  padding: 0.5rem;
  border: 4px solid;
  border-color: #4a4a4a var(--cor-luz) var(--cor-luz) #4a4a4a;
  background-color: #8f8f8f;
}
```

O relevo está ao contrário do painel, com o escuro em cima e à esquerda, e por isso a casa parece funda. O `float: right` encosta a imagem à direita da caixa, e o texto passa-lhe ao lado, como numa revista. Serve só para isto. Para arrumar caixas, usa-se o Flexbox. Estas cores não têm variável, porque só se usam aqui.

### Passo 8: A outra página e o rodapé

A página "A primeira noite" tem dois painéis, um deles com uma tabela:

```css
.painel {
  max-width: 44rem;
  margin: 2rem auto;
}

.painel p {
  margin-bottom: 0;
}

main a {
  color: #12308a;
}

table {
  width: 100%;
  margin-top: 0.5rem;
  border-collapse: collapse;
}

caption {
  text-align: left;
}

th,
td {
  padding: 0.5rem 0;
  padding-right: 0.5rem;
  border-bottom: 2px solid var(--cor-sombra);
  text-align: left;
}

footer {
  padding: var(--espaco);
  font-size: 0.875rem;
  color: #ffffff;
  background-color: var(--cor-escura);
}

footer p {
  margin: 0;
}
```

O azul do browser sobre o cinzento do painel cansa a vista. A regra `main a` escurece-o, de 5,7 para 7 de contraste, e deixa o sublinhado como estava. Na tabela, o `border-collapse: collapse` junta as bordas das células, e cada linha fica com um só traço por baixo.

### Passo 9: O foco

```css
a:focus-visible {
  outline: 4px solid var(--cor-foco);
  outline-offset: 3px;
  box-shadow: 0 0 0 3px var(--cor-escura);
}
```

É a moldura de duas cores, da Parte 8. O ficheiro completo, com um comentário por regra, é o [estilos.css](../exemplos/frontend/sobrevive-a-noite-com-css/estilos.css) da pasta do exemplo.

### Passo 10: Verificar

Com a folha pronta, repete-se a verificação do tema 02, e acrescentam-se três coisas. Rever: [Verificar uma página](02-html-e-semantica.md#verificar-uma-página).

O foco: com a tecla Tab, passa por "Mobs" e "A primeira noite" e, na segunda página, por "que mobs podes encontrar". A moldura vê-se nas três.

A largura: estreitando a janela, os cartões passam de três por linha para dois, e depois para um. O do Warden passa às vezes mais cedo para a linha de baixo, porque os corações dele não encolhem. O menu passa para baixo do nome quando já não cabem os dois.

O contraste: o branco sobre o cabeçalho tem 16,6 e o texto do céu 10,7. Nos painéis, o texto tem 10 e a ligação 7. Passam todos os 4,5. O céu mede-se com o `background-image` desligado.

## Erros frequentes

### Nenhuma regra funciona

O que se vê: a página tem o aspeto de sempre, como se a folha de estilos não existisse.

Porque acontece: o browser não encontrou o ficheiro. O `href` do `link` não corresponde ao nome do ficheiro, ou falta o `rel="stylesheet"`. Pode também o ficheiro chamar-se `estilos.css.txt`, porque foi criado fora do VS Code.

Como se corrige: compara letra a letra o `href` com o nome do ficheiro, na mesma pasta. No separador Elements, carrega no `body`: se o Styles não mostra nenhuma regra do `estilos.css`, o ficheiro não foi carregado.

### Várias regras deixam de funcionar ao mesmo tempo

O que se vê: várias regras seguidas deixam de funcionar, e outras, mais abaixo, ainda funcionam em parte da página.

Porque acontece: falta a chaveta de fecho de uma regra. O browser lê as regras seguintes como se estivessem dentro da que ficou aberta, e elas só apanham o que está dentro dela.

Como se corrige: procura a primeira regra que falha e confirma as chavetas das que estão acima dela. O VS Code pinta o par quando pões o cursor numa chaveta.

### A regra da classe não apanha nada

O que se vê: os elementos com a classe não mudam, e no separador Styles a regra não aparece.

Porque acontece: no HTML, a classe foi escrita com o ponto, `class=".cartoes"`. Ou, no CSS, o seletor ficou sem ele, `cartoes`. Ou os dois nomes não são iguais, como `cartoes` e `cartões`.

Como se corrige: no HTML, a classe escreve-se sem ponto. No CSS, com ponto. E os nomes têm de ser exatamente iguais, sem acentos.

## Palavras novas deste guia

- Regra: um seletor e, entre chavetas, as declarações, cada uma com a sua propriedade e o seu valor.
- Seletor: a parte da regra que diz a que elementos ela se aplica.
- Estilos do browser: o aspeto de partida que o browser dá a cada elemento. As tuas regras ganham-lhes sempre.
- Classe: um nome que se dá a elementos com o atributo `class`, para o CSS os escolher com um ponto à frente.
- Seletor descendente: dois seletores separados por um espaço, que escolhe os elementos que estão dentro de outros.
- Herança: a passagem de algumas propriedades, como a cor do texto, do pai para os filhos.
- Especificidade: a precisão de um seletor. Entre as tuas regras que discordam, ganha a mais específica.
- Cascata: a forma como o browser escolhe a regra que ganha. Primeiro, as tuas ganham às do browser; depois decide a especificidade e, por fim, a ordem no ficheiro.
- Variável de CSS: um nome, começado por dois hífenes, que guarda um valor para se usar com `var()`.
- Modelo de caixa: a forma de ver cada elemento como uma caixa, com o conteúdo, o espaço interior, a borda e a margem.
- Elemento de bloco: um elemento que começa numa linha nova e ocupa a largura do pai, como o `p`.
- Elemento em linha: um elemento que fica no meio do texto, como o `a`.
- Flexbox: a forma do CSS de arrumar os filhos de um elemento numa linha.
- Contentor: o elemento com `display: flex`, cujos filhos diretos são os itens.
- Fluxo normal: a arrumação que o browser dá às caixas, pela ordem do HTML, em que cada uma ocupa o seu lugar.
- Caixa de referência: a caixa a partir da qual se põe uma caixa com `position: absolute`. É a primeira, a subir na árvore a partir dela, com um `position` diferente de `static`.
- Pseudo-classe: um seletor de estado, como `:hover`, escrito com dois pontos a seguir ao seletor, que o browser aplica conforme o que acontece ao elemento.
- Contraste: a diferença de claridade entre o texto e o fundo, medida de 1 a 21.

As propriedades deste guia, e o que cada uma faz, estão na [folha de consulta de CSS](../consulta/css-formas-e-propriedades.md).

## O que vem a seguir

No tema seguinte, o segundo do Git, guardas o teu site no GitHub.

## Para saber mais

- MDN Web Docs, [CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS), em português do Brasil: cada propriedade explicada, com exemplos que se podem experimentar.
- CSS-Tricks, [A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/), em inglês: todas as propriedades do Flexbox, cada uma com um desenho.
- WebAIM, [Contrast Checker](https://webaim.org/resources/contrastchecker/), em inglês: escreves a cor do texto e a do fundo e vês o contraste.

![Rodapé](../imagens/rodape.png)
