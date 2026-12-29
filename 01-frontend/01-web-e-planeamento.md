![Cabeçalho](../imagens/cabecalho.png)

# A Web, os utilizadores e o planeamento

Neste guia vês o que acontece entre escreveres um endereço e veres uma página. Vês quem pede, quem responde e o que o browser faz com os ficheiros. Depois aprendes a planear um site antes de o escrever. O exemplo é o Sobrevive à Noite, um site que vai crescer ao longo do ano. É sobre os mobs do Minecraft, as criaturas do jogo.

É o primeiro guia da disciplina, e não precisas de rever nada. Para praticar: [laboratório](laboratorios/01-web-e-planeamento-laboratorio.md) e [ficha de exercícios](exercicios/01-web-e-planeamento-exercicios.md).

## Neste guia

1. [Parte 1: Como uma página chega ao teu ecrã](#parte-1-como-uma-página-chega-ao-teu-ecrã)
2. [Parte 2: Planear um site antes de o escrever](#parte-2-planear-um-site-antes-de-o-escrever)
3. [Exemplo guiado: o plano do Sobrevive à Noite](#exemplo-guiado-o-plano-do-sobrevive-à-noite)

## Parte 1: Como uma página chega ao teu ecrã

### A Internet e a Web não são a mesma coisa

Jogar Minecraft com amigos noutra casa usa a Internet, mas não usa a Web.

A **Internet** é a rede que liga computadores do mundo inteiro. É feita de coisas físicas: cabos, antenas, routers, satélites. Só transporta dados, sem saber se são páginas, mensagens ou jogadas.

A **Web** (de *World Wide Web*, teia do tamanho do mundo) é um dos serviços que usam a Internet. É o conjunto das páginas ligadas umas às outras, que se abrem num browser, como o Chrome. O correio eletrónico, as videochamadas e os jogos em rede são outros serviços.

A Internet é como as estradas de um país, e a Web é uma empresa de autocarros que as usa. Se as estradas fecharem, nenhuma empresa funciona. Mas as estradas não são nenhuma delas.

O erro típico é decidir pelo aparelho. O que conta é o que se abre: páginas num browser são a Web, no computador ou no telemóvel.

### Uma história curta da Web

Em 1989, Tim Berners-Lee era investigador no CERN, um laboratório europeu de física. Propôs uma forma de partilhar documentos entre computadores, com ligações de uns para os outros. Inventou três coisas que ainda hoje se usam:

- o HTML, a linguagem em que se escrevem os documentos;
- o HTTP, as regras para um computador pedir um documento a outro;
- o URL, o endereço de cada documento.

```mermaid
timeline
    title A Web, dos primeiros anos aos telemóveis
    1989 : Tim Berners-Lee propõe a Web, no CERN
    1990 : O primeiro browser e o primeiro servidor
    1991 : O primeiro site fica aberto a toda a gente
    1993 : A Web fica livre de pagamento : O Mosaic mostra imagens no meio do texto
    1994 : Nasce o W3C, que combina as regras da Web
    1995 : Aparece o JavaScript
    1996 : Aparece o CSS
    2007 : Telemóveis com ecrã tátil e um browser completo
```

A linha do tempo mostra o que veio a seguir. O W3C combina as regras da Web. Levou anos, mas hoje uma página bem escrita funciona em quase todos os browsers. Desde 2007, as páginas têm de funcionar também em ecrãs pequenos.

Os browsers de hoje continuam a mostrar páginas de há trinta anos. O W3C guarda uma cópia de 1992 do primeiro site, e no laboratório vais abri-la.

<details>
<summary>Para ires mais longe: o HTML5</summary>

Hoje o HTML já não tem versões numeradas. É um padrão vivo, que vai sendo atualizado aos poucos. HTML5 é o nome que ficou para o HTML moderno, e vais encontrá-lo em muitos sítios.

</details>

### Três linguagens, três trabalhos

Pensa num botão "Gostar", com um contador que sobe cada vez que carregas. Há três coisas a decidir, e cada uma é o trabalho de uma linguagem:

| Linguagem | O que diz | No botão "Gostar" |
| --- | --- | --- |
| HTML | O que cada coisa é: a estrutura | Há um botão, e há um parágrafo com o contador |
| CSS | Como cada coisa se apresenta: o aspeto | O botão é azul, com cantos redondos |
| JavaScript | O que acontece quando se faz alguma coisa: o comportamento | Com um clique, o contador sobe um |

Este é o botão feito com as três. Não precisas de perceber o código: olha só para o trabalho de cada parte:

```html
<!-- HTML: diz que isto é um botão, com o texto "Gostar", e um parágrafo com o contador. -->
<button id="gostar">Gostar</button>
<p id="contador">Gostos: 0</p>
```

```css
/* CSS: diz que o botão tem fundo azul, letra branca e cantos redondos. */
#gostar {
  background: #1f4e8c;
  color: white;
  border-radius: 8px;
}
```

```js
// JavaScript: diz que, quando se carrega no botão, o contador aumenta um.
let total = 0;
// O que está entre chavetas corre uma vez por cada clique no botão.
document.querySelector("#gostar").addEventListener("click", function () {
  total = total + 1;
  document.querySelector("#contador").textContent = "Gostos: " + total;
});
```

Aparece um botão azul e, por baixo, `Gostos: 0`. Depois de três cliques, aparece `Gostos: 3`. Quem faz o número mudar é o JavaScript: o HTML e o CSS não voltam a ser precisos.

Os trabalhos separam-se porque mudam por razões diferentes. Um site pode mudar de cores sem tocar no conteúdo. E uma pessoa cega, que ouve a página lida por um programa, recebe o conteúdo sem precisar do aspeto.

O erro típico é achar que tudo o que se vê é CSS. Dizer que um texto é uma lista é trabalho do HTML, mesmo que no ecrã apareçam bolinhas.

### O browser é o ambiente de execução da Web

Para jogares um jogo no computador, tens de o instalar primeiro. Para abrires uma página, já tens o que é preciso, em qualquer computador e em qualquer telemóvel: o browser.

O **browser** (em português também se diz navegador) é o programa que pede as páginas, lê os ficheiros e desenha a página no ecrã. O Chrome, o Edge, o Firefox e o Safari são browsers. Como é nele que as páginas funcionam, diz-se que é o **ambiente de execução** da Web. Para começar a fazer páginas, chegam um editor de texto e um browser.

<details>
<summary>Para ires mais longe: browsers diferentes</summary>

O Chrome e o Edge usam o mesmo motor para desenhar as páginas, e o Firefox e o Safari usam motores diferentes. Mesmo com as regras combinadas, há sempre pequenas diferenças entre eles. Por isso, quem faz páginas testa-as em mais do que um browser.

</details>

### O browser constrói uma árvore, o DOM

Um ficheiro HTML é só texto. Para desenhar a página, o browser tem de saber o que está dentro de quê, e faz isto:

```mermaid
flowchart LR
    ficheiro["O ficheiro HTML"] --> ler["Lê o texto, de cima a baixo"]
    ler --> arvore["Constrói a árvore"]
    arvore --> desenhar["Calcula o aspeto com o CSS e desenha a página"]
    js["O JavaScript"] -- "muda a árvore" --> arvore
```

O browser lê o ficheiro, constrói uma árvore, calcula o aspeto e desenha a página. O JavaScript pode mudar a árvore, e o browser volta a desenhar o que mudou.

A essa árvore chama-se **DOM**, e cada ramo dela é um **elemento**: um título, um parágrafo, uma ligação. A árvore só existe enquanto a página está aberta.

Este é o ficheiro de uma página pequena, e por baixo a árvore que o browser constrói com ele:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <title>Sobrevive à Noite</title>
  </head>
  <body>
    <header>
      <p>Sobrevive à Noite</p>
    </header>
    <main>
      <h1>Quem podes encontrar esta noite</h1>
    </main>
  </body>
</html>
```

```mermaid
flowchart TD
    html --> head
    html --> body
    head --> title
    body --> header
    body --> main
    header --> p
    main --> h1
```

No ficheiro, cada elemento começa com o nome entre `<` e `>`, como em `<h1>`. Acaba com o mesmo nome e uma barra, como em `</h1>`. No diagrama, cada caixa é um elemento, e cada linha liga-o ao que ele tem lá dentro. O `h1` está dentro do `main`, que está dentro do `body`.

### O esqueleto de uma página

Todas as páginas de hoje começam pelo mesmo esqueleto, o da página pequena de cima. O `html`, o `head` e o `body` estão na árvore de qualquer página. Os outros são os que vais encontrar mais vezes:

| Parte | O que é |
| --- | --- |
| `<!doctype html>` | A primeira linha, que pede as regras modernas do HTML. Não é um elemento, e por isso não está no diagrama |
| `html` | Embrulha tudo. O `lang="pt-PT"` diz que a página está em português de Portugal |
| `head` | A cabeça da página, que não aparece nela. Guarda o `title`, o título que se vê no separador |
| `body` | O corpo, com tudo o que se vê |
| `header` e `main` | Dentro do `body`, o cabeçalho do topo e o conteúdo principal |
| `h1` e `p` | O título principal e um parágrafo |

O erro típico é trocar o `head` com o `header`. O `head` não aparece na página, e o `header` aparece no topo dela.

### As ferramentas do programador

O browser traz umas ferramentas para ver uma página por dentro: as **ferramentas do programador** (em inglês, *developer tools*). Abrem-se com a tecla F12, com Ctrl+Shift+I no Windows ou com Cmd+Option+I no Mac. Também se abrem com o botão direito num ponto da página, em Inspecionar.

Estão arrumadas em separadores. O separador Elements (em português, Elementos) mostra o DOM. Quando passas o rato por um ramo da árvore, a parte da página que ele desenha fica pintada.

### Mudar o DOM não muda o ficheiro

Depois de três cliques no botão "Gostar", a página diz `Gostos: 3`. O ficheiro, no disco, continua a dizer `Gostos: 0`.

| | O ficheiro | O DOM |
| --- | --- | --- |
| O que é | O texto que se escreveu no editor | A árvore que o browser construiu com esse texto |
| Onde está | No disco, ou num servidor | No browser, enquanto a página está aberta |
| Quem o muda | Quem edita o ficheiro | O JavaScript, ou tu, no separador Elements |
| Ao recarregar a página | Fica igual | O browser deita-o fora e constrói outro, a partir do ficheiro |

Por isso, depois de recarregares, o contador volta a `Gostos: 0`. E o que mudares no separador Elements fica só na tua cópia da página: não estragas nada, nem para ti nem para os outros.

O erro típico é corrigir uma página no separador Elements e achar que ficou corrigida. Ao recarregar, a correção desaparece.

### O browser acrescenta o que falta no ficheiro

Quando falta alguma coisa num ficheiro, o browser não desiste: constrói a árvore com as regras de hoje e acrescenta o que falta. Também corrige, à sua maneira e sem avisar, o que encontra mal escrito. Este ficheiro só tem três linhas, sem `html`, sem `head`, sem `body` e com um parágrafo por fechar:

```html
<title>Tier list</title>
<h1>A primeira noite</h1>
<p>No topo, a cama.
```

O browser mostra a página na mesma. A árvore que ele constrói tem os elementos que faltavam:

```mermaid
flowchart TD
    html --> head
    html --> body
    head --> title
    body --> h1
    body --> p
```

| | No ficheiro | No DOM |
| --- | --- | --- |
| `html`, `head` e `body` | Não estão | Estão, acrescentados pelo browser |
| `title` | Na primeira linha | Dentro do `head` |
| `h1` | Na segunda linha | Dentro do `body` |
| `p` | Sem o `</p>` | Completo, dentro do `body` |

Assim, o DOM pode ser diferente do ficheiro mesmo sem JavaScript. Para saberes como o browser entendeu a página, olha para a árvore, e não para o ficheiro.

O erro típico é achar que o ficheiro está bem escrito porque a página aparece. O browser corrigiu-o na árvore dele, e o ficheiro continua igual.

### Cliente e servidor

Quando abres uma página na Internet, há dois computadores a conversar. O teu browser é o **cliente**, quem pede. Do outro lado está um **servidor**, um computador sempre ligado, que guarda os ficheiros do site e os envia a quem os pede.

Num jogo em rede é parecido: o jogo no teu computador é o cliente, e fala com um servidor que está sempre ligado. Se o servidor for abaixo, o teu computador funciona na mesma, mas ninguém te responde.

### Uma página de hoje faz muitos pedidos

O browser pede primeiro o ficheiro HTML. Ao lê-lo, descobre que a página precisa de imagens, de JavaScript e de uma **folha de estilos**, o ficheiro com o CSS. Faz um pedido novo para cada um:

```mermaid
sequenceDiagram
    participant B as Browser, o cliente
    participant S as Servidor
    B->>S: Pedido da página, index.html
    S-->>B: Resposta com o ficheiro HTML
    B->>S: Pedido da folha de estilos
    S-->>B: Resposta com o CSS
    B->>S: Pedido de uma imagem
    S-->>B: Resposta com a imagem
```

Aqui há três pedidos e três respostas, um por ficheiro. Uma página de um site grande faz dezenas.

### O endereço de uma página

O **URL** é o endereço de uma página, de uma imagem ou de outro ficheiro que se peça a um servidor. Tem três partes:

```text
https://www.example.com/mobs/creeper.html
```

| Parte | Neste endereço | O que quer dizer |
| --- | --- | --- |
| Protocolo | `https` | As regras da conversa. O `s` quer dizer segura: a conversa vai cifrada, e quem estiver pelo meio não a consegue ler |
| Domínio | `www.example.com` | O nome do servidor |
| Caminho | `/mobs/creeper.html` | As pastas e o ficheiro, dentro do servidor |

O protocolo acaba em `://`. O domínio vai daí até à barra seguinte, e o caminho é o resto. Muitos sites não mostram o nome do ficheiro, e o caminho acaba numa palavra.

O erro típico é cortar o domínio no sítio errado. O `www` faz parte dele, e a pasta `mobs` já é do caminho.

<details>
<summary>Para ires mais longe: mais partes de um endereço, e o que o https não garante</summary>

Depois de um ponto de interrogação vêm parâmetros, como em `?pesquisa=html`, que passam informação ao servidor, por exemplo o que escreveste numa caixa de pesquisa. Quando há mais do que um, separam-se com `&`. Depois de um cardinal vem um fragmento, como em `#horario`, que indica uma parte da própria página. O browser salta para essa parte.

Um endereço só com `http`, sem o `s`, não vai cifrado, e o browser avisa com "Não seguro" na barra de endereço. Nunca escrevas uma palavra-passe numa página com esse aviso. Mas o `s` só garante que a conversa vai cifrada: um site falso também pode usar `https`.

O domínio `example.com` está reservado para exemplos, e ninguém o pode registar para um site verdadeiro.

</details>

### Uma página do teu disco não vem de um servidor

Nos primeiros temas, abres as tuas páginas a partir do disco. Não há servidor nenhum: o browser lê o ficheiro diretamente. Percebes a diferença pelo protocolo, que é `file`, e pela falta de domínio:

```text
file:///C:/Users/aluno/Documents/o-meu-site/index.html
```

O que vem a seguir a `file://` é o caminho do ficheiro no teu disco. O Chrome esconde o início do endereço até carregares uma vez na barra.

O erro típico é enviar um endereço destes a um colega. O browser dele vai procurar esse caminho no disco dele, e não no teu. Para outras pessoas verem o teu site, ele tem de estar num servidor.

### O pedido diz o que o browser quer

O **HTTP** é o protocolo da Web, as regras da conversa entre o browser e o servidor. O `https` é o mesmo HTTP, com a conversa cifrada.

Num pedido, o **método** diz o que o browser quer. O mais comum é o `GET`, que quer dizer "dá-me este ficheiro". É o que ele usa quando escreves um endereço ou carregas numa ligação.

No separador Network das ferramentas do programador (em português, Rede), cada pedido aparece numa linha, com o nome do ficheiro. Se carregares nela, vês o endereço completo e o método.

### A resposta diz como correu o pedido

Na resposta, antes do conteúdo, o servidor envia um **código de resposta**, um número de três algarismos. O primeiro algarismo diz a família:

| Família | Quer dizer | Exemplo |
| --- | --- | --- |
| 2xx | Correu bem | 200: aqui está o que pediste |
| 3xx | Vai a outro endereço, ou usa a cópia que já tens | 301: a página mudou de endereço para sempre. 304: não mudou desde a última visita, usa a tua cópia |
| 4xx | O pedido tem um problema | 404: o que pediste não existe neste servidor |
| 5xx | O servidor teve um problema | 500: o servidor avariou ao preparar a resposta |

No separador Network, o código está na coluna Status.

O erro típico é achar que um 404 é um servidor avariado. O servidor está bem, e até respondeu. O problema está no que se pediu.

## Parte 2: Planear um site antes de o escrever

Nesta parte, os exemplos são de outro site, uma tier list do que levar para a primeira noite no Minecraft. Uma tier list é uma lista que arruma coisas em níveis, da melhor à pior.

### Um site planeia-se antes de se escrever

Mudar a organização de um site no papel demora segundos. Num site já escrito, obriga a mexer em todas as páginas e em todas as ligações. E um site a que se acrescentam páginas sem plano fica com menus diferentes, informação repetida e páginas a que só se chega por acaso.

```mermaid
flowchart LR
    utilizador["O utilizador e a tarefa principal"] --> conteudo["O inventário de conteúdos"]
    conteudo --> mapa["O mapa do site"]
    mapa --> wireframes["Os wireframes"]
    wireframes --> verificar["A verificação"]
    verificar --> brief["O brief"]
```

O plano faz-se por esta ordem. Primeiro, para quem é o site e o que essa pessoa lá quer fazer. Depois, o conteúdo, o mapa das páginas e os desenhos de cada página. No fim, confirma-se que tudo concorda e junta-se o plano num documento, o brief.

O mapa e os desenhos fazem-se em papel: é rápido, deita-se fora sem pena e não te distrai com cores.

### O utilizador e a tarefa principal

O plano começa por uma pessoa concreta. "Para toda a gente" não serve, porque não ajuda a decidir nada. Para a tier list, uma boa resposta é "quem começa um mundo novo e não sabe o que fazer primeiro".

A **tarefa principal** é o que essa pessoa quer fazer no site. Na tier list, é saber o que levar antes de escurecer. É ela que decide o que aparece primeiro, o que fica no menu e o que pode ficar mais escondido. A essa ordem chama-se **hierarquia de informação**.

Para testar o plano, conta a história de uma visita: "O Tiago tem dez minutos até escurecer. Abre a tier list, vê a cama em primeiro lugar e vai procurar ovelhas." Se a história não se conta com o teu plano, o plano tem um problema.

O erro típico é escrever a tarefa como se fosse do autor: "mostrar a minha lista". A tarefa é do visitante, e começa por um verbo que ele faz: saber, encontrar, escolher.

### O inventário de conteúdos

Antes das páginas, decide-se o que lá vai estar. O **inventário de conteúdos** é a lista de tudo o que o site vai ter, com a origem de cada coisa:

| Conteúdo | Tipo | Origem |
| --- | --- | --- |
| As seis coisas a levar, cada uma com uma frase | Lista | Escrita por nós |
| O desenho de cada coisa | Imagens | Desenhadas por nós |
| O que custa fazer uma cama e uma tocha | Tabela | A Minecraft Wiki, que tem de ser citada |
| As regras da lista, e o que ficou de fora | Texto e lista | Escritos por nós |

Depois agrupam-se as coisas parecidas. Os grupos são, muitas vezes, as páginas do site ou as partes de uma página.

O conteúdo pode ser inventado, desde que seja realista. O erro típico é pôr dados pessoais verdadeiros: moradas, telefones, datas de nascimento, fotografias de outras pessoas sem autorização. Um site na Web pode ser visto, copiado e guardado por qualquer pessoa.

### O mapa do site

O **mapa do site** (em inglês, *sitemap*) mostra as páginas e as ligações entre elas. Cada página é uma caixa, com o nome e uma frase, e as ligações são linhas. A página inicial fica no topo.

```mermaid
flowchart TD
    inicio["Início: o que levar para a primeira noite"]
    duelo["O duelo: cama ou tocha"]
    antigas["Listas antigas: as versões anteriores"]
    inicio --> duelo
```

Neste mapa há três páginas. O Início liga ao duelo. A página das listas antigas não tem nenhuma linha a chegar-lhe: existe, mas ninguém a encontra. É uma **página perdida**, o erro típico de um mapa.

Um bom mapa cumpre estas regras:

- todas as páginas se alcançam a partir da página inicial, com duas ou três ligações no máximo;
- de todas as páginas se volta à página inicial, pelo menos pelo menu;
- o menu, a lista de ligações que se repete em todas as páginas, leva às páginas principais;
- páginas de que há muitas, como uma por mob, alcançam-se por uma lista, e não pelo menu;
- cada página tem um nome claro, que é o que aparece no menu.

Para o mapa não ficar cheio de linhas, desenha-se uma só até cada página, a do caminho principal. As ligações do menu e as de regresso repetem-se em todas, e não se desenham.

### O wireframe

O mapa diz que páginas existem, mas não como cada uma está arrumada. Isso diz o **wireframe**: um esboço da página só com caixas, sem cores, letras nem imagens verdadeiras. O nome quer dizer estrutura de arame.

Há umas convenções simples:

- uma caixa com um X lá dentro, ou `[X]`, é uma imagem;
- linhas onduladas são texto corrido, e um texto em maiúsculas é um título;
- uma palavra sublinhada é uma ligação. Nos desenhos deste guia, que são texto, é a anotação que o diz;
- cada zona grande, como o cabeçalho, o conteúdo e o rodapé, é uma caixa.

Ao lado de cada zona escreve-se uma **anotação**, a dizer o que é. Este é o wireframe da página do duelo, em que se compara a cama com a tocha:

```text
┌─────────────────────────────┐
│ Tier list da primeira noite │   cabeçalho: o nome do site
│ Início   O duelo            │   menu: duas ligações
├─────────────────────────────┤
│ TÍTULO DA PÁGINA            │   as duas coisas que se comparam
│ ~~~~~~~~~~~~~~~~~~~~        │   o que cada uma tem de bom
│                             │
│ ┌─────────────────────┐     │   o desenho do duelo
│ │          X          │     │
│ └─────────────────────┘     │
│                             │
│ O QUE CUSTA CADA UMA        │   uma tabela
│ ~~~~~~~~~~~~~~~~~~~~        │
│                             │
│ Voltar à lista              │   ligação para o Início
├─────────────────────────────┤
│ ~~~~~~~~~~~~~~~~            │   rodapé: o aviso de página de fãs
└─────────────────────────────┘
```

O erro típico é o wireframe bonito. Cada minuto a colorir é um minuto a menos a pensar na ordem e nas ligações.

### O wireframe estreito e o largo têm a mesma ordem de leitura

A mesma página vai ser vista num telemóvel e num computador, e desenham-se duas versões. A estreita, que é a de cima, tem uma só coluna. A larga pode pôr coisas lado a lado:

```text
┌────────────────────────────────────────────────────────────┐
│ Tier list da primeira noite              Início   O duelo  │
├────────────────────────────────────────────────────────────┤
│ TÍTULO DA PÁGINA                                           │
│ ~~~~~~~~~~~~~~~~~~~~                                       │
│                                                            │
│ ┌─────────────────────┐    O QUE CUSTA CADA UMA            │
│ │          X          │    ~~~~~~~~~~~~~~~~~~~~            │
│ └─────────────────────┘                                    │
│                                                            │
│ Voltar à lista                                             │
├────────────────────────────────────────────────────────────┤
│ ~~~~~~~~~~~~~~~~                                           │
└────────────────────────────────────────────────────────────┘
```

A **ordem de leitura** é a ordem em que se encontra o conteúdo, e é a mesma nas duas. Na estreita, lê-se de cima para baixo, sem deslizar para o lado. Na larga, da esquerda para a direita e de cima para baixo: primeiro o desenho, e depois a tabela.

A ordem que conta é a do estreito, porque é a do conteúdo no ficheiro HTML. É também por ela que um **leitor de ecrã**, o programa que lê a página em voz alta, a lê a quem não a vê.

O erro típico é trocar a ordem ao passar para o largo, como pôr a tabela à esquerda do desenho só porque fica melhor.

### O mapa e os wireframes têm de concordar

O mapa e os wireframes descrevem o mesmo site, e por isso têm de dizer o mesmo. Imagina que um wireframe da tier list tem uma ligação "Os mobs", e o mapa não tem essa página. É uma **ligação sem destino**. Num site publicado, costuma dar o código 404.

Antes de dares o plano por acabado, confirma quatro coisas:

- cada ligação desenhada num wireframe leva a uma página que existe no mapa;
- cada linha do mapa aparece em algum wireframe, como uma ligação desenhada;
- os nomes são os mesmos no mapa e nos menus, porque "O duelo" num e "Cama ou tocha" noutro parecem páginas diferentes;
- o menu é igual em todos os wireframes, com as mesmas opções pela mesma ordem.

### O brief junta o plano num só documento

O **brief** é o resumo de um trabalho antes de começar: o que é, para quem é e o que tem de ter. A palavra é inglesa, e usa-se assim em Portugal. Para fazeres o teu, copias o [modelo do brief](../projeto/modelos/brief-e-wireframe.md), na pasta do projeto. O modelo diz o que se escreve em cada campo, com um exemplo, e em que tema se preenche. Neste tema preenches a primeira parte, "O plano".

O brief acaba com os **critérios de aceitação**, as condições que o site tem de cumprir para se dar por pronto. O erro típico é escrever critérios que ninguém consegue confirmar:

| Não se consegue confirmar | Confirma-se |
| --- | --- |
| "O site é fácil de usar" | "A partir do Início chega-se a qualquer página com uma só ligação" |
| "O menu está bem feito" | "O menu é igual em todas as páginas" |

## Exemplo guiado: o plano do Sobrevive à Noite

Neste exemplo faz-se o plano do Sobrevive à Noite. O site construído a partir dele está na pasta [sobrevive-a-noite-so-com-html](../exemplos/frontend/sobrevive-a-noite-so-com-html/README.md) dos exemplos.

### Passo 1: O utilizador e a tarefa principal

Quem começa um mundo novo morre muitas vezes na primeira noite, porque não conhece os mobs. As wikis têm tudo, mas são compridas, e o Creeper não espera.

- Para quem é: quem joga há pouco tempo e tem o telemóvel ao lado enquanto joga.
- A tarefa principal: saber, depressa, o que fazer com o mob que tem à frente.

A história de uma visita, que o plano tem de permitir: "Está a escurecer, e a Marta vê um Creeper ao longe. Abre o site no telemóvel, encontra-o na lista e lê que não o pode deixar chegar perto. Mais tarde, quer saber o que é o Warden, de que lhe falaram, e carrega no nome dele. No fim, vai ver o que devia ter feito antes de escurecer."

### Passo 2: O inventário de conteúdos

| Conteúdo | Tipo | Origem |
| --- | --- | --- |
| Seis mobs, cada um com os corações, o que larga, uma dica e se é hostil, neutro ou pacífico | Lista | Os números são da Minecraft Wiki, e as dicas são nossas |
| O desenho do que cada mob larga | Imagens | Desenhadas por nós, porque as do jogo não se podem copiar |
| A ficha do Warden: como te encontra, o que fazer e onde saber mais | Texto e listas | Escrita por nós, com os números da wiki e uma ligação para ela |
| O que fazer antes de escurecer | Lista de passos | Escrita por nós |
| Quanto dura cada parte do dia | Tabela | A Minecraft Wiki |
| O aviso de que é um site de fãs | Texto | As regras da Mojang para os sites de fãs |

Agrupando as coisas parecidas, aparecem três grupos: os mobs, a ficha completa de um mob e a preparação da noite.

### Passo 3: As páginas

Dos três grupos saem três páginas:

- **Mobs**, a página inicial, com a lista dos seis. É aqui que a Marta começa.
- **A primeira noite**, com o que fazer antes de escurecer.
- **A ficha de cada mob**, uma por mob, todas com a mesma forma. Por agora, só o Warden tem ficha.

Pôs-se de lado uma alternativa: uma página para os mobs hostis, que te atacam, outra para os neutros e outra para os pacíficos. Com só seis mobs, a Marta tinha de saber que o Creeper é hostil antes de o encontrar, com ele a chegar. Se um dia houver cinquenta mobs, a decisão muda.

### Passo 4: O mapa do site

```mermaid
flowchart TD
    mobs["Mobs: quem podes encontrar esta noite"]
    warden["Warden: a ficha dele"]
    noite["A primeira noite: o que fazer antes de escurecer"]
    mobs --> warden
    mobs --> noite
```

A página dos mobs liga ao Warden, pela lista, e à primeira noite, pelo menu. As regras do mapa confirmam-se uma a uma: todas as páginas ficam a uma ligação da inicial, e de todas se volta pelo menu. O Warden não está no menu, porque as fichas vão ser muitas.

### Passo 5: Os wireframes da página inicial

O estreito, com as anotações à direita:

```text
┌──────────────────────────────┐
│ [X] Sobrevive à Noite        │   cabeçalho: o Sol e o nome do site
│ Mobs   A primeira noite      │   menu
├──────────────────────────────┤
│ TÍTULO DA PÁGINA             │   o assunto da página
│ ~~~~~~~~~~~~~~~~~~~~         │   uma frase
│                              │
│ [X]                          │   um mob: o desenho do que larga,
│ CREEPER                      │   o nome,
│ ~~~~~~~~~~~~~~~              │   se é hostil e quantos corações tem,
│ [X]                          │   os corações, em desenho,
│ ~~~~~~~~~~~~~~~              │   e a dica
│                              │
│ [X]                          │   mais cinco, com a mesma forma;
│ WARDEN                       │   só o Warden tem ligação
│ ~~~~~~~~~~~~~~~              │
│ [X]                          │
│ ~~~~~~~~~~~~~~~              │
├──────────────────────────────┤
│ ~~~~~~~~~~~~~~~~~~           │   rodapé: o aviso de site de fãs
└──────────────────────────────┘
```

A ordem é a hierarquia de informação da página: onde estou, o que há aqui, e logo a seguir os mobs. A Marta está com pressa, e por isso não há texto comprido antes da lista.

No largo, o menu sobe para a linha do nome e os mobs ficam três por linha:

```text
┌──────────────────────────────────────────────────────────────┐
│ [X] Sobrevive à Noite                Mobs   A primeira noite │
├──────────────────────────────────────────────────────────────┤
│ TÍTULO DA PÁGINA                                             │
│ ~~~~~~~~~~~~~~~~~~~~                                         │
│                                                              │
│ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│ │[X]             │  │[X]             │  │[X]             │   │
│ │CREEPER         │  │ESQUELETO       │  │ENDERMAN        │   │
│ │~~~~~~~~~~      │  │~~~~~~~~~~      │  │~~~~~~~~~~      │   │
│ └────────────────┘  └────────────────┘  └────────────────┘   │
│ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐   │
│ │[X]             │  │[X]             │  │[X]             │   │
│ │LOBO            │  │OVELHA          │  │WARDEN          │   │
│ │~~~~~~~~~~      │  │~~~~~~~~~~      │  │~~~~~~~~~~      │   │
│ └────────────────┘  └────────────────┘  └────────────────┘   │
├──────────────────────────────────────────────────────────────┤
│ ~~~~~~~~~~~~~~~~~~                                           │
└──────────────────────────────────────────────────────────────┘
```

Lido da esquerda para a direita e de cima para baixo, o Creeper continua a ser o primeiro e o Warden o último.

### Passo 6: O wireframe da ficha do Warden

```text
┌──────────────────────────────┐
│ [X] Sobrevive à Noite        │   cabeçalho igual ao da página inicial
│ Mobs   A primeira noite      │
├──────────────────────────────┤
│ TÍTULO: O NOME DO MOB        │
│ ~~~~~~~~~~~~~~~~~~~~         │   o aviso mais importante
│ ┌────────────────────┐       │   desenho: onde ele aparece
│ │         X          │       │
│ └────────────────────┘       │
│ legenda do desenho           │
│                              │
│ COMO TE ENCONTRA             │   as partes da ficha
│ - ~~~~~~~~~~~~~~~            │
│ O QUE FAZER QUANDO APARECE   │
│ 1. ~~~~~~~~~~~~~~            │
│ 2. ~~~~~~~~~~~~~~            │
│ SABER MAIS                   │   ligação para a wiki
│ ~~~~~~~~~~~~~~~              │
│                              │
│ ┌──────────────────────┐     │   uma nota à parte
│ │Vale a pena matá-lo?  │     │
│ └──────────────────────┘     │
│ Voltar aos mobs              │   ligação de regresso
├──────────────────────────────┤
│ ~~~~~~~~~~~~~~~~~~           │   rodapé igual ao da página inicial
└──────────────────────────────┘
```

O cabeçalho e o rodapé são iguais, para a Marta reconhecer que continua no mesmo site. O aviso vem logo a seguir ao nome, porque é o que lhe pode salvar a vida. A nota fica numa caixa à parte, porque se pode saltar.

### Passo 7: Verificar

| Ligação desenhada | Onde está | Destino no mapa | Resultado |
| --- | --- | --- | --- |
| Mobs, no menu | Todas as páginas | Mobs | Existe |
| A primeira noite, no menu | Todas as páginas | A primeira noite | Existe |
| Warden, na lista | Página inicial | Warden | Existe |
| Voltar aos mobs | Ficha do Warden | Mobs | Existe |
| Os mobs que podes encontrar | No texto de A primeira noite | Mobs | Existe |
| Minecraft Wiki, em Saber mais | Ficha do Warden | Nenhum: é outro site | Confirma-se no browser |

Numa primeira versão, a ficha do Warden tinha uma caixa "Outros mobs perigosos", com ligações para o Creeper e para o Esqueleto. A verificação apanhou o problema: essas fichas não estão no mapa, porque ainda não existem. A caixa deu lugar à nota "Vale a pena matá-lo?", que não tem ligações.

Escrevem-se então os critérios de aceitação desta etapa:

- a partir da página dos mobs chega-se a qualquer página com uma só ligação;
- o menu é igual em todas as páginas, com Mobs e A primeira noite por esta ordem;
- nenhuma ligação fica sem destino.

Por fim, conta-se a história da Marta com o plano na mão. Ela abre o site, e o Creeper é o primeiro da lista. Mais tarde, carrega em Warden e lê a ficha. No fim, carrega em A primeira noite, no menu. A história conta-se sem nenhum salto que o plano não mostre, e por isso o plano está pronto.

## Erros frequentes

| O que vês no teu plano | Porque acontece | Como se corrige |
| --- | --- | --- |
| O mapa não para de crescer, e nenhuma página fica feita | O tema é grande demais. "Um site sobre futebol" dá para mil páginas | Escolhe uma parte pequena. "Uma equipa inventada, com os jogos da época" dá para três páginas bem feitas |
| Dois wireframes têm menus diferentes | Cada página foi desenhada sem olhar para a outra | Copia o menu de um para o outro, com as mesmas opções pela mesma ordem |

## Palavras novas deste guia

- Internet: a rede que liga computadores do mundo inteiro e transporta dados entre eles.
- Web: o serviço de páginas ligadas umas às outras, que se abrem num browser e usam a Internet.
- HTML: a linguagem que diz o que cada coisa é; dá a estrutura.
- CSS: a linguagem que diz como cada coisa se apresenta; dá o aspeto.
- JavaScript: a linguagem que diz o que acontece quando se faz alguma coisa; dá o comportamento.
- Browser: o programa que pede as páginas, lê os ficheiros e desenha a página no ecrã.
- Ambiente de execução: o sítio onde um programa funciona; o da Web é o browser.
- DOM: a árvore que o browser constrói a partir do ficheiro HTML, enquanto a página está aberta.
- Elemento: cada ramo dessa árvore, como um título, um parágrafo ou uma ligação.
- Ferramentas do programador: as ferramentas do browser para ver uma página por dentro.
- Cliente: quem pede; na Web, o browser.
- Servidor: um computador sempre ligado, que guarda os ficheiros de um site e os envia a quem os pede.
- Folha de estilos: o ficheiro com o CSS de uma página.
- URL: o endereço de uma página, de uma imagem ou de outro ficheiro que se peça a um servidor.
- Protocolo: as regras de uma conversa entre computadores, como o `https`; é a primeira parte do URL.
- Domínio: o nome do servidor, como `www.example.com`.
- Caminho: as pastas e o ficheiro dentro do servidor, como `/mobs/creeper.html`.
- HTTP: o protocolo da Web; o `https` é o HTTP cifrado.
- Método: a parte do pedido que diz o que o browser quer; o mais comum é o `GET`, "dá-me este ficheiro".
- Código de resposta: o número de três algarismos que diz como correu o pedido, como 200 ou 404.
- Tarefa principal: o que o utilizador quer fazer no site.
- Hierarquia de informação: a ordem do que é mais importante numa página.
- Inventário de conteúdos: a lista de tudo o que um site vai ter, com a origem de cada coisa.
- Mapa do site: o desenho das páginas de um site e das ligações que levam a cada uma.
- Página perdida: uma página a que não se chega por nenhuma ligação.
- Wireframe: o esboço de uma página só com caixas. O estreito é para o telemóvel, e o largo para o computador.
- Anotação: o texto ao lado de uma zona do wireframe, a dizer o que ela é.
- Ordem de leitura: a ordem em que se encontra o conteúdo de uma página.
- Leitor de ecrã: um programa que lê a página em voz alta a quem não a vê.
- Ligação sem destino: uma ligação para uma página que não existe.
- Brief: o resumo de um trabalho antes de começar: o que é, para quem é e o que tem de ter.
- Critérios de aceitação: as condições que o site tem de cumprir para se dar por pronto.

## O que vem a seguir

No tema seguinte, o primeiro do Git, aprendes a guardar versões do teu trabalho.

## Para saber mais

- W3C, [uma cópia do primeiro site](https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html), em inglês: a página de 1992 que explicava a Web a quem nunca a tinha visto.
- MDN Web Docs, [como a Web funciona](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works): o caminho de um pedido, do browser ao servidor, em português do Brasil.
- MDN Web Docs, [o que são as ferramentas do programador](https://developer.mozilla.org/pt-BR/docs/Learn_web_development/Howto/Tools_and_setup/What_are_browser_developer_tools): os separadores das ferramentas, em português do Brasil.
- MDN Web Docs, [a lista dos códigos de resposta do HTTP](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status): todos os códigos, com o que quer dizer cada um, em português do Brasil.

![Rodapé](../imagens/rodape.png)
