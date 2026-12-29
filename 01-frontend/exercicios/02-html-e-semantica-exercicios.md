![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: HTML e semântica

Nesta ficha, escreves as páginas de um canal de clips, só com HTML. Os exercícios 1 a 19 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-por-escrever](../../exemplos/frontend/falhei-outra-vez-por-escrever/README.md), fora do teu site, e põe as respostas escritas num `respostas.md` lá dentro. Para rever: o [guia do tema](../02-html-e-semantica.md) e o [laboratório](../laboratorios/02-html-e-semantica-laboratorio.md).

## O cenário

O Falhei Outra Vez é um canal inventado, que mostra clips de coisas que correm mal. Nesta primeira versão só há dois clips, e por isso cabem os dois no menu. As páginas crescem de exercício para exercício. No fim, as que escreveste e os desenhos ficam assim:

```text
falhei-outra-vez-por-escrever/
├── regras.html
├── noticias.html
├── clips/
│   ├── panquecas.html
│   └── skate.html
└── imagens/
    ├── penso.svg
    ├── percurso.svg
    └── skate.svg
```

Os textos já estão escritos, no `textos.txt`. Copia-os de lá: o teu trabalho são as etiquetas.

## As etiquetas e o esqueleto

### Exercício 1: As partes de um elemento

Estas duas linhas são de outra página do canal. Responde no `respostas.md`.

```html
<p>Antes de tentares, <strong>lê as <a href="regras.html">regras da chamada</a> até ao fim</strong>.</p>
<img src="imagens/penso.svg" alt="" width="96" height="35">
```

**a)** Quantos elementos há nas duas linhas? Escreve o nome de cada um.

**b)** Escreve a etiqueta de abertura e a de fecho do elemento `a`.

**c)** Faz a lista dos atributos do `img`, com o valor de cada um.

**d)** Porque é que o `img` não tem etiqueta de fecho?

**e)** Qual é o elemento pai do `a`?

Rever: [Etiquetas e elementos](../02-html-e-semantica.md#etiquetas-e-elementos), [Atributos](../02-html-e-semantica.md#atributos) e [Elementos dentro de elementos](../02-html-e-semantica.md#elementos-dentro-de-elementos).

### Exercício 2: A primeira página

Cria `regras.html`, com o esqueleto completo, escrito à mão. O separador do browser mostra `Regras da chamada | Falhei Outra Vez`. A janela mostra o título principal e a primeira frase dos textos dessa página, e mais nada.

Rever: [O esqueleto completo de uma página](../02-html-e-semantica.md#o-esqueleto-completo-de-uma-página) e [O que vai no head](../02-html-e-semantica.md#o-que-vai-no-head).

## Os títulos e o texto

### Exercício 3: As três partes das regras

Em `regras.html`, acrescenta "Antes de entrares", "Durante a chamada" e "Se correr mal". Cada parte tem o seu título e os seus textos, em parágrafos. São três partes da página, todas com a mesma importância.

Rever: [Títulos: de h1 a h6](../02-html-e-semantica.md#títulos-de-h1-a-h6).

### Exercício 4: As panquecas

Cria a pasta `clips` e, lá dentro, `panquecas.html`, com o esqueleto completo e um `title` que siga a forma do das regras. Põe na página os textos até ao fim da parte "O teto". "A massa" e "O teto" são os dois momentos de "O que correu mal".

Nestes textos há uma frase que é um aviso, e uma palavra que tem a força da frase dela. Marca as duas com o elemento certo.

Rever: [Títulos: de h1 a h6](../02-html-e-semantica.md#títulos-de-h1-a-h6) e [Parágrafos e texto com significado](../02-html-e-semantica.md#parágrafos-e-texto-com-significado).

### Exercício 5: O mesmo título noutra página

A página inicial do canal tem o título principal "Falhei Outra Vez". Uma das partes dela chama-se "Os clips" e tem um cartão por clip, cada um com o título do clip. Que nível leva lá "Fiz panquecas sem receita"? E na página das panquecas? Justifica no `respostas.md`, numa frase.

Rever: [Títulos: de h1 a h6](../02-html-e-semantica.md#títulos-de-h1-a-h6).

## As listas

### Exercício 6: O que é preciso para entrar

Em `regras.html`, na parte "Antes de entrares", troca os parágrafos das três coisas por uma lista. A frase "Precisas de três coisas." continua a ser um parágrafo. No separador Elements, não há parágrafos vazios.

Rever: [Listas](../02-html-e-semantica.md#listas).

### Exercício 7: Três listas

Em `panquecas.html`, acrescenta "Como se limpa um teto", "As panquecas, da melhor à pior" e "Quem apareceu no clip". Cada uma tem o seu título e uma lista. Em cada lista, decide se é ordenada, e diz porquê num comentário logo antes dela, com o teste da troca.

Rever: [Listas](../02-html-e-semantica.md#listas).

<details>
<summary>Pista</summary>

O teste pergunta se a informação fica errada, e não se a lista fica menos arrumada.

</details>

## As ligações e os caminhos

### Exercício 8: A primeira ligação

No fim de `regras.html`, acrescenta a última frase dos textos dessa página. Põe uma ligação para a página das panquecas nas palavras que dizem o destino. Carrega nela: abre-se a página das panquecas.

Rever: [Uma ligação leva a outro sítio](../02-html-e-semantica.md#uma-ligação-leva-a-outro-sítio) e [Caminhos relativos](../02-html-e-semantica.md#caminhos-relativos).

### Exercício 9: Três destinos

Cria `clips/skate.html`, com o esqueleto, o título principal e a primeira frase.

**a)** Acrescenta as frases que faltam ao fim das duas páginas dos clips, cada uma com a sua ligação:

| Página | A frase | Para onde leva |
| --- | --- | --- |
| `panquecas.html` | "A seguir, vê o skate." | A página do skate |
| `panquecas.html` | "Quem sabe o que faz segue a receita da Wikipédia." | `https://pt.wikipedia.org/wiki/Panqueca` |
| `skate.html` | "Lê as regras antes de tentares." | A página das regras |

**b)** Um colega escreveu, na página das regras, `src="C:\Users\Tom\Desktop\canal\imagens\skate.svg"`. A imagem aparece no computador dele? E no teu, se copiares a pasta dele? Escreve o caminho certo e explica porquê, no `respostas.md`.

Rever: [Caminhos relativos](../02-html-e-semantica.md#caminhos-relativos) e [O destino de uma ligação](../02-html-e-semantica.md#o-destino-de-uma-ligação).

<details>
<summary>Pista</summary>

O caminho parte da pasta onde está a página que tem a ligação. As duas páginas dos clips estão dentro de `clips`.

</details>

## As imagens

### Exercício 10: A miniatura do skate

Em `skate.html`, a seguir à primeira frase, põe a imagem `skate.svg`, com 320 por 180 píxeis. O texto da página não diz o que está no desenho.

Rever: [Imagens](../02-html-e-semantica.md#imagens) e [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

### Exercício 11: O percurso

Em `skate.html`, antes da frase das regras, acrescenta a parte "As quedas". Lá dentro fica a imagem `percurso.svg`, também com 320 por 180, com a legenda que está nos textos. Só o desenho mostra por onde o skate andou. Quem não o vê também tem de ficar a saber.

Rever: [Imagem com legenda: figure e figcaption](../02-html-e-semantica.md#imagem-com-legenda-figure-e-figcaption) e [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

<details>
<summary>Pista</summary>

Ao telefone, "o percurso do skate" não chegava. O que perguntava a outra pessoa?

</details>

### Exercício 12: O penso em que se carrega

No fim de `skate.html`, por baixo da frase das regras, põe o penso do canal, `penso.svg`, com 96 por 35 píxeis. Está sozinho, sem texto ao lado, e quem carrega nele vai para a página das regras.

Rever: [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

## As zonas da página

### Exercício 13: O topo e o fundo das regras

Em `regras.html`, põe cada coisa na sua zona e acrescenta as que faltam:

- no topo, o penso, com 96 por 35 píxeis, ao lado do texto "Falhei Outra Vez";
- também no topo, o menu, com Regras, Panquecas e Skate;
- no fundo, o texto do rodapé;
- entre os dois, o que já lá estava.

Rever: [As zonas da página: header, nav, main e footer](../02-html-e-semantica.md#as-zonas-da-página-header-nav-main-e-footer).

### Exercício 14: O mesmo menu, de outra pasta

Põe as mesmas zonas nas duas páginas dos clips. Quem vê as três páginas encontra o mesmo topo, o mesmo menu e o mesmo rodapé. Em cada uma, as três ligações do menu funcionam e o penso aparece.

Rever: [As zonas da página: header, nav, main e footer](../02-html-e-semantica.md#as-zonas-da-página-header-nav-main-e-footer) e [Caminhos relativos](../02-html-e-semantica.md#caminhos-relativos).

### Exercício 15: As partes das regras

Em `regras.html`, põe cada parte do conteúdo que tem título dentro do elemento certo. Quantas ficaram? O que está dentro do `main` e fora delas? Responde no `respostas.md`.

Rever: [As partes do conteúdo: section, article e aside](../02-html-e-semantica.md#as-partes-do-conteúdo-section-article-e-aside).

### Exercício 16: As notícias

Cria `noticias.html`, a partir deste plano, de cima para baixo:

1. o topo do canal, com o menu;
2. o título principal;
3. três notícias, cada uma com o título, o dia e uma frase;
4. "De onde vem o penso", com duas frases sobre o símbolo do canal;
5. o rodapé.

Escolhe os elementos das zonas 3 e 4 com as perguntas do guia. Num comentário logo antes de cada escolha, escreve a razão. No fim, acrescenta Notícias ao menu das quatro páginas.

Rever: [As partes do conteúdo: section, article e aside](../02-html-e-semantica.md#as-partes-do-conteúdo-section-article-e-aside).

<details>
<summary>Pista</summary>

Na zona 3, faz as perguntas sobre uma só notícia, e não sobre as três juntas. Segue a ordem do diagrama e para na primeira a que respondes sim.

</details>

## As tabelas

### Exercício 17: As catorze quedas

Em `skate.html`, por baixo do percurso, escreve uma tabela com estes dados. Tem uma linha por parte do dia e a legenda "Quedas de skate num só dia".

| Parte do dia | Quedas |
| --- | --- |
| Manhã | 6 |
| Depois do almoço | 5 |
| Fim da tarde | 3 |

Rever: [Uma tabela de dados cruza linhas e colunas](../02-html-e-semantica.md#uma-tabela-de-dados-cruza-linhas-e-colunas).

### Exercício 18: Quem aguentou mais tempo

O canal mediu quanto tempo cada pessoa aguentou em cima do skate:

- a Bia aguentou 4 segundos de manhã e 9 à tarde;
- o Dinis aguentou 2 segundos de manhã e 31 à tarde;
- o Rui aguentou 6 segundos de manhã, e à tarde não quis tentar.

**a)** Em `skate.html`, antes da frase das regras, acrescenta a parte "Quem aguentou mais tempo", com uma tabela destes valores. A legenda é tua. Decide o que fica nas linhas e o que fica nas colunas, e justifica num comentário logo antes da tabela.

**b)** Um leitor de ecrã chega à célula dos 31 segundos. Que duas informações pode dizer, além do valor? De que elementos as tira? Responde no `respostas.md`.

Rever: [Uma tabela de dados cruza linhas e colunas](../02-html-e-semantica.md#uma-tabela-de-dados-cruza-linhas-e-colunas) e [Os cabeçalhos e a legenda dizem o que é cada valor](../02-html-e-semantica.md#os-cabeçalhos-e-a-legenda-dizem-o-que-é-cada-valor).

<details>
<summary>Pista</summary>

A célula do canto, no `thead`, também é um `th`. E o Rui, à tarde, também tem uma célula.

</details>

## Encontrar um erro

### Exercício 19: As opiniões que desapareceram

O `opinioes.html` já vem escrito. No ficheiro há três opiniões de quem viu o clip das panquecas. No browser não aparece nenhuma, e não há mensagem de erro. Encontra a causa e corrige-a, sem mexeres nos textos.

No fim do ficheiro, escreve um comentário com três linhas:

```html
<!-- Caso: o que devia aparecer e o que apareceu.
     Causa: porque é que acontece.
     Mudei: a linha, antes e depois. -->
```

Rever: [Como o browser lida com os erros](../02-html-e-semantica.md#como-o-browser-lida-com-os-erros) e [Atributos](../02-html-e-semantica.md#atributos).

<details>
<summary>Pista</summary>

No separador Elements, passa o rato pela ligação que está na frase e lê o `href` dela até ao fim.

</details>

## Desafios

1. No teu site, acrescenta uma terceira página do teu mapa. O menu fica igual nas três. Se o conteúdo o justificar, usa um elemento que ainda não usaste lá, como um `article` ou um `aside`. Escreve a razão num comentário logo antes dele. Depois, verifica as três páginas e regista a verificação no `registo.md`, ao lado da pasta do teu site. Rever: [Verificar uma página](../02-html-e-semantica.md#verificar-uma-página).
2. O `convidados.html` abre sem nenhum aviso e parece quase normal, mas tem cinco erros. Corrige-os. Junto do que te deu mais trabalho a encontrar, põe um comentário a dizer quem era prejudicado por ele, e como. Rever: [O destino de uma ligação](../02-html-e-semantica.md#o-destino-de-uma-ligação).
3. Um colega refez a página das notícias com uma tabela de uma linha e duas colunas. O menu ficou numa coluna e as notícias na outra. Diz-te que a página tem mesmo dados: o título e o dia de cada notícia. Que parte da página podia ser uma tabela de dados, e que parte nunca pode? Responde no `respostas.md`. Rever: [Tabelas não servem para arrumar a página](../02-html-e-semantica.md#tabelas-não-servem-para-arrumar-a-página).

## Critérios de conclusão

- O `respostas.md` tem as respostas dos exercícios 1, 5, 9 b), 15 e 18 b), com o número e a letra da alínea.
- As quatro páginas têm o esqueleto completo, com um `title` diferente em cada uma, e o mesmo topo, menu e rodapé.
- Cada página tem um só `h1`, e nenhum título salta um nível a descer.
- As ligações das quatro páginas chegam ao sítio certo, também só com o teclado.
- Todas as imagens têm `alt`, e nenhum repete a legenda ou o texto ao lado.
- As duas tabelas têm legenda e cabeçalhos com `scope`.
- O `opinioes.html` mostra as três opiniões e tem as três linhas do relatório.
- Entregaste a tua cópia da pasta, como o professor indicou.

![Rodapé](../../imagens/rodape.png)
