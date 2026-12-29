![Cabeçalho](../imagens/cabecalho.png)

# Responsividade e Grid

Neste guia aprendes a pôr a mesma página a funcionar num telemóvel e num ecrã largo. Impedes que uma imagem ou uma palavra saiam do ecrã. Arrumas cartões em linhas e colunas com a Grid e mudas a arrumação com uma media query. O site do exemplo chama-se Sobrevive à Noite e fala dos mobs, as criaturas do Minecraft.

Usa o CSS do tema 03, sobretudo a largura das caixas, as unidades e o Flexbox. Rever: [A largura de uma caixa e o box-sizing](03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing), [As unidades: px e rem](03-css-e-flexbox.md#as-unidades-px-e-rem) e [Os itens que passam à linha seguinte e crescem](03-css-e-flexbox.md#os-itens-que-passam-à-linha-seguinte-e-crescem). Para praticar: [laboratório](laboratorios/04-responsividade-e-grid-laboratorio.md) e [ficha de exercícios](exercicios/04-responsividade-e-grid-exercicios.md).

## Neste guia

1. [Parte 1: Uma página para todos os ecrãs](#parte-1-uma-página-para-todos-os-ecrãs)
2. [Parte 2: As imagens que se adaptam](#parte-2-as-imagens-que-se-adaptam)
3. [Parte 3: Arrumar com a Grid](#parte-3-arrumar-com-a-grid)
4. [Parte 4: As media queries](#parte-4-as-media-queries)
5. [Parte 5: Testar a página](#parte-5-testar-a-página)
6. [Exemplo guiado: o Sobrevive à Noite adapta-se ao ecrã](#exemplo-guiado-o-sobrevive-à-noite-adapta-se-ao-ecrã)

## Parte 1: Uma página para todos os ecrãs

### Uma página, muitos ecrãs

Estás a jogar no computador e abres o Sobrevive à Noite no telemóvel, para veres quanta vida tem um Creeper. A página foi feita a pensar num ecrã largo. O nome do site aparece cortado à direita, e a página foge para o lado quando passas o dedo.

Uma **página responsiva** é uma página que se adapta à largura do ecrã, com o mesmo HTML e a mesma folha de estilos. No telemóvel, o conteúdo fica numa coluna. Num ecrã largo, aproveita o espaço. Em nenhuma largura sai alguma coisa pelo lado.

O primeiro passo é não fixar larguras. Uma **largura fluida** acompanha a largura do ecrã. Consegue-se com o `max-width`, no lugar do `width`:

```css
.painel {
  max-width: 44rem;
}
```

Os 44rem são 704 píxeis. A caixa cresce com o ecrã até essa largura e depois para:

| Largura do ecrã | Com `width: 44rem` | Com `max-width: 44rem` |
| ---: | --- | --- |
| 320 píxeis | 704 píxeis, e sai do ecrã | 320 píxeis |
| 768 píxeis | 704 píxeis | 704 píxeis |
| 1280 píxeis | 704 píxeis | 704 píxeis |

Escrever `width` é o erro típico, porque no ecrã largo de quem faz a página as duas parecem iguais. Só no telemóvel se vê a diferença.

Os ecrãs não têm só três tamanhos. Para testar, usam-se três larguras como amostras: 320 píxeis para um telemóvel pequeno, 768 para um tablet e 1280 para um portátil. Mas a página tem de funcionar também em todas as larguras pelo meio.

### As ferramentas do programador simulam outros ecrãs

A janela do browser não fica mais estreita do que uns 500 píxeis, e por isso não chega para ver a página como num telemóvel. As ferramentas do programador têm uma **barra de dispositivos**, que mostra a página com a largura que escolheres.

Abres as ferramentas com F12 e ligas a barra com Ctrl+Shift+M, ou Cmd+Shift+M no Mac. Também a ligas no ícone do telemóvel e do tablet, Toggle device toolbar, em cima, à esquerda, na barra das ferramentas. Por cima da página aparece uma barra com Dimensions: Responsive e duas caixas, a largura e a altura, em píxeis. Escreves a largura na primeira, como 320, e a página passa a ter essa largura. Também podes arrastar a margem direita da página.

Na lista Dimensions há nomes de telemóveis, como iPhone SE, com as medidas de cada um. O erro típico é acertar a página para um desses modelos. Ela faz-se para todas as larguras, e por isso a opção Responsive chega.

### A linha do viewport diz ao telemóvel a largura da página

Desde o tema 02, as tuas páginas têm esta linha no `head`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

O **viewport** é a zona da janela onde a página aparece. A linha diz ao browser do telemóvel duas coisas. O viewport tem a largura do ecrã do aparelho, `width=device-width`, e a página começa sem zoom, `initial-scale=1`.

Sem esta linha, o browser de um telemóvel faz de conta que o ecrã tem 980 píxeis. Desenha a página com essa largura e encolhe-a até caber. O texto fica minúsculo, e a página fica com a arrumação dos ecrãs largos. Por isso, a linha vai em todas as páginas, e não só na inicial.

## Parte 2: As imagens que se adaptam

### Uma imagem não pode ser mais larga do que a caixa

O nome do Sobrevive à Noite é um desenho, com `width="368"` no HTML. Num telemóvel com 320 píxeis, não cabe. Passa da margem direita, e a página inteira fica mais larga do que o ecrã.

Esta regra resolve o problema em todas as imagens do site:

```css
img {
  max-width: 100%;
  height: auto;
}
```

O `max-width: 100%` diz que uma imagem nunca passa da largura da caixa onde está. O `height: auto` faz a altura acompanhar a largura, na mesma proporção. São precisas as duas linhas, como se vê no nome do site a 320 píxeis:

| O que a regra tem | Largura | Altura | O que se vê |
| --- | ---: | ---: | --- |
| Nada | 368 | 44 | Sai pela direita |
| Só `max-width: 100%` | 288 | 44 | Cabe, mas a altura não acompanhou |
| As duas linhas | 288 | 34 | Cabe, e o desenho encolheu por igual |

Numa fotografia, uma altura que não acompanha nota-se logo, porque as caras ficam esticadas.

O erro típico é escrever `width: 100%` em vez de `max-width: 100%`. Com o `width`, as imagens pequenas também esticam até à largura da caixa. O Sol do Sobrevive à Noite tem 128 píxeis. Num ecrã de 1280, passava a ter 1248 e tapava a página.

## Parte 3: Arrumar com a Grid

### A Grid arruma em linhas e colunas

Na página dos mobs, cada um tem o seu cartão. Num ecrã de 1280 píxeis, o Flexbox põe três por linha. Com seis mobs, as duas linhas ficam cheias. Junta-se o Zombie, e o sétimo cartão fica sozinho na terceira linha. Cresce até a encher e fica com a largura toda da lista, 1024 píxeis, quando os outros têm 331.

Isto acontece porque o Flexbox arruma numa só direção. Cada linha é tratada à parte, sem olhar para as outras.

A **Grid**, ou grelha, arruma em duas direções: em linhas e em colunas. As colunas são as mesmas para todas as linhas, e os cartões ficam alinhados uns por baixo dos outros. Liga-se no contentor, como o Flexbox, e diz-se que colunas tem:

```css
.cartoes {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1rem;
}
```

O `grid-template-columns` leva as larguras das colunas, separadas por espaços. Três larguras são três colunas. O **fr**, de fração, é uma parte do espaço que sobra depois do `gap`. Numa caixa com 1024 píxeis:

| `grid-template-columns` | Espaço para repartir | Colunas |
| --- | ---: | --- |
| `1fr 1fr` | 1008 | 504 e 504 |
| `1fr 1fr 1fr` | 992 | Cerca de 331 cada |
| `2fr 1fr` | 1008 | 672 e 336 |

Na última linha há três partes: a primeira coluna leva duas, e a segunda leva uma. Por isso, a primeira tem o dobro da largura.

Os cartões entram pela ordem do HTML, da esquerda para a direita e de cima para baixo:

```text
Flexbox: cada linha à parte          Grid: as mesmas colunas
┌────────┐ ┌────────┐ ┌────────┐     ┌────────┐ ┌────────┐ ┌────────┐
│   1    │ │   2    │ │   3    │     │   1    │ │   2    │ │   3    │
└────────┘ └────────┘ └────────┘     └────────┘ └────────┘ └────────┘
┌────────┐ ┌────────┐ ┌────────┐     ┌────────┐ ┌────────┐ ┌────────┐
│   4    │ │   5    │ │   6    │     │   4    │ │   5    │ │   6    │
└────────┘ └────────┘ └────────┘     └────────┘ └────────┘ └────────┘
┌──────────────────────────────┐     ┌────────┐
│              7               │     │   7    │
└──────────────────────────────┘     └────────┘
```

No Flexbox, o cartão 7 estica até ocupar a linha toda. Na Grid, fica na primeira coluna, por baixo do 4, com a largura dos outros.

O teclado e o leitor de ecrã continuam a seguir a ordem do HTML. O Flexbox continua a servir para o que se arruma numa só direção, como o cabeçalho e o menu.

### O minmax e o auto-fill escolhem o número de colunas

Três colunas fixas servem num ecrã largo, mas não num telemóvel. A 320 píxeis, cada coluna devia ter uns 85. Palavras como "Esqueleto" não cabem nisso. As colunas alargam e empurram a página para o lado.

O que se quer é tantas colunas quantas couberem, cada uma com uma largura mínima:

```css
.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
  gap: 1rem;
}
```

Lê-se de dentro para fora. O `minmax(17rem, 1fr)` é uma coluna com 17rem, no mínimo, que cresce para repartir o espaço que sobra. O `repeat` repete uma coluna: `repeat(3, 1fr)` é o mesmo que `1fr 1fr 1fr`. No lugar do número está `auto-fill`, que quer dizer encher. O browser repete a coluna tantas vezes quantas couberem na caixa.

A lista tem 1rem de `padding` de cada lado e não passa de 66rem. Num ecrã de 768 píxeis, sobram 736 para os cartões. Os 17rem são 272 píxeis. O browser faz esta conta:

| Colunas | De que largura precisam | Cabem em 736? |
| ---: | --- | --- |
| 1 | 272 | Sim |
| 2 | 272 + 16 + 272 = 560 | Sim |
| 3 | 272 + 16 + 272 + 16 + 272 = 848 | Não |

Ficam duas, que crescem até encher os 736. Cada cartão fica com 360 píxeis. A mesma linha de CSS dá uma coluna num telemóvel e três num portátil:

| Largura do ecrã | Espaço dos cartões | Colunas | Largura de cada cartão |
| ---: | ---: | ---: | ---: |
| 320 píxeis | 288 | 1 | 288 |
| 768 píxeis | 736 | 2 | 360 |
| 1280 píxeis | 1024 | 3 | 331 |

O erro típico é achar que os cartões ficam com 17rem. Essa é a largura mínima, que decide quantos cabem. Depois, o `1fr` fá-los crescer.

<details>
<summary>Para ires mais longe: o auto-fit, o min e as células que ocupam várias colunas</summary>

Com o `auto-fill`, as colunas que cabem existem mesmo vazias. Se couberem três colunas e houver só dois cartões, a terceira fica vazia. Com `auto-fit` no lugar de `auto-fill`, as colunas vazias desaparecem, e os dois cartões crescem até encher a linha.

Numa caixa mais estreita do que 17rem, uma coluna com esse mínimo sai da caixa. O `min(17rem, 100%)` escolhe a mais pequena das duas medidas, e a coluna passa a caber: `minmax(min(17rem, 100%), 1fr)`.

Um item da grelha pode ocupar mais do que uma coluna, com `grid-column: span 2`.

</details>

### Um texto comprido não pode sair da caixa

O browser só muda de linha entre duas palavras. Um endereço não tem espaços, e um grito também não. Alguém escreve no cartão do Creeper "Faz SSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS e rebenta". Num telemóvel, essa palavra é mais larga do que o cartão. Sai pela direita, e a página volta a fugir para o lado.

A propriedade `overflow-wrap: anywhere` deixa o browser partir uma palavra em qualquer sítio, mas só quando ela não cabe na linha. As outras continuam inteiras. Como se herda, escreve-se uma vez, no `body`, e vale para o texto todo:

```css
body {
  overflow-wrap: anywhere;
}
```

Numa grelha, a palavra comprida faz ainda outro estrago. Uma coluna de `1fr` nunca fica mais estreita do que a palavra mais comprida que tem. Imagina dois painéis lado a lado, com `1fr 1fr`, que deviam ter 384 píxeis cada. Num deles, alguém escreve a mesma palavra num item de uma lista:

| O `body` | A coluna da palavra | A outra coluna |
| --- | ---: | ---: |
| Sem `overflow-wrap` | Cerca de 470 | Cerca de 300 |
| Com `overflow-wrap: anywhere` | 384 | 384 |

O erro típico é pôr `overflow: hidden`, que corta o que sai da caixa. A barra horizontal desaparece, mas o resto da palavra também, e ninguém o consegue ler.

## Parte 4: As media queries

### Uma media query muda a arrumação a partir de uma largura

A página "A primeira noite" tem dois painéis: o que fazer antes de escurecer e quanto dura cada parte do dia. Num ecrã largo, ficam melhor lado a lado, para se ver o tempo ao lado dos passos. Num telemóvel, têm de ficar um por baixo do outro.

O `auto-fill` sozinho não chega. Cada painel precisa de 24rem, ou as linhas da tabela partem-se. Um telemóvel não tem essa largura, e a coluna de 24rem saía do ecrã. É preciso uma arrumação para os ecrãs estreitos e outra para os largos.

Uma **media query** é um bloco de CSS que só se aplica quando o viewport cumpre uma condição, como ter pelo menos uma certa largura:

```css
.paineis {
  display: grid;
  gap: 1rem;
}

@media (min-width: 51rem) {
  .paineis {
    grid-template-columns: 1fr 1fr;
  }
}
```

A primeira regra vale sempre. Não diz que colunas há, e por isso a grelha tem uma só. O `@media (min-width: 51rem)` quer dizer "quando o viewport tiver 51rem ou mais". Os 51rem são 816 píxeis:

| Viewport | `min-width: 51rem` | Colunas |
| ---: | --- | ---: |
| 320 píxeis | Falso | 1 |
| 815 píxeis | Falso | 1 |
| 816 píxeis | Verdadeiro | 2 |
| 1280 píxeis | Verdadeiro | 2 |

Esta forma de escrever chama-se **começar pelo ecrã estreito**. As regras de base são as do telemóvel, o caso mais simples. As media queries com `min-width` só acrescentam o que muda nos ecrãs mais largos.

A media query fica no fim da folha de estilos. Quando ela e outra regra com o mesmo seletor mudam a mesma propriedade, ganha a que vem depois, como no tema 03. Rever: [A ordem no ficheiro: a última regra ganha](03-css-e-flexbox.md#a-ordem-no-ficheiro-a-última-regra-ganha).

Nem tudo precisa de uma media query. O cabeçalho, com o `flex-wrap`, e os cartões, com o `auto-fill`, já se adaptam sozinhos.

### O ponto de mudança escolhe-se pelo conteúdo

O **ponto de mudança** é a largura onde uma media query começa a valer. O erro típico é usar 768 píxeis, porque é a largura de um tablet. Há telemóveis, tablets e portáteis de todas as larguras, e uma lista de aparelhos fica sempre incompleta. No Sobrevive à Noite, a 768 píxeis, as linhas da tabela partiam-se.

O que interessa é a largura a partir da qual o conteúdo cabe na arrumação nova. Há duas formas de a encontrar.

A primeira é fazer a conta. Cada painel precisa de 24rem para as linhas da tabela não se partirem:

| Parte | Largura |
| --- | ---: |
| Dois painéis de 24rem | 48rem |
| O espaço entre os dois | 1rem |
| O `padding` da caixa, à esquerda e à direita | 2rem |
| Total | 51rem |

A segunda é olhar. Escreves a media query com um valor baixo, de experiência. Na barra de dispositivos, estreitas a página aos poucos, a partir de uma largura grande. Paras quando o conteúdo deixa de caber na arrumação larga. Divides por 16 a última largura em que ainda cabia, para a passar a `rem`, e arredondas para cima.

O ponto de mudança escreve-se em `rem`, e não em píxeis. Quem aumenta a letra nas definições do browser fica com o `rem` maior. Assim, a arrumação larga só aparece quando o texto maior também cabe nela.

## Parte 5: Testar a página

### A página testa-se em várias larguras, com o zoom e com o teclado

Uma página responsiva não se dá por pronta numa só largura. Para cada página do site, faz-se esta verificação:

1. Na barra de dispositivos, as larguras de 320, 768 e 1280 píxeis, e as do meio, arrastando a margem da página devagar.
2. Em nenhuma largura aparece uma barra de deslocamento horizontal, nem a página mexe para o lado.
3. Com a barra de dispositivos desligada, o zoom do browser a 200%, com Ctrl e a tecla +, ou Cmd e + no Mac. A página continua a ler-se. Numa janela de 1280 píxeis, passa a ter 640, e as media queries respondem a isso.
4. Com um texto mais comprido do que o previsto, nada sai da caixa. Com mais um item numa lista de cartões, a arrumação continua certa.
5. Com a tecla Tab, o foco passa pelas ligações pela ordem do HTML, e vê-se, em todas as larguras.

Quando a página mexe para o lado, há uma caixa mais larga do que o ecrã. Para a encontrar, no separador Elements, passa o rato pelos elementos, de fora para dentro. O browser pinta cada um na página, e o que procuras é o que passa da margem direita. No separador Computed, vês a largura dele.

Um defeito encontrado regista-se em quatro linhas. Assim, quem ler o registo consegue repetir o teste e confirmar que o defeito desapareceu:

```text
Defeito: o nome do site sai pela direita, e a página mexe para o lado.
Largura: 320 píxeis.
Causa: a imagem tem width="368" no HTML, e só há 288 píxeis livres.
Correção: a regra img, com max-width: 100% e height: auto.
```

## Exemplo guiado: o Sobrevive à Noite adapta-se ao ecrã

Parte-se do [Sobrevive à Noite com CSS](../exemplos/frontend/sobrevive-a-noite-com-css/README.md), duas páginas feitas com o CSS do tema 03. No fim, funcionam em todas as larguras. A versão acabada está na pasta [sobrevive-a-noite-responsivo](../exemplos/frontend/sobrevive-a-noite-responsivo/README.md).

### Passo 1: Decidir a arrumação em cada largura

Antes de mexer no CSS, desenham-se os dois wireframes da página "A primeira noite", o estreito e o largo:

```text
Ecrã estreito                Ecrã largo
┌───────────────────────┐    ┌──────────────────────────────────────────┐
│ NOME                  │    │ NOME             Mobs   A primeira noite │
│ Mobs  A primeira noite│    ├──────────────────────────────────────────┤
├───────────────────────┤    │ Título                               Sol │
│ Título                │    ├────────────────────┬─────────────────────┤
│ Sol                   │    │ Antes de escurecer │ Quanto tempo tens   │
├───────────────────────┤    │ (cinco passos)     │ (tabela)            │
│ Antes de escurecer    │    └────────────────────┴─────────────────────┘
│ (cinco passos)        │
├───────────────────────┤
│ Quanto tempo tens     │
│ (tabela)              │
└───────────────────────┘
```

A ordem de leitura é a mesma nos dois: o nome, o menu, o título, os passos e a tabela. Só muda o que fica lado a lado. Rever: [O wireframe estreito e o largo têm a mesma ordem de leitura](01-web-e-planeamento.md#o-wireframe-estreito-e-o-largo-têm-a-mesma-ordem-de-leitura).

### Passo 2: Testar antes de mudar

Abrem-se as duas páginas da pasta de partida na barra de dispositivos, nas três larguras de amostra. Para o teste do item a mais, copia-se um cartão e chama-se-lhe Zombie. O que se encontra:

| Largura | O que está mal |
| ---: | --- |
| 320 píxeis | O nome do site sai do ecrã, e a página tem 384 píxeis |
| 320 píxeis | Os corações do Warden alargam o cartão dele, que passa do ecrã |
| 768 píxeis | O cartão do Zombie fica sozinho na linha e estica até a encher |
| 1280 píxeis | Os painéis ficam um por baixo do outro, com espaço vazio dos dois lados |

### Passo 3: As imagens e as palavras compridas

Uma linha no `body` e uma regra nova protegem o site todo:

```css
body {
  /* As regras do tema 03 ficam; esta linha junta-se no fim. */
  overflow-wrap: anywhere;
}

img {
  max-width: 100%;
  height: auto;
}
```

A 320 píxeis, o nome do site encolhe e cabe. Os corações do Warden também, e o cartão dele volta à largura dos outros. Os corações dos outros mobs não mudam, porque já cabiam.

### Passo 4: Os cartões numa grelha

A regra dos cartões troca o Flexbox pela Grid. A regra que dava a cada cartão o `flex-basis: 17rem` e o `flex-grow: 1` sai, porque só serve no Flexbox. Os 17rem passam para o `minmax`:

```css
.cartoes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
  gap: var(--espaco);
  max-width: 66rem;
  margin: 0 auto;
  padding: 2rem var(--espaco);
  list-style: none;
}
```

O cartão do Zombie fica agora com a largura dos outros, em todas as larguras de ecrã. Era só para o teste, e sai da página.

### Passo 5: Uma caixa para os dois painéis

Para ficarem lado a lado, os painéis têm de ser filhos do mesmo contentor de grelha. O `main` não serve, porque também tem o céu com o título. Os dois passam para dentro de uma caixa nova, em `primeira-noite.html`:

```text
main
├── section.ceu         o título e o Sol
└── div.paineis         a grelha dos dois painéis
    ├── section.painel  Antes de escurecer
    └── section.painel  Quanto tempo tens
```

É um `div`, porque não diz nada sobre o conteúdo. Só serve para o CSS arrumar os painéis. No `estilos.css`, a regra do `painel` com o `max-width: 44rem` sai, e entra a da caixa:

```css
.paineis {
  display: grid;
  gap: var(--espaco);
  max-width: 66rem;
  margin: 0 auto;
  padding: 2rem var(--espaco);
}
```

A caixa tem a largura máxima dos cartões da página inicial. Os painéis continuam um por baixo do outro.

### Passo 6: A media query

No fim do `estilos.css`, a media query dá duas colunas à caixa, a partir dos 51rem calculados na Parte 4:

```css
@media (min-width: 51rem) {
  .paineis {
    grid-template-columns: 1fr 1fr;
  }
}
```

A 815 píxeis, os painéis estão um por baixo do outro. A 816, ficam lado a lado, com 384 píxeis cada, e nenhuma linha da tabela se parte.

A folha acabada tem outra media query, a partir de 66rem, que alinha o céu com os cartões. O comentário dela explica a conta.

### Passo 7: Verificar

Repete-se o teste da Parte 5 nas duas páginas:

| Largura | Os cartões | Os dois painéis | Mexe para o lado |
| ---: | --- | --- | --- |
| 320 píxeis | Um por linha | Um por baixo do outro | Não |
| 768 píxeis | Dois por linha | Um por baixo do outro | Não |
| 816 píxeis | Dois por linha | Lado a lado | Não |
| 1280 píxeis | Três por linha | Lado a lado | Não |

Com o zoom a 200%, uma janela de 1280 píxeis fica com 640. Os painéis voltam a ficar um por baixo do outro. Com a tecla Tab, o foco passa pelas duas ligações do menu e, na página "A primeira noite", acaba em "que mobs podes encontrar".

## Erros frequentes

### A media query nunca se aplica

O que se vê: em nenhuma largura a arrumação muda. No separador Styles, a declaração de dentro da media query aparece riscada.

Porque acontece: uma regra com o mesmo seletor, mais abaixo na folha, dá outro valor à mesma propriedade, e ganha por vir depois.

Como se corrige: passa a media query para o fim da folha de estilos, depois de todas as regras com o mesmo seletor.

### As colunas não aparecem

O que se vê: o `grid-template-columns` está escrito, mas os cartões continuam uns por baixo dos outros. Ou o texto de cada cartão fica em colunas estranhas.

Porque acontece: o `display: grid` e o `grid-template-columns` estão no `li`, em vez do `ul`. A grelha liga-se no contentor, e são os filhos dele que se arrumam.

Como se corrige: passa as duas declarações para a regra do contentor, como `.cartoes`.

## Palavras novas deste guia

- Página responsiva: uma página que se adapta à largura do ecrã, com o mesmo HTML e a mesma folha de estilos.
- Largura fluida: uma largura que acompanha a do ecrã, com `max-width` em vez de `width`.
- Barra de dispositivos: a parte das ferramentas do programador que mostra a página com a largura que escolheres.
- Viewport: a zona da janela onde a página aparece.
- Grid: a forma de arrumar os filhos de uma caixa em linhas e colunas, com `display: grid`.
- fr: uma parte do espaço que sobra numa grelha, depois do `gap`.
- Media query: um bloco de CSS que só se aplica quando o viewport cumpre uma condição, como ter pelo menos uma certa largura.
- Começar pelo ecrã estreito: escrever as regras de base para o telemóvel e acrescentar, com media queries, o que muda nos ecrãs largos.
- Ponto de mudança: a largura onde uma media query começa a valer, escolhida pelo conteúdo.

As propriedades novas, e o que cada uma faz:

- `max-width: 100%` numa imagem: a imagem nunca passa da largura da caixa. `height: auto`: a altura acompanha a largura, na mesma proporção.
- `overflow-wrap: anywhere`: parte uma palavra só quando ela não cabe na linha.
- `display: grid`: liga a grelha no contentor.
- `grid-template-columns`: diz as colunas da grelha e a largura de cada uma.
- `repeat(3, 1fr)`: três colunas iguais. `repeat(auto-fill, minmax(17rem, 1fr))`: tantas colunas quantas couberem, cada uma com pelo menos 17rem.
- `@media (min-width: 51rem) { }`: as regras de dentro só valem com o viewport de 51rem ou mais.

## O que vem a seguir

No tema 05, revês o teu site para quem só usa o teclado e comparas o teu CSS com o de um framework.

## Para saber mais

- MDN Web Docs, [Conceitos básicos do layout em grid](https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout), em português do Brasil: a Grid, com exemplos que se podem experimentar.
- MDN Web Docs, [Usando media queries](https://developer.mozilla.org/pt-BR/docs/Web/CSS/CSS_media_queries/Using_media_queries), em português do Brasil: as media queries e as condições que podem ter.
- Chrome for Developers, [Device mode](https://developer.chrome.com/docs/devtools/device-mode), em inglês: a barra de dispositivos do Chrome, com imagens.

![Rodapé](../imagens/rodape.png)
