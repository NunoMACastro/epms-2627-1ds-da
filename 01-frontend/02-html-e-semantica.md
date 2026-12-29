![Cabeçalho](../imagens/cabecalho.png)

# HTML e semântica

Neste guia escreves páginas com HTML. Escolhes cada elemento pelo que o conteúdo é, e não pelo aspeto que tem. No fim, sabes verificar uma página, mesmo quando o browser esconde os erros. O exemplo é o Sobrevive à Noite, um site sobre os mobs do Minecraft, as criaturas do jogo.

Usa o que viste no guia 01. Rever: [O browser constrói uma árvore, o DOM](01-web-e-planeamento.md#o-browser-constrói-uma-árvore-o-dom), [O esqueleto de uma página](01-web-e-planeamento.md#o-esqueleto-de-uma-página) e [O wireframe](01-web-e-planeamento.md#o-wireframe). Para praticar: [laboratório](laboratorios/02-html-e-semantica-laboratorio.md) e [ficha de exercícios](exercicios/02-html-e-semantica-exercicios.md).

## Neste guia

1. [Parte 1: Escrever HTML](#parte-1-escrever-html)
2. [Parte 2: A página e o texto](#parte-2-a-página-e-o-texto)
3. [Parte 3: Ligações e imagens](#parte-3-ligações-e-imagens)
4. [Parte 4: As zonas da página](#parte-4-as-zonas-da-página)
5. [Parte 5: Tabelas](#parte-5-tabelas)
6. [Parte 6: Erros e verificação](#parte-6-erros-e-verificação)
7. [Exemplo guiado: o Sobrevive à Noite só com HTML](#exemplo-guiado-o-sobrevive-à-noite-só-com-html)

## Parte 1: Escrever HTML

### O que é o HTML

Nestas quatro linhas, vês logo um título, o título de uma parte e uma lista de passos:

```text
A primeira noite, sem morrer
Antes de escurecer
Parte uns troncos e faz tábuas.
Procura três ovelhas.
```

O browser não vê nada disso. Antes de continuares, prevê: se guardasses este texto num ficheiro `.html` e o abrisses no browser, aparecia em quatro linhas?

Não aparece. O browser junta tudo seguido, com um espaço no sítio de cada mudança de linha:

```text
A primeira noite, sem morrer Antes de escurecer Parte uns troncos e faz tábuas. Procura três ovelhas.
```

Falta dizer-lhe o que é cada pedaço. É para isso que serve o HTML, a *HyperText Markup Language*, linguagem de marcação de hipertexto.

**Hipertexto** é texto com ligações para outros textos. Carregas numa palavra sublinhada e passas para outra página.

**Marcação** é pôr marcas num texto para dizer o que cada pedaço é, como quem pinta os títulos com um marcador. No HTML, as marcas escrevem-se no próprio texto:

```html
<h1>A primeira noite, sem morrer</h1>
<h2>Antes de escurecer</h2>
<ol>
  <li>Parte uns troncos e faz tábuas.</li>
  <li>Procura três ovelhas.</li>
</ol>
```

Agora aparecem um título grande (`h1`), um título mais pequeno (`h2`) e uma lista numerada (`ol`) com dois itens (`li`). As palavras são as mesmas. O que mudou foi que cada pedaço passou a dizer o que é.

O HTML não é uma linguagem de programação. Não dá ordens ao computador nem toma decisões: descreve o conteúdo, e o browser mostra-o.

### Etiquetas e elementos

Cada marca do HTML é uma **etiqueta** (em inglês, *tag*): uma palavra entre os sinais `<` e `>`. A etiqueta de fecho é igual à de abertura, com uma barra antes do nome. No ficheiro, um elemento é tudo junto, da etiqueta de abertura à de fecho:

```html
<h1>A primeira noite, sem morrer</h1>
```

| Parte | Neste exemplo | O que é |
| --- | --- | --- |
| Etiqueta de abertura | `<h1>` | Marca o início do elemento |
| Conteúdo | `A primeira noite, sem morrer` | O texto que o elemento marca |
| Etiqueta de fecho | `</h1>` | Marca o fim do elemento, com a barra |
| Elemento | Tudo, do `<h1>` ao `</h1>` | Um título de primeiro nível |

A etiqueta é a marca que escreves, e o elemento é a coisa marcada. Quando dizes "esta página tem três parágrafos", contas elementos. Quando dizes "esqueci-me de fechar a etiqueta", falas da marca que falta.

<details>
<summary>Para ires mais longe: outras formas de escrever etiquetas</summary>

O HTML não distingue maiúsculas de minúsculas nos nomes das etiquetas: `<H1>` e `<h1>` são a mesma coisa. Nos anos 90 escrevia-se em maiúsculas, e hoje a convenção é escrever tudo em minúsculas.

Em código de outras pessoas vais encontrar às vezes `<img ... />`, com uma barra antes do `>`. O HTML aceita essa barra, mas ela não faz nada, e nos materiais da disciplina não a usamos.

</details>

### Atributos

Numa ligação, vês o texto em que se carrega, mas não vês para onde ela leva. O destino é um **atributo**: uma informação extra sobre um elemento, escrita na etiqueta de abertura, com a forma `nome="valor"`.

```html
<a href="primeira-noite.html">A primeira noite</a>
```

Na página aparece só "A primeira noite". O `a` é o elemento, uma ligação. O `href` é o nome do atributo, e `primeira-noite.html` é o valor, o destino.

Uma imagem escreve-se só com atributos. O `src` diz qual é o ficheiro, e o `alt` descreve a imagem:

```html
<img src="imagens/corte-do-mundo.svg" alt="Corte do mundo" width="320" height="240">
```

A imagem não tem texto lá dentro, e por isso não tem conteúdo nem etiqueta de fecho: não existe `</img>`. Um elemento assim chama-se **elemento vazio**.

Os atributos seguem quatro regras:

- escrevem-se na etiqueta de abertura, e nunca na de fecho;
- se houver mais do que um, separam-se com espaços;
- o valor vai entre aspas duplas: sem elas, um espaço no meio do valor corta-o;
- cada elemento aceita os seus: `href` faz sentido numa ligação, e não num título.

### Comentários

Um **comentário** é uma nota para quem lê o código, escrita entre `<!--` e `-->`. O browser ignora-o:

```html
<!-- Só o Warden tem ligação, porque é o único com página própria. -->
<h2><a href="warden.html">Warden</a></h2>
```

Na página aparece só "Warden". Um comentário bom explica uma decisão que o código sozinho não explica. Qualquer pessoa o lê, se abrir o código da página no browser. Por isso, nunca escrevas num comentário o que não escreverias na própria página.

### Elementos dentro de elementos

Para marcar uma frase importante a meio de um parágrafo, pões um elemento dentro do outro. A isto chama-se **aninhar** elementos:

```html
<p>Tem 250 corações. <strong>Não lutes com ele.</strong></p>
```

O elemento `strong`, que marca o que é importante, está dentro do parágrafo, o elemento `p`. Os dois são **pai e filho**: o `p` é o pai do `strong`, e o `strong` é filho do `p`.

Fecha-se primeiro o que se abriu por último, como os parênteses em Matemática: em `[ ( 2 + 3 ) × 4 ]`, o curvo abre depois do reto e fecha antes dele.

```html
<!-- Certo: o strong abriu dentro do p e fecha dentro do p. -->
<p>É cego, mas <strong>ouve-te</strong>.</p>

<!-- Errado: o p fecha antes do strong, que abriu depois dele. -->
<p>É cego, mas <strong>ouve-te.</p></strong>
```

Uma página inteira é feita de elementos dentro de elementos, que o browser transforma na árvore do DOM.

### A indentação mostra o que está dentro de quê

Nos exemplos deste guia, um elemento que está dentro de outro começa um pouco mais à direita. Esses espaços no início das linhas são a **indentação**. O browser ignora-os: servem para as pessoas verem quem está dentro de quem. Nos materiais usamos dois espaços por nível.

Com indentação, uma etiqueta de fecho fora do sítio salta à vista, porque fica desalinhada da sua etiqueta de abertura. O VS Code indenta o ficheiro inteiro com o comando Format Document: Shift+Alt+F no Windows e Shift+Option+F no Mac.

### Espaços e mudanças de linha

O browser troca cada grupo de espaços e de mudanças de linha por um só espaço. Estes dois parágrafos ficam iguais no ecrã:

```html
<p>O dia dura 10 minutos, e tu tens 10 corações.</p>

<p>
  O dia dura 10 minutos,
  e tu      tens 10 corações.
</p>
```

Os dois mostram "O dia dura 10 minutos, e tu tens 10 corações.", numa só linha. Por isso podes partir um parágrafo comprido por várias linhas no ficheiro. Mas um Enter no ficheiro não muda de linha na página. Para um parágrafo novo, precisas de um `p` novo.

Para mudar de linha dentro do mesmo parágrafo há o `br`, outro elemento vazio. Usa-se quando a mudança de linha faz parte do conteúdo, como nas coordenadas de um sítio:

```html
<p>
  A minha casa<br>
  X: 120, Z: -340
</p>
```

O parágrafo aparece em duas linhas, por causa do `br`, e não do Enter. O erro típico é empilhar vários `br` para afastar blocos de texto. Afastar coisas é aspeto, e o aspeto é trabalho do CSS.

## Parte 2: A página e o texto

### O esqueleto completo de uma página

O esqueleto do guia 01 tinha só as partes principais. Todas as páginas das aulas começam com este, completo:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mobs | Sobrevive à Noite</title>
  </head>
  <body>
    <!-- Aqui vai tudo o que aparece na página. -->
  </body>
</html>
```

A janela fica em branco, e o separador do browser mostra "Mobs | Sobrevive à Noite".

O `<!doctype html>` vai sempre na primeira linha. Sem ele, o browser imita os browsers antigos e desenha algumas coisas de maneira estranha.

O atributo `lang` diz em que língua está o conteúdo: `pt-PT` é português de Portugal, `pt-BR` é português do Brasil e `en` é inglês. Usa-o, por exemplo, um leitor de ecrã, o programa que lê a página em voz alta a quem não a vê. O erro típico vem do atalho do VS Code, um `!` seguido de Tab, que escreve `lang="en"`. No ecrã não se nota nada, mas o teu português é lido com pronúncia inglesa. Enquanto aprendes, escreve o esqueleto à mão.

<details>
<summary>Para ires mais longe: porque existe o doctype</summary>

Nos anos 90, cada browser desenhava as páginas à sua maneira, e os sites foram feitos a contar com esses defeitos. Quando os browsers passaram a seguir as regras oficiais, os sites antigos ficariam desarrumados. A solução foi esta: se a página começa com o doctype, o browser segue as regras modernas. Se não começa, entra num modo de compatibilidade, que imita os browsers antigos.

</details>

### O que vai no head

O `head` leva sempre três elementos, por esta ordem:

| Elemento | O que faz | Se faltar |
| --- | --- | --- |
| `<meta charset="utf-8">` | Diz com que tabela se transformam em letras os números guardados no ficheiro | As letras acentuadas podem aparecer trocadas, como `Ã§` no lugar de `ç` |
| `<meta name="viewport" ...>` | Diz ao telemóvel que use a largura verdadeira do ecrã | No telemóvel, a página aparece encolhida, e é preciso fazer zoom |
| `<title>` | Dá o título que aparece no separador, nos favoritos, no histórico e nos motores de pesquisa | O separador mostra o nome do ficheiro |

A **UTF-8** é a tabela usada em quase toda a Web, com as letras de todas as línguas. A linha dela vai em primeiro lugar, porque o browser precisa da tabela antes de ler o resto. O ficheiro também tem de estar guardado em UTF-8. É o que o VS Code faz, e mostra-o na barra de baixo.

Cada página tem um `title` diferente. Nos materiais tem a forma `Página | Site`, como `Mobs | Sobrevive à Noite` ou `Warden | Sobrevive à Noite`. A parte que muda vem primeiro, porque o browser corta os títulos quando há muitos separadores abertos.

<details>
<summary>Para ires mais longe: porque os telemóveis encolhem as páginas</summary>

Quando apareceram os telemóveis com um browser completo, quase todos os sites tinham sido feitos para ecrãs de computador. Para não os estragar, os telemóveis passaram a fingir que tinham um ecrã de cerca de 980 píxeis, e encolhiam a página até caber. A linha do `viewport` diz ao telemóvel que deixe de fingir.

</details>

### Títulos: de h1 a h6

Os títulos dizem como a página está dividida. Há seis níveis, do `h1`, o mais importante, ao `h6`. O `h` vem de *heading*, título em inglês. Juntos, formam o **índice** da página:

- o `h1` é o assunto da página inteira, e nas nossas páginas há um só;
- cada `h2` é o título de uma grande parte da página;
- cada `h3` é o título de uma parte dentro de um `h2`, e assim por diante.

A descer, não se saltam níveis: depois de um `h2` vem outro `h2` ou um `h3`, e nunca um `h4`. A subir pode saltar-se: depois de um `h4`, um `h2` começa uma parte nova.

Este é o índice da ficha do Warden, com a indentação a mostrar os níveis:

```text
h1  Warden
    h2  Como te encontra
    h2  O que fazer quando ele aparece
    h2  Saber mais
    h2  Vale a pena matá-lo?
```

E este tem dois problemas:

```text
h1  Sobrevive à Noite
h1  Warden
    h3  Como te encontra
    h3  O que fazer quando ele aparece
```

Há dois `h1`, e a página parece ter dois assuntos. O assunto é o Warden, e não o nome do site. E há um salto de `h1` para `h3`, como se faltasse um título pelo meio.

O erro típico é escolher o título pelo tamanho da letra: um `h4`, "porque fica do tamanho certo". O tamanho muda-se no CSS. O nível escolhe-se pelo lugar do título no índice, que tem de fazer sentido sozinho.

### Parágrafos e texto com significado

O texto corrido vai em parágrafos, com o elemento `p`. Dentro de um parágrafo, dois elementos dão significado a palavras soltas:

- o `strong` marca o que é importante, como um aviso, e aparece a negrito;
- o `em` marca a palavra que tem a força da frase, e aparece em itálico.

```html
<p>Tem 250 corações. <strong>Não lutes com ele.</strong></p>
<p>Não disse que ele te vê. Disse que te <em>ouve</em>.</p>
```

"Não lutes com ele." aparece a negrito, porque é o aviso. "ouve" aparece em itálico, porque é a palavra que muda o sentido da frase.

O erro típico é usar o `strong` só para engrossar a letra. Para mudar só o aspeto, usa-se o CSS.

<details>
<summary>Para ires mais longe: os elementos b e i</summary>

Existem também os elementos `b` e `i`, que põem o texto a negrito e em itálico com um significado muito fraco. O `b` só chama a atenção para umas palavras, e o `i` marca um tom diferente, como uma palavra estrangeira. Nas aulas usamos o `strong` para a importância e o `em` para a ênfase.

</details>

### Listas

Há dois tipos de lista, e cada item, nos dois, é um `li` (de *list item*):

- a **lista não ordenada**, `ul` (de *unordered list*), para itens cuja ordem não importa;
- a **lista ordenada**, `ol` (de *ordered list*), para itens cuja ordem importa.

```html
<ul>
  <li>É cego, mas sente as vibrações dos teus passos.</li>
  <li>De perto, também te cheira.</li>
</ul>

<ol>
  <li>Agacha-te e não corras.</li>
  <li>Atira uma bola de neve para longe.</li>
  <li>Afasta-te agachado, para o lado contrário.</li>
</ol>
```

Na `ul`, cada item tem uma bolinha à frente. Na `ol`, o browser põe os números sozinho, pela ordem dos `li`.

Para escolher, faz o teste da troca: se trocares dois itens de lugar, a informação fica errada? As duas maneiras de o Warden te encontrar trocam-se à vontade. Os passos para lhe escapar, não: se te afastares antes de te agachares, ele já te ouviu.

Dentro de um `ul` ou de um `ol` só podem estar elementos `li`, e um `li` está sempre dentro de um deles. Uma lista dentro de outra vai dentro de um `li`:

```html
<ul>
  <li>
    Hostis
    <ul>
      <li>Creeper</li>
      <li>Esqueleto</li>
    </ul>
  </li>
  <li>Pacíficos</li>
</ul>
```

"Creeper" e "Esqueleto" aparecem por baixo de "Hostis", mais afastados da margem e com uma bolinha vazia.

O erro típico é fazer a lista com parágrafos e um hífen à frente. No ecrã parece uma lista, mas o browser só vê parágrafos soltos.

## Parte 3: Ligações e imagens

### Uma ligação leva a outro sítio

Uma **ligação** (em inglês, *link*) escreve-se com o elemento `a` e o atributo `href`, que diz o destino:

```html
<p>Antes de saíres de dia, vê <a href="index.html">que mobs podes encontrar</a>.</p>
```

Na frase, "que mobs podes encontrar" aparece sublinhado e azul. O `index.html` não aparece.

O conteúdo do `a` é o **texto da ligação**, e diz para onde ela leva. O erro típico é o "clica aqui". Quem passa os olhos pela página à procura de onde carregar tem de ler a frase toda. E um leitor de ecrã pode mostrar só a lista das ligações: dez "clica aqui" não dizem nada. Em vez de "Para veres os mobs, clica aqui", põe a ligação nas palavras que dizem o destino.

### Caminhos relativos

Para ligar a outra página do teu site, ou mostrar uma imagem dele, dá-se um **caminho relativo**. Diz onde está o ficheiro, a partir do ficheiro onde estás.

```text
sobrevive-a-noite/
├── index.html
├── primeira-noite.html
├── warden.html
└── imagens/
    ├── corte-do-mundo.svg
    └── sol.svg
```

| Onde está o ficheiro que queres | O que escreves | Exemplo, a partir do `index.html` |
| --- | --- | --- |
| Na mesma pasta | Só o nome | `href="warden.html"` |
| Numa pasta dentro desta | A pasta, uma barra e o nome | `src="imagens/sol.svg"` |

Para subir uma pasta, escrevem-se dois pontos finais seguidos, `..`, que querem dizer "a pasta de cima". Se a ficha do Warden estivesse numa pasta `mobs`, a ligação de volta era `href="../index.html"`. Para o Sol, subia-se e voltava-se a descer: `src="../imagens/sol.svg"`. Cada `../` sobe um nível.

Três regras evitam quase todos os problemas com caminhos:

- nunca uses o caminho completo do teu disco, como `C:\Users\Ana\Desktop\site\foto.jpg`, porque só funciona no teu computador;
- nos caminhos da Web usa-se a barra `/`, mesmo no Windows, onde o explorador de ficheiros mostra `\`;
- os nomes dos ficheiros e das pastas vão em minúsculas, sem espaços e sem acentos, com hífenes entre as palavras, como `primeira-noite.html`.

A última regra tem uma razão escondida. No Windows, `Foto.JPG` e `foto.jpg` são o mesmo ficheiro. Num servidor, que quase sempre usa Linux, são dois ficheiros diferentes. Uma imagem que aparece na escola pode deixar de aparecer quando o site é publicado.

### O destino de uma ligação

Para levar a outro site, o caminho relativo não chega, porque a página não está na tua pasta. Dá-se um **endereço absoluto**, o endereço completo, que começa por `https://`:

```html
<p>Os números todos estão na <a href="https://minecraft.wiki/w/Warden">página do Warden na Minecraft Wiki</a>, em inglês.</p>
```

Ao carregar em "página do Warden na Minecraft Wiki", o browser sai do teu site e abre a página da wiki.

O erro típico é escrever `href="minecraft.wiki/w/Warden"`, sem o `https://`. O browser pensa que é um ficheiro da tua pasta, procura-o e não o encontra. No Chrome em português aparece "Não foi possível aceder ao seu ficheiro". Para corrigir, copia o endereço completo da barra do browser, na página de destino.

<details>
<summary>Para ires mais longe: outros destinos de uma ligação</summary>

Um `href` como `#fugir` salta para o elemento da mesma página que tem o atributo `id="fugir"`. O valor de um `id` é único na página. Nas aulas, segue as regras dos nomes de ficheiros: minúsculas, sem espaços e sem acentos.

Um `href` como `mailto:geral@escola.example` abre o programa de correio com o destinatário preenchido.

O atributo `target="_blank"` abre a ligação num separador novo. Não o uses por hábito: quem lê é que decide se quer um separador novo. E um separador aberto sem aviso desorienta quem usa um leitor de ecrã.

</details>

### Ligação ou botão

Na Web, carrega-se em duas coisas diferentes, que podem ter o mesmo aspeto. Uma ligação leva-te a outro sítio: outra página, outra parte da mesma página, um ficheiro. Um **botão** faz uma ação aqui mesmo, como enviar um formulário ou abrir um menu.

| | Ligação | Botão |
| --- | --- | --- |
| Elemento | `a` | `button` |
| O que faz | Leva-te a outro sítio | Faz uma ação sem sair do sítio |
| No Sobrevive à Noite | "Voltar aos mobs" | Um "Esconder as dicas", se o site o tivesse |
| Com o teclado | Enter | Enter ou a barra de espaços |

O erro típico é escolher pelo aspeto. Uma ação nunca se faz com uma ligação, nem a navegação com um botão. Neste tema só há navegação, e por isso tudo em que se carrega é uma ligação.

### Imagens

Uma imagem põe-se na página com o elemento `img`. Este é o desenho da ficha do Warden:

```html
<img src="imagens/corte-do-mundo.svg"
     alt="Corte do mundo, de cima para baixo: céu, relva, terra, pedra cinzenta e, no fundo, uma camada quase preta com manchas azuis."
     width="320" height="240">
```

Quando uma etiqueta tem muitos atributos, podes parti-la por várias linhas. Os atributos são:

- `src` (de *source*, origem): o caminho para o ficheiro da imagem;
- `alt` (de *alternative*, alternativo): o texto que substitui a imagem quando ela não pode ser vista;
- `width` e `height`: a largura e a altura, em píxeis, sem a unidade. O browser reserva o espaço antes de a imagem chegar, e a página não salta.

| Formato | Para quê |
| --- | --- |
| JPG | Fotografias |
| PNG | Desenhos, capturas de ecrã e imagens com fundo transparente |
| SVG | Desenhos feitos de formas, como logótipos e ícones, que se podem aumentar sem perder qualidade |
| WebP | O mesmo que o JPG e o PNG, com ficheiros mais pequenos |

O erro típico é usar uma fotografia tal como sai do telemóvel, com 4000 píxeis de largura e vários megabytes. Antes de a usares, reduz-lhe o tamanho para a largura de que precisas.

Usa imagens feitas por ti, ou imagens cuja licença permita o uso. Uma imagem encontrada numa pesquisa não é livre só por estar na Internet. Quando uma imagem não é tua, escreve de onde veio e qual é a licença. Fica no README, o ficheiro que apresenta o teu site a quem abre a pasta. O modelo está em [readme-do-projeto](../projeto/modelos/readme-do-projeto.md), e a secção é "Imagens e tipos de letra de outros". E não publiques fotografias de outras pessoas sem autorização delas.

### O texto alternativo

O **texto alternativo** é o valor do `alt`, e ocupa o lugar da imagem quando ela não pode ser vista. Lê-o o leitor de ecrã, mostra-o o browser quando a imagem não carrega, e usa-o um motor de pesquisa.

Para o escreveres, faz a pergunta do telefone: se descrevesses a página a alguém por telefone, o que dirias no sítio da imagem? A resposta depende do sítio onde ela está:

| Onde está a imagem | O que leva o `alt` | No Sobrevive à Noite |
| --- | --- | --- |
| Transmite informação que não está escrita | O que ela mostra | O corte do mundo: `alt="Corte do mundo, de cima para baixo: céu, relva, terra..."` |
| Só enfeita, ou repete o que está escrito ao lado | Nada: `alt=""` | O Sol, ao lado do nome do site |
| É a única coisa dentro de uma ligação | Para onde a ligação leva | Um desenho em que se carrega para abrir a ficha do Warden |

O terceiro caso escreve-se assim:

```html
<a href="warden.html"><img src="imagens/catalisador.svg" alt="Ficha do Warden" width="96" height="96"></a>
```

O `alt` é o texto desta ligação. Se descrevesse o desenho, a pessoa ouvia "bloco escuro com manchas azuis" e não sabia para onde ia.

Escreve uma frase curta. Se a imagem tiver palavras, o `alt` também as leva. Não comeces por "Imagem de", porque o leitor de ecrã já diz que é uma imagem.

O erro típico é confundir o `alt` vazio com o `alt` que falta. O `alt=""` diz "podes saltar esta imagem". Sem o atributo, muitos leitores de ecrã leem o nome do ficheiro, como "sol ponto svg". Toda a imagem tem `alt`: às vezes com texto, às vezes vazio, nunca ausente.

### Imagem com legenda: figure e figcaption

Quando uma imagem tem legenda, juntam-se as duas num `figure`, e a legenda vai num `figcaption`, no princípio ou no fim dele:

```html
<figure>
  <img src="imagens/corte-do-mundo.svg"
       alt="Corte do mundo, de cima para baixo: céu, relva, terra, pedra cinzenta e, no fundo, uma camada quase preta com manchas azuis."
       width="320" height="240">
  <figcaption>O Warden aparece na camada do fundo, a escuridão profunda. Desenho nosso.</figcaption>
</figure>
```

O desenho aparece com a legenda por baixo. O `figure` diz que a legenda é daquela imagem, e não do parágrafo seguinte.

O erro típico é escrever o mesmo no `alt` e na legenda. A legenda é para toda a gente, e acrescenta alguma coisa: o que o desenho quer dizer, ou de onde vem. O `alt` é só para quem não vê a imagem, e diz o que ela mostra. Uma imagem sem legenda, como o Sol, não precisa de `figure`.

## Parte 4: As zonas da página

### As zonas da página: header, nav, main e footer

**Semântica** quer dizer significado. HTML semântico é escolher cada elemento pelo que o conteúdo é, e não pelo aspeto. As zonas que desenhaste no wireframe têm, cada uma, o seu elemento:

| Elemento | O que marca | No Sobrevive à Noite |
| --- | --- | --- |
| `header` | A introdução do topo | O Sol, o nome do site e o menu |
| `nav` | A navegação principal, que leva às várias partes do site | A lista com Mobs e A primeira noite |
| `main` | O que é próprio desta página e não se repete nas outras | Os seis mobs, ou a ficha do Warden |
| `footer` | A informação final, como a autoria ou um aviso | O aviso de que o site é feito por fãs |

Cada um tem as suas regras:

- há um só `main` por página, e não fica dentro do `header` nem do `footer`;
- o `nav` é só para a navegação principal, e uma ligação solta como "Voltar aos mobs" não precisa dele;
- o `header` e o `footer` nunca ficam um dentro do outro.

O erro típico é pôr tudo dentro do `main`. Pergunta o que muda de página para página: o cabeçalho e o rodapé repetem-se em todas, e só o que muda vai no `main`.

### As partes do conteúdo: section, article e aside

Dentro do `main` há partes diferentes. Na ficha do Warden, há a ficha, as partes dela e uma informação à parte:

| Elemento | O que marca | O teste | No Sobrevive à Noite |
| --- | --- | --- | --- |
| `section` | Uma parte do conteúdo, com o seu título | Consegues dar-lhe um título? | "Como te encontra" |
| `article` | Um conteúdo completo | Faria sentido sozinho, noutro site? | A ficha do Warden |
| `aside` | Um conteúdo relacionado, mas secundário | Pode saltar-se sem perder o essencial? | "Vale a pena matá-lo?" |

Quando estiveres indeciso, faz as perguntas do diagrama, por esta ordem, e para na primeira a que respondes sim:

```mermaid
flowchart TD
    q1["É todo o conteúdo próprio desta página?"] -- sim --> main["main"]
    q1 -- não --> q2["É a navegação principal do site?"]
    q2 -- sim --> nav["nav"]
    q2 -- não --> q3["É a introdução do topo ou a informação final do fundo?"]
    q3 -- sim --> hf["header ou footer"]
    q3 -- não --> q4["Está à parte do assunto da página, e pode saltar-se?"]
    q4 -- sim --> aside["aside"]
    q4 -- não --> q5["Faria sentido sozinho noutro sítio?"]
    q5 -- sim --> article["article"]
    q5 -- não --> q6["Consegues dar-lhe um título?"]
    q6 -- sim --> section["section"]
    q6 -- não --> div["div, ou nenhuma caixa"]
```

Pela ordem das perguntas, as respostas são `main`, `nav`, `header` ou `footer`, `aside`, `article` e `section`. As partes de dentro do `main` começam na segunda pergunta. A da `section` fica para o fim, porque quase tudo se pode pôr debaixo de um título.

Se nenhuma servir, há o `div`, uma caixa sem significado, que só agrupa coisas para as arrumar. O erro típico é começar por ele. Uma página com `div` no lugar destes elementos fica igual no ecrã, mas não diz o que é cada parte. Não o diz ao leitor de ecrã, nem aos motores de pesquisa, nem a quem lê o código.

### A árvore de acessibilidade

Um leitor de ecrã não lê o ecrã nem o ficheiro. A partir do DOM, o browser constrói uma segunda árvore, mais simples, e é essa que o leitor de ecrã recebe: a **árvore de acessibilidade**. Este pedaço da ficha do Warden:

```html
<header>
  <p><img src="imagens/sol.svg" alt="" width="48" height="48"> Sobrevive à Noite</p>
  <nav>
    <ul>
      <li><a href="index.html">Mobs</a></li>
      <li><a href="primeira-noite.html">A primeira noite</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>Warden</h1>
  <img src="imagens/corte-do-mundo.svg" alt="Corte do mundo" width="320" height="240">
</main>
```

dá esta árvore, aqui só com o que interessa:

```text
banner
├── "Sobrevive à Noite"
└── navigation
    └── list
        ├── listitem: link "Mobs"
        └── listitem: link "A primeira noite"
main
├── heading "Warden"
└── image "Corte do mundo"
```

Cada coisa tem um **papel**, que diz o que ela é: `heading` é um título, `link` uma ligação e `image` uma imagem. O nome, entre aspas, vem do texto ou do `alt`. O Sol não aparece, porque tem o `alt` vazio. Se o `nav` fosse um `div`, a linha `navigation` também não aparecia.

O que não está no HTML não chega a esta árvore, e não existe para quem usa um leitor de ecrã:

| O que escreveste | O que o leitor de ecrã faz com isso |
| --- | --- |
| O `lang` | Escolhe a voz e a pronúncia |
| O `title` | Diz-o em primeiro lugar, quando a página abre |
| Os títulos, de `h1` a `h6` | Mostra a lista deles e salta de um para o outro, como num mapa da página |
| Um `ul` ou um `ol` | Anuncia "lista, 3 itens" antes de a ler |
| Um `a` ou um `button` | Diz "ligação" ou "botão", e a pessoa sabe se vai mudar de sítio |
| O `alt` | Lê-o no sítio da imagem |

Nas ferramentas do programador, carrega num elemento, no Elements, e abre o separador Accessibility do painel ao lado. Pode estar escondido atrás do botão `»`. A linha Role diz o papel, e a linha Name diz o nome. Para veres a árvore da página inteira, liga lá Show accessibility tree.

Alguns elementos aparecem como `generic`, um papel que não diz nada. É o que acontece aos `div`, e também às `section`, que se reconhecem pelo título que têm lá dentro.

### Os pontos de referência

Quem visita três páginas do Sobrevive à Noite com um leitor de ecrã não quer ouvir o menu três vezes. Quer saltar logo para o conteúdo.

Os **pontos de referência** (em inglês, *landmarks*) são as zonas para onde o leitor de ecrã salta diretamente. Na ficha do Warden há cinco:

| O elemento | O papel, nas ferramentas do programador |
| --- | --- |
| O `header` da página | `banner` |
| O `nav` | `navigation` |
| O `main` | `main` |
| O `aside` | `complementary` |
| O `footer` da página | `contentinfo` |

Numa página feita só de `div`, não há nenhum, e a pessoa ouve o menu inteiro em cada página.

## Parte 5: Tabelas

### Uma tabela de dados cruza linhas e colunas

"Quanto dura a noite?" responde-se cruzando a linha "Noite" com a coluna "Quanto dura". Quando cada valor responde a uma pergunta que junta uma linha e uma coluna, a informação é uma **tabela de dados**. Esta é a da primeira noite, com duas das quatro linhas:

```html
<table>
  <caption>As quatro partes de 20 minutos de jogo</caption>
  <thead>
    <tr>
      <th scope="col">Parte</th>
      <th scope="col">Quanto dura</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Dia</th>
      <td>10 minutos</td>
    </tr>
    <tr>
      <th scope="row">Noite</th>
      <td>8 minutos e 20 segundos</td>
    </tr>
  </tbody>
</table>
```

| Elemento | O que marca |
| --- | --- |
| `table` | A tabela inteira |
| `caption` | O nome da tabela, logo a seguir à etiqueta de abertura do `table` |
| `thead` | O grupo das linhas de cabeçalho, no topo |
| `tbody` | O grupo das linhas de dados |
| `tr` | Uma linha (de *table row*) |
| `th` | Uma célula de cabeçalho (de *table header*), que diz o que é uma coluna ou uma linha |
| `td` | Uma célula de dados (de *table data*), um valor |

O código lê-se por linhas: cada `tr` é uma linha, com as células da esquerda para a direita. No browser, os valores ficam arrumados em colunas, sem riscos entre as células, porque ainda não há CSS.

Se te esqueceres do `tbody`, o browser acrescenta-o ao DOM. Rever: [O browser acrescenta o que falta no ficheiro](01-web-e-planeamento.md#o-browser-acrescenta-o-que-falta-no-ficheiro).

### Os cabeçalhos e a legenda dizem o que é cada valor

Quem vê a tabela percebe logo que `10 minutos` é a duração do dia. Quem a ouve recebe as células uma a uma, e são os `th` que dizem de que linha e de que coluna é cada valor.

O atributo `scope` diz a que se aplica cada `th`: `scope="col"` à coluna, e `scope="row"` à linha. Na célula `10 minutos`, a pessoa ouve algo como "Dia, Quanto dura, 10 minutos". O `caption` é o nome da tabela, e o leitor de ecrã anuncia-o quando chega a ela. Se os valores vierem de outro sítio, diz também de onde.

O erro típico é escrever os cabeçalhos com `td`. No ecrã quase não se nota: só deixam de estar a negrito e ao centro. Mas, na célula, a pessoa ouve "10 minutos", sem saber de quê.

### Tabelas não servem para arrumar a página

Nos anos 90, o CSS ainda não arrumava bem as coisas lado a lado. Para pôr o menu à esquerda e o conteúdo à direita, os sites usavam uma tabela invisível. Ainda se encontra código assim:

```html
<table>
  <tr>
    <td>
      <a href="index.html">Mobs</a><br>
      <a href="primeira-noite.html">A primeira noite</a>
    </td>
    <td>
      <h1>Warden</h1>
      <p>É um dos mobs com mais vida do jogo.</p>
    </td>
  </tr>
</table>
```

No ecrã parece bem: o menu à esquerda e o texto à direita. Mas o código diz que há uma tabela de dados, e não há dados nenhuns. Também não há `nav` nem `main`, e por isso faltam os pontos de referência. E, num telemóvel, as duas colunas não passam para baixo uma da outra.

A forma certa usa os elementos semânticos. Antes de leres a resposta, prevê: sem CSS, o menu desta versão aparece à esquerda do texto ou por cima dele?

```html
<nav>
  <ul>
    <li><a href="index.html">Mobs</a></li>
    <li><a href="primeira-noite.html">A primeira noite</a></li>
  </ul>
</nav>
<main>
  <h1>Warden</h1>
  <p>É um dos mobs com mais vida do jogo.</p>
</main>
```

Aparece por cima. Sem CSS, cada zona ocupa a largura toda, pela ordem do ficheiro. Pôr o menu ao lado é trabalho do CSS, e o HTML não muda para isso.

## Parte 6: Erros e verificação

### Como o browser lida com os erros

Quando te enganas a escrever HTML, não aparece nenhuma mensagem. O browser tenta adivinhar o que querias, corrige o DOM à sua maneira e desenha a página. Por isso, uma página com um erro continua a aparecer, e tu não sabes que erraste.

Estes são cinco casos:

| O que escreveste | O que o browser faz no DOM | O que vês na página |
| --- | --- | --- |
| Um `strong` que nunca fechaste | Fecha-o no fim do parágrafo e abre outro em cada zona que vem a seguir | O negrito continua depois do parágrafo |
| Uma lista `ul` dentro de um `p` | Fecha o `p` antes da lista e cria um parágrafo vazio a seguir, com o `</p>` que sobrou | A lista aparece, mas o DOM tem um parágrafo vazio a mais |
| Um título sem a barra no fecho: `<h2>Lobo<h2>` | Abre um segundo `h2`, com o que vem a seguir lá dentro | O texto de baixo aparece com letra de título |
| Um `h2` fechado com `</h3>` | Aceita o `</h3>` como fecho do `h2` | Nada de estranho: o erro fica escondido |
| Uma ligação `a` dentro de outra `a` | Fecha a primeira antes de abrir a segunda | Duas ligações seguidas, e o fim do texto sem ligação |

Quando o texto fica todo a negrito ou grande a partir de certo ponto, procura o último sítio onde a página estava certa. Falta lá uma etiqueta de fecho, ou a barra dela.

Um parágrafo não pode conter listas, títulos, tabelas nem outros parágrafos. Se uma frase apresenta a lista, como "Encontra-te de duas maneiras:", fecha o `p` antes de abrires o `ul`.

Para apanhar os erros escondidos, há duas formas. No separador Elements, compara a árvore com o teu ficheiro: onde forem diferentes, o browser corrigiu um erro teu. E há o validador do W3C, um serviço em `validator.w3.org`. Lê o ficheiro e faz a lista dos erros, em inglês, com o número da linha.

### Verificar uma página

Uma página só está pronta depois de verificada. São quatro verificações:

1. As ligações. Carrega em todas: cada uma leva ao sítio certo, e cada página tem uma forma de voltar.
2. A ordem. Sem CSS, a página mostra o conteúdo pela ordem do ficheiro, e é por essa ordem que um leitor de ecrã a lê. Lê-a de cima a baixo: a ordem faz sentido, e os títulos dizem de que trata cada parte?
3. O teclado, no Chrome ou no Edge. O **foco** é a ligação em que estás, e o browser mostra-a com uma moldura. Com Tab, salta de ligação em ligação, pela ordem do HTML. Com Shift+Tab andas para trás, e com Enter segues a ligação. Tens de chegar a todas e perceber sempre onde estás.
4. As duas árvores. A do DOM, no Elements, é igual ao teu ficheiro. A de acessibilidade tem os pontos de referência, os títulos pela ordem certa e o nome de cada imagem que não é só enfeite.

## Exemplo guiado: o Sobrevive à Noite só com HTML

Neste exemplo constroem-se as três páginas do Sobrevive à Noite. Os ficheiros completos estão na pasta [sobrevive-a-noite-so-com-html](../exemplos/frontend/sobrevive-a-noite-so-com-html/README.md) dos exemplos.

### Passo 1: Partir do plano

O HTML traduz o plano, que está no guia 01. Rever: [Exemplo guiado: o plano do Sobrevive à Noite](01-web-e-planeamento.md#exemplo-guiado-o-plano-do-sobrevive-à-noite). Antes de abrir o editor, dá-se um elemento a cada zona do wireframe da página inicial:

| Zona do wireframe | Elemento | Porquê |
| --- | --- | --- |
| Faixa de cima, com o Sol, o nome e o menu | `header`, com um `nav` lá dentro | É a introdução do site, e o menu é a navegação principal |
| Tudo entre as duas faixas | `main` | É o que é próprio desta página |
| Título grande | `h1` | É o assunto desta página |
| Os seis mobs | Um `ul`, com um `h2` por mob | São itens do mesmo tipo, e a ordem não importa |
| Faixa de baixo, com o aviso | `footer` | É a informação final |

### Passo 2: A pasta e os nomes dos ficheiros

O site vive numa pasta, com os ficheiros HTML lá dentro e as imagens numa subpasta `imagens`. Os nomes seguem as regras dos caminhos relativos.

A página inicial chama-se `index.html`. Quando alguém escreve o endereço de um site sem dizer a página, como `https://www.example.com/`, quase todos os servidores enviam o `index.html` dessa pasta.

### Passo 3: O esqueleto, o cabeçalho e o rodapé

Começa-se pelo que vai ser igual em todas as páginas:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mobs | Sobrevive à Noite</title>
  </head>
  <body>
    <header>
      <p>
        <img src="imagens/sol.svg" alt="" width="48" height="48">
        Sobrevive à Noite
      </p>
      <nav>
        <ul>
          <li><a href="index.html">Mobs</a></li>
          <li><a href="primeira-noite.html">A primeira noite</a></li>
        </ul>
      </nav>
    </header>

    <main>
    </main>

    <footer>
      <p>
        Site feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado
        pela Mojang ou pela Microsoft, nem está ligado a elas.
      </p>
    </footer>
  </body>
</html>
```

Aparecem o Sol e o nome do site na mesma linha, uma lista com duas ligações e o aviso.

| Decisão | Porquê |
| --- | --- |
| O nome do site num `p`, e não num `h1` | O `h1` é o assunto de cada página. Com o nome do site, todas teriam o mesmo |
| O Sol com `alt=""` | O nome está escrito ao lado |
| Uma ligação para a própria página, "Mobs" | O menu é igual em todas as páginas, e nas outras é a forma de voltar |

### Passo 4: Os mobs

Dentro do `main` da página inicial, vão o assunto, uma frase e a lista. Aqui está com o primeiro mob e o último:

```html
<h1>Quem podes encontrar esta noite</h1>
<p>O dia dura 10 minutos, e tu tens 10 corações.</p>

<ul>
  <li>
    <img src="imagens/polvora.svg" alt="" width="96" height="96">
    <h2>Creeper</h2>
    <p>Hostil, 10 corações. Larga pólvora.</p>
    <img src="imagens/coracoes-10.svg" alt="" width="158" height="14">
    <p>Quando o ouves silvar, já é tarde. Corre.</p>
  </li>
  <!-- Mais quatro mobs, com a mesma forma. -->
  <li>
    <img src="imagens/catalisador.svg" alt="" width="96" height="96">
    <h2><a href="warden.html">Warden</a></h2>
    <p>Hostil, 250 corações. Larga um catalisador de sculk.</p>
    <img src="imagens/coracoes-250.svg" alt="" width="279" height="111">
    <p>Vive muito fundo. É cego, mas ouve-te: sai dali agachado.</p>
  </li>
</ul>
```

No browser, cada mob é um item com uma bolinha, uns por baixo dos outros. O aspeto é o que o browser dá por omissão, e muda no tema 03.

| Decisão | Porquê |
| --- | --- |
| Os desenhos com `alt=""` | O texto ao lado já diz o que o mob larga e quantos corações tem |
| Só o Warden com ligação | É o único com página própria. As outras ligações não tinham destino |

### Passo 5: A ficha do Warden

A ficha chama-se `warden.html` e parte de uma cópia do `index.html`. Mudam só o `title`, que passa a `Warden | Sobrevive à Noite`, e o conteúdo do `main`:

```html
<main>
  <article>
    <h1>Warden</h1>
    <p>É um dos mobs com mais vida do jogo: 250 corações. <strong>Não lutes com ele.</strong></p>

    <figure>
      <img src="imagens/corte-do-mundo.svg"
           alt="Corte do mundo, de cima para baixo: céu, relva, terra, pedra cinzenta e, no fundo, uma camada quase preta com manchas azuis."
           width="320" height="240">
      <figcaption>O Warden aparece na camada do fundo, a escuridão profunda. Desenho nosso.</figcaption>
    </figure>

    <section>
      <h2>Como te encontra</h2>
      <ul>
        <li>É cego, mas sente as vibrações dos teus passos.</li>
        <li>De perto, também te cheira.</li>
        <li>Se andares agachado, não fazes vibrações.</li>
      </ul>
    </section>

    <section>
      <h2>O que fazer quando ele aparece</h2>
      <ol>
        <li>Agacha-te e não corras.</li>
        <li>Atira uma bola de neve para longe: ele vai atrás do barulho.</li>
        <li>Afasta-te agachado, para o lado contrário.</li>
      </ol>
      <p>Se ele não der por ti durante um minuto, volta para debaixo da terra.</p>
    </section>
  </article>
</main>
```

Aparecem o título, o aviso a negrito, o desenho com a legenda e as duas listas, uma com bolinhas e a outra com números.

| Decisão | Porquê |
| --- | --- |
| Um `article` | Copiada para outro site, a ficha fazia sentido sozinha |
| Um `figure` com legenda | O texto fala do desenho, e a legenda diz o que ele quer dizer |
| Um `ul` e um `ol` | No primeiro, a ordem não importa. No segundo, são passos |

### Passo 6: A ligação para fora, a nota à parte e o caminho de volta

Dentro do `article`, a seguir à última secção, entra a ligação para outro site. Depois do `article`, ainda no `main`, entram a nota à parte e a ligação de volta:

```html
    <section>
      <h2>Saber mais</h2>
      <p>
        Os números todos estão na
        <a href="https://minecraft.wiki/w/Warden">página do Warden na Minecraft Wiki</a>,
        em inglês.
      </p>
    </section>
  </article>

  <aside>
    <h2>Vale a pena matá-lo?</h2>
    <p>Quase nunca. O catalisador de sculk que ele larga também aparece em baús das cidades antigas.</p>
  </aside>

  <p><a href="index.html">Voltar aos mobs</a></p>
</main>
```

| Decisão | Porquê |
| --- | --- |
| O endereço completo, com `https://` | A página não está na pasta do site |
| "em inglês", na frase | Quem carrega sabe o que vai encontrar |
| Um `aside`, fora do `article` | Quem o saltar sabe na mesma como escapar ao Warden |
| "Voltar aos mobs" num `p`, e não num `nav` | É uma ligação solta, e não a navegação principal |

### Passo 7: A primeira noite, com a tabela

A terceira página, `primeira-noite.html`, tem o mesmo cabeçalho e o mesmo rodapé. O `main` tem o `h1` e duas secções. "Antes de escurecer" tem os passos, num `ol`. "Quanto tempo tens" tem a tabela da Parte 5, agora com as quatro linhas. É uma tabela, porque cada valor cruza uma parte do dia com a coluna da duração.

### Passo 8: Verificar

As quatro verificações, feitas no browser:

- as ligações dos menus, a do Warden, a de volta e a da wiki levam ao sítio certo;
- cada página tem um `h1`, e os `h2` vêm a seguir, sem saltos;
- na página inicial, o Tab passa por "Mobs", "A primeira noite" e "Warden", a ordem do ficheiro;
- as árvores do DOM são iguais aos ficheiros. Na de acessibilidade, a ficha do Warden tem os cinco pontos de referência, e o Sol não aparece.

## Erros frequentes

| O que vês | Porque acontece | Como se corrige |
| --- | --- | --- |
| No sítio da imagem aparece um ícone partido, ou só o `alt` | O `src` não bate certo com o ficheiro: uma letra trocada, `.jpeg` em vez de `.jpg`, ou falta a pasta `imagens/` | Compara o `src`, letra a letra, com o que vês no explorador de ficheiros |
| Uma ligação dá "Não foi possível aceder ao seu ficheiro" | O `href` não é igual ao nome do ficheiro, ou a página ainda não existe | Acerta o nome, ou tira a ligação até a página existir |
| Mudaste o ficheiro, e a página não mudou | Não guardaste, não recarregaste, ou estás a editar outra cópia | Guarda, recarrega, e confirma na barra de endereço que ficheiro está aberto |
| O browser mostra as etiquetas como texto | O ficheiro chama-se `index.html.txt` | Cria os ficheiros no VS Code. A este, muda-lhe o nome |

## Palavras novas deste guia

- Hipertexto: texto com ligações para outros textos, que se lê saltando de um para outro.
- Marcação: as marcas escritas num texto para dizer o que cada pedaço é.
- Etiqueta: uma palavra entre `<` e `>`, como `<h1>`. A de fecho leva uma barra, como `</h1>`.
- Atributo: uma informação extra sobre um elemento, escrita na etiqueta de abertura com a forma `nome="valor"`.
- Elemento vazio: um elemento sem conteúdo e sem etiqueta de fecho, como `img`, `meta` e `br`.
- Comentário: uma nota entre `<!--` e `-->`, para quem lê o código, que o browser ignora.
- Aninhar: pôr um elemento dentro de outro. Fecha-se primeiro o que se abriu por último.
- Pai e filho: o elemento que contém outro diretamente é o pai dele, e o de dentro é o filho.
- Indentação: os espaços no início das linhas, que mostram quem está dentro de quem.
- UTF-8: a tabela que transforma os números guardados no ficheiro em letras, com as letras de todas as línguas.
- Índice da página: a lista dos títulos, com a indentação a mostrar os níveis.
- Lista não ordenada e lista ordenada: uma lista em que a ordem dos itens não importa, e uma em que importa.
- Ligação: um elemento `a` que leva a outro sítio, com o destino no atributo `href`.
- Texto da ligação: o conteúdo do `a`, em que se carrega, e que diz para onde a ligação leva.
- Caminho relativo: onde está um ficheiro, a partir do ficheiro onde estás.
- Endereço absoluto: o endereço completo, começado por `https://`, para levar a outro site.
- Botão: um elemento `button`, que faz uma ação sem sair do sítio.
- Texto alternativo: o valor do `alt`, que ocupa o lugar da imagem quando ela não pode ser vista.
- Semântica: o significado. HTML semântico é escolher cada elemento pelo que o conteúdo é.
- Árvore de acessibilidade: a árvore que o browser constrói a partir do DOM, e que os leitores de ecrã recebem.
- Papel: o que uma coisa é, na árvore de acessibilidade, como título, ligação ou navegação.
- Ponto de referência: uma zona da página para onde um leitor de ecrã salta diretamente.
- Tabela de dados: uma tabela em que cada valor responde a uma pergunta que junta uma linha e uma coluna.
- Foco: a ligação em que estás quando percorres a página com o teclado, que o browser mostra com uma moldura.

Os elementos e os atributos das páginas deste guia, com um exemplo de cada um, estão na [consulta rápida de HTML](../consulta/html-esqueleto-e-etiquetas.md).

## O que vem a seguir

No tema 03, CSS e Flexbox, dás aspeto às tuas páginas sem mudar o que cada elemento é.

## Para saber mais

- MDN Web Docs, [lista de elementos HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML/Reference/Elements), em português do Brasil: cada elemento explicado, com exemplos.
- W3C, Web Accessibility Initiative, [tutorial sobre imagens](https://www.w3.org/WAI/tutorials/images/), em inglês: o texto alternativo, com muitos exemplos de cada situação.
- W3C, Web Accessibility Initiative, [tutorial sobre tabelas](https://www.w3.org/WAI/tutorials/tables/), em inglês: os cabeçalhos das tabelas e o `scope`, com exemplos.
- W3C, [serviço de validação de HTML](https://validator.w3.org/), em inglês: envias o teu ficheiro e recebes a lista dos erros, com o número da linha.

![Rodapé](../imagens/rodape.png)
