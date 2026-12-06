![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: CSS e Flexbox

## O que vais construir

Dás aspeto ao teu site com uma folha de estilos, sem mudar o HTML. Primeiro escolhes um objeto do mundo do teu tema, as cores dele e uma letra. Depois, as páginas ganham essas cores, essa letra, um cabeçalho arrumado e cartões que se arrumam sozinhos.

No exemplo, o clube de xadrez passa a ser uma folha de anotação pousada no tabuleiro. Numa janela larga, fica assim:

![A página do clube de xadrez no fim do laboratório.](../../imagens/clube-de-xadrez-com-css.png)

1. [Fase 1: A folha de estilos externa](#fase-1-a-folha-de-estilos-externa)
2. [Fase 2: O browser já tem estilos](#fase-2-o-browser-já-tem-estilos)
3. [Fase 3: As cores](#fase-3-as-cores)
4. [Fase 4: As variáveis de CSS](#fase-4-as-variáveis-de-css)
5. [Fase 5: O tipo de letra e o tamanho do texto](#fase-5-o-tipo-de-letra-e-o-tamanho-do-texto)
6. [Fase 6: O seletor descendente](#fase-6-o-seletor-descendente)
7. [Fase 7: O Flexbox põe os filhos lado a lado](#fase-7-o-flexbox-põe-os-filhos-lado-a-lado)
8. [Fase 8: O espaço entre os itens e o alinhamento](#fase-8-o-espaço-entre-os-itens-e-o-alinhamento)
9. [Fase 9: O seletor de classe](#fase-9-o-seletor-de-classe)
10. [Fase 10: O modelo de caixa](#fase-10-o-modelo-de-caixa)
11. [Fase 11: A largura de uma caixa e o box-sizing](#fase-11-a-largura-de-uma-caixa-e-o-box-sizing)
12. [Fase 12: Os itens que passam à linha seguinte e crescem](#fase-12-os-itens-que-passam-à-linha-seguinte-e-crescem)
13. [Fase 13: O foco tem de se ver](#fase-13-o-foco-tem-de-se-ver)

## O que precisas

- O VS Code e o Chrome ou o Edge, com as ferramentas do programador, que abres com F12.
- A pasta do teu site, já no Git, do [laboratório do tema 01 do Git](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md), com o `registo.md` ao lado dela. Se não a tens, faz primeiro esse laboratório, que diz como montar o site a partir do clube de xadrez.
- Internet, para descarregares a letra, ou a [pasta de apoio](03-css-e-flexbox-laboratorio/README.md), se o teu site é o clube de xadrez.

## Preparar o projeto

1. Abre a pasta do teu site no VS Code, com Open Folder..., no menu File, e abre o terminal, com New Terminal, no menu Terminal.

2. Corre o `git status`. Deve responder `nothing to commit, working tree clean`. Isto quer dizer que o teu site está todo guardado, e cada mudança deste laboratório vai aparecer no `git diff`. Se aparecerem ficheiros mudados, guarda-os primeiro num commit, como no laboratório do Git.

3. Abre o `registo.md`, com Open Recent, no menu File, e escreve no fim o título `## Laboratório de CSS`. É aí que vais registar o que o laboratório pede.

4. Abre a página inicial do teu site no Chrome ou no Edge e deixa-a aberta num separador, porque vais recarregá-la muitas vezes.

5. Escolhe de onde vem a cara do teu site. Um site parece feito a partir de um modelo quando tem o que se vê em todo o lado. É o fundo creme, a faixa colorida por cima, a letra dos menus do computador e os cartões brancos. Um site com cara própria vai buscá-la ao mundo do seu tema. O objeto não se desenha: dá as cores, a letra dos títulos e o fundo onde a página fica pousada. No `registo.md`, por baixo do título, responde a três perguntas, numa linha cada:

   - Que objeto do mundo do teu tema pode ser a tua página? Um site de receitas pode ser um cartão de cozinha, e um de futebol um bilhete de jogo.
   - Que cores tem esse objeto? Escolhe três ou quatro: uma clara, para o fundo do texto, uma escura, para o texto, e uma ou duas fortes.
   - Que letra combina com ele, nos títulos? Procura-a em `fonts.google.com`, onde todas as letras têm uma licença que deixa usá-las num site.

   No exemplo:

   ```text
   O objeto: a folha onde se anotam as jogadas num torneio, pousada no tabuleiro de vinil.
   As cores: o verde do tabuleiro, o creme das casas claras, o papel e a tinta preta.
   A letra dos títulos: Young Serif, das Google Fonts.
   ```

   Os códigos das cores escolhes nas fases 1 e 3, já com a página à vista. Até à fase 11, a página ainda tem o aspeto de um modelo, e é aí que passa a ser o teu objeto.

6. Descarrega a letra dos títulos. Na página dela, em `fonts.google.com`, carrega em Get font e depois em Download all. O browser guarda um ficheiro `.zip`, uma pasta comprimida, na pasta das transferências. Abre-o com duplo clique. Lá dentro estão o ficheiro da letra, acabado em `-Regular.ttf`, e a licença, um ficheiro `.txt`, quase sempre `OFL.txt`. Se o zip tiver uma pasta `static`, o ficheiro da letra está nela. Se houver vários `-Regular.ttf`, usa o que só tem o nome da letra antes do `-Regular`.

7. Na pasta do teu site, ao lado da pasta `imagens`, cria a pasta `letras` e copia para lá esses dois ficheiros. No painel Explorer do VS Code, muda-lhes os nomes, com o botão direito e Rename...: minúsculas, hífenes entre as palavras e sem o `-Regular`. O VS Code mostra o nome inteiro, com a extensão, que o Explorador de Ficheiros do Windows esconde. No exemplo, ficam `young-serif.ttf` e `ofl.txt`. Se o teu site é o clube de xadrez, copia os dois da [pasta de apoio](03-css-e-flexbox-laboratorio/README.md). O que deves ver: no painel Explorer do VS Code, a pasta `letras`, com os dois ficheiros.

8. A letra não é tua, e por isso o site diz de onde veio. No `README.md` do teu site, na secção "Imagens e tipos de letra de outros", acrescenta uma linha como esta:

   ```text
   A letra dos títulos é a Young Serif, das Google Fonts, com a licença SIL Open Font License, que está em letras/ofl.txt.
   ```

   Escreve o nome da licença que vem no zip da tua letra. Se ainda não tens o `README.md`, escreve a linha no `registo.md`, para a passares para o README quando o criares.

## Fase 1: A folha de estilos externa

Crias a folha de estilos e ligas-lhe as duas páginas, com uma primeira regra que se nota logo. Rever: [A folha de estilos externa](../03-css-e-flexbox.md#a-folha-de-estilos-externa).

1. No painel Explorer, carrega num espaço sem ficheiros, para o ficheiro novo não ir parar à pasta `imagens`. Carrega em New File..., escreve `estilos.css` e carrega em Enter. Cria `estilos.css` com esta primeira versão, que só muda o fundo da página:

   ```css
   /* estilos.css: a folha de estilos do site do Clube de Xadrez.
      As duas páginas ligam-se a ela com o elemento link, no head. */

   /* Um fundo da cor do papel, para confirmar que a folha está ligada. */
   body {
     background-color: #f7f2e4;
   }
   ```

   Usa a cor clara do teu objeto. Antes do código, o VS Code mostra um quadradinho com a cor. Passa o rato por ele: abre-se uma janela de escolher cores, e o código muda quando mexes nela.

2. Em `index.html`, a seguir à linha do `title`, acrescenta:

   ```html
   <!-- A folha de estilos: o mesmo ficheiro dá o aspeto às duas páginas. -->
   <link rel="stylesheet" href="estilos.css">
   ```

   Faz o mesmo na segunda página, `torneios.html` no exemplo. Guarda os três ficheiros.

3. Antes de recarregares, prevê o que muda na página. Depois recarrega, com F5, ou Cmd+R no Mac. O que deves ver: o fundo da página com a tua cor, e tudo o resto igual. Isto quer dizer que o browser encontrou o `estilos.css`. Se o fundo continuar branco, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

4. Abre a segunda página, pelo menu. O que deves ver: o mesmo fundo, porque as duas páginas usam a mesma folha.

### Paragem 1

As duas páginas estão ligadas ao `estilos.css`, e a primeira regra funciona.

Pensa antes de continuares: o HTML das tuas páginas mudou? A resposta: só ganhou o `link`. O que cada elemento é continua igual, e o aspeto passou a vir do `estilos.css`.

## Fase 2: O browser já tem estilos

Vês no inspetor os estilos que o browser dá aos elementos e tiras a margem que ele põe à volta da página. Rever: [O browser já tem estilos](../03-css-e-flexbox.md#o-browser-já-tem-estilos).

1. Abre as ferramentas do programador, com F12. No separador Elements, carrega no `h1`. Do lado direito, no separador Styles, procura uma regra marcada `user agent stylesheet`, com `font-size: 2em` e `font-weight: bold`. É dos estilos do browser que vem o título grande e a negrito.

2. Carrega agora no `body`, no separador Elements. No separador Styles, a regra `user agent stylesheet` do `body` tem `margin: 8px`. É essa margem que deixa um espaço entre o conteúdo e os lados da janela.

3. Em `estilos.css`, na regra do `body`, acrescenta a linha `margin: 0;`, a seguir à abertura da chaveta. Guarda e recarrega. O que deves ver: o texto encostado aos lados da janela. No separador Styles, a margem do browser aparece agora riscada, porque a tua regra ganhou.

### Paragem 2

A página já não tem a margem do browser, e sabes encontrar no inspetor de onde vem cada estilo.

Pensa antes de continuares: a tua regra do `body` e a do browser apanham o mesmo elemento. Porque é que ganhou a tua? A resposta: quando uma regra tua e uma do browser discordam, ganha sempre a tua.

## Fase 3: As cores

Dás cor ao texto, aos títulos e ao cabeçalho, e medes no inspetor se o texto se lê bem. Rever: [As cores](../03-css-e-flexbox.md#as-cores) e [O contraste entre o texto e o fundo](../03-css-e-flexbox.md#o-contraste-entre-o-texto-e-o-fundo).

1. Em `estilos.css`, acrescenta à regra do `body` a cor do texto, e a seguir à regra do `body` acrescenta duas regras novas. O ficheiro fica assim, com as tuas cores. A escura vai para o texto, a forte para os títulos e o cabeçalho, e a clara para o texto do cabeçalho.

   ```css
   /* estilos.css: a folha de estilos do site do Clube de Xadrez.
      As duas páginas ligam-se a ela com o elemento link, no head. */

   /* O corpo da página: as cores que os outros elementos herdam. */
   body {
     margin: 0;
     color: #221c17;
     background-color: #f7f2e4;
   }

   /* Os títulos na cor do tabuleiro. */
   h1,
   h2 {
     color: #3f6b4a;
   }

   /* O cabeçalho: texto da cor do papel sobre a cor do tabuleiro. */
   header {
     color: #f7f2e4;
     background-color: #3f6b4a;
   }
   ```

2. Guarda e recarrega. O que deves ver, no exemplo: os títulos verdes, e o cabeçalho numa faixa verde, com o nome do site na cor do papel. Por cima da faixa fica uma tira da cor do fundo, que é a margem que o browser dá ao parágrafo do nome. As ligações do menu continuam azuis e quase não se veem.

3. Mede o contraste dos títulos. No separador Elements, carrega no `h1`. No separador Styles, na regra `h1, h2`, carrega no quadrado colorido ao lado da cor. Na janela de escolher cores, procura a linha `Contrast ratio`. O que deves ver: um número, que no exemplo é perto de 5,5, e uma marca a dizer que chega. Se o número for menor do que 4,5, escolhe uma cor mais escura e volta a medir.

4. Mede o contraste do texto do cabeçalho. No separador Elements, carrega no parágrafo do nome do site. No separador Styles, a cor dele aparece em `Inherited from header`: carrega no quadrado colorido dessa cor e lê o `Contrast ratio`. Se for menor do que 4,5, escurece a cor forte e mede outra vez os dois. No `registo.md`, por baixo das tuas respostas, escreve os dois números.

### Paragem 3

O site tem as suas cores, e os dois contrastes estão no `registo.md`.

Pensa antes de continuares: porque é que o parágrafo do nome do site ficou da cor do papel, se a regra é do `header`? A resposta: a cor do texto herda-se. O parágrafo está dentro do `header` e herda a cor dele.

## Fase 4: As variáveis de CSS

Dás nomes às tuas cores e trocas as cores escritas nas regras pelos nomes. Rever: [As variáveis de CSS](../03-css-e-flexbox.md#as-variáveis-de-css).

1. Em `estilos.css`, a seguir ao comentário do início, acrescenta:

   ```css
   /* As cores do site, com os nomes do material do clube. */
   :root {
     --cor-tabuleiro: #3f6b4a;
     --cor-papel: #f7f2e4;
     --cor-tinta: #221c17;
   }
   ```

   Dá às tuas cores os nomes das coisas do teu mundo, como as escreveste no `registo.md`, e não o nome da cor. Se um dia mudares o verde, `--cor-tabuleiro` continua a dizer o que é.

2. Nas regras do `body`, do `h1, h2` e do `header`, troca cada cor pela variável com o mesmo valor. A regra do `body`, por exemplo, fica assim:

   ```css
   body {
     margin: 0;
     color: var(--cor-tinta);
     background-color: var(--cor-papel);
   }
   ```

   A cor do papel aparece duas vezes, no fundo da página e no texto do cabeçalho, e as duas passam a `var(--cor-papel)`.

3. Guarda e recarrega. O que deves ver: a página exatamente igual. Isto quer dizer que as variáveis têm os mesmos valores.

4. Para pôr as variáveis à prova, muda o valor de `--cor-tabuleiro` para uma cor bem diferente, como `#8b1e3f`, e recarrega. O que deves ver: os títulos e o cabeçalho com a cor nova ao mesmo tempo. Volta a pôr a tua cor.

### Paragem 4

Todas as cores do site estão escritas uma só vez, no `:root`.

Pensa antes de continuares: o que tens de mudar para pôr o site inteiro noutra cor forte? A resposta: só uma linha do `:root`, a da `--cor-tabuleiro`, no exemplo.

## Fase 5: O tipo de letra e o tamanho do texto

Ligas ao site a letra que descarregaste e escolhes a do texto e os tamanhos, em `rem`. Depois guardas no Git a primeira parte do aspeto. Rever: [O tipo de letra e o tamanho do texto](../03-css-e-flexbox.md#o-tipo-de-letra-e-o-tamanho-do-texto), [Uma letra guardada no site](../03-css-e-flexbox.md#uma-letra-guardada-no-site) e [As unidades: px e rem](../03-css-e-flexbox.md#as-unidades-px-e-rem).

1. Em `estilos.css`, a seguir à regra do `:root`, acrescenta a regra que dá um nome à letra da pasta `letras`. Escreve o nome da tua letra no `font-family` e o do teu ficheiro no `url`:

   ```css
   /* A letra dos títulos, guardada na pasta letras do site. */
   @font-face {
     font-family: "Young Serif";
     src: url("letras/young-serif.ttf");
   }
   ```

   O `font-family` desta regra é o nome que dás à letra, e o `url` é o caminho do ficheiro. Sozinha, a regra não muda nada na página.

2. Na regra do `body`, a seguir ao `margin: 0;`, acrescenta a letra e o tamanho do texto:

   ```css
   font-family: Georgia, serif;
   font-size: 1.125rem;
   line-height: 1.5;
   ```

   A Georgia já vem no Windows e no macOS. Se o teu objeto pede uma letra sem traços nas pontas, usa a lista do guia, a do `system-ui`.

3. Na regra `h1, h2`, a seguir à abertura da chaveta, acrescenta:

   ```css
   font-family: "Young Serif", Georgia, serif;
   font-weight: normal;
   line-height: 1.2;
   ```

   O nome entre aspas é o do `@font-face`, e a Georgia fica para o caso de o browser não encontrar o ficheiro. A Young Serif só tem a grossura normal: sem o `font-weight`, o browser engrossava-a à força. O `line-height` aproxima as linhas de um título comprido.

4. Guarda e recarrega. O que deves ver: os títulos na letra nova, e o texto na Georgia, maior e com as linhas mais afastadas. Para confirmares que a letra veio do ficheiro, carrega no `h1`, no separador Elements, e abre o separador Computed. No fim, em Rendered Fonts, aparece o nome da tua letra. Se aparecer Georgia, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

5. Guarda esta parte num commit. No terminal:

   ```bash
   git status
   git add estilos.css index.html torneios.html letras README.md
   git diff --staged
   git commit -m "Acrescenta as cores e a letra do site"
   ```

   O que deves ver: no `git status`, o `estilos.css` e a pasta `letras/` em `Untracked files`, e as duas páginas e o README em `Changes not staged for commit`. O nome de uma pasta no `git add` junta tudo o que está dentro dela. No `git diff --staged`, as linhas novas com `+`, e `Binary files` no ficheiro da letra, que não é texto. Se a resposta não couber, sai com a tecla `q`. No fim, o commit responde `6 files changed`. Se não tens o `README.md`, tira-o do `git add`, e o commit responde `5 files changed`.

### Paragem 5

A primeira parte do aspeto do site está no histórico do Git, com a letra e a licença dela.

Pensa antes de continuares: porque é que o `font-size` do `body` se escreve `1.125rem`, e não `18px`, se no teu browser dá o mesmo? A resposta: em `rem`, o tamanho cresce quando alguém aumenta a letra nas definições do browser. Em `px`, ficava igual.

## Fase 6: O seletor descendente

Mudas só o que está dentro do cabeçalho, o nome do site, o menu e as ligações, sem lhes dares classes. Depois, dás cor às ligações do conteúdo. Rever: [O seletor descendente](../03-css-e-flexbox.md#o-seletor-descendente).

1. A seguir à regra do `header`, acrescenta a regra do nome do site, que escolhe só os parágrafos que estão dentro do `header`:

   ```css
   /* O nome do site, maior, na letra dos títulos, sem a margem dos parágrafos. */
   header p {
     margin: 0;
     font-family: "Young Serif", Georgia, serif;
     font-size: 1.75rem;
   }
   ```

   Guarda e recarrega. O que deves ver: o nome do site maior, na letra dos títulos, e a tira clara por cima da faixa desapareceu. O parágrafo do rodapé não mudou, porque não está dentro do `header`.

2. A seguir à regra `header p`, acrescenta:

   ```css
   /* O menu: a lista sem bolinhas nem o recuo onde elas ficavam. */
   nav ul {
     margin: 0;
     padding: 0;
     list-style: none;
   }
   ```

3. Guarda e recarrega. O que deves ver: o menu sem bolinhas e sem recuo. A lista "O que precisas de trazer", no conteúdo principal, continua com as suas bolinhas, porque não está dentro do `nav`.

4. No separador Elements, carrega na ligação "Início" do menu. No separador Styles, procura a cor. O que deves ver: o `color` do `header` aparece mais abaixo, em `Inherited from header`, riscado. A cor que vale vem de uma regra `user agent stylesheet`, chamada `a:-webkit-any-link`, com `color: -webkit-link`, que é o azul das ligações.

5. A seguir à regra do `nav ul`, acrescenta:

   ```css
   /* As ligações do cabeçalho na cor do papel: a cor das ligações não se herda. */
   header a {
     color: var(--cor-papel);
   }
   ```

   Guarda e recarrega. O que deves ver: as ligações do menu na cor do papel. Na segunda página, a ligação de voltar à página inicial continua azul, porque não está dentro do `header`.

6. A seguir à regra do `header a`, acrescenta a regra das ligações do conteúdo:

   ```css
   /* As ligações do conteúdo na cor do tabuleiro, e não no azul do browser. */
   main a {
     color: var(--cor-tabuleiro);
   }
   ```

   Guarda e recarrega a segunda página. O que deves ver: a ligação de voltar na cor forte do site, sublinhada como antes. O sublinhado fica, para a ligação se distinguir do texto sem depender só da cor. Mede o contraste dela, como na fase 3: no exemplo, é perto de 5,5.

7. Carrega outra vez na ligação "Início", no separador Elements. O que deves ver: a regra `header a` em cima, com o `color` a valer, e a regra do browser mais abaixo, com a cor riscada. Ao lado da regra `header a` está `estilos.css` e o número da linha.

8. No `registo.md`, escreve numa linha a regra que ganhou na cor da ligação "Início" e porque ganhou. Junta o ficheiro e a linha que o separador Styles mostra. Na linha seguinte, escreve o contraste da ligação de voltar.

### Paragem 6

O nome do site está maior e o menu não tem bolinhas. As ligações têm as cores do site: a do papel no cabeçalho e a forte no conteúdo.

Pensa antes de continuares: porque é que a ligação não herdou a cor do `header`, como o parágrafo do nome? A resposta: o browser tem uma regra para o `a`, que lhe dá o azul. Uma regra para o elemento ganha sempre à herança.

## Fase 7: O Flexbox põe os filhos lado a lado

Pões os itens do menu lado a lado, com o Flexbox. Rever: [O Flexbox põe os filhos lado a lado](../03-css-e-flexbox.md#o-flexbox-põe-os-filhos-lado-a-lado).

1. Antes de mexeres, prevê: se puseres `display: flex` no `nav`, os itens do menu ficam lado a lado? Experimenta no separador Styles: carrega no `nav`, no separador Elements. No topo do Styles, carrega dentro das chavetas de `element.style`, escreve `display`, carrega em Tab e escreve `flex`. O que deves ver: nada muda no menu. O `nav` tem um só filho, o `ul`, e é esse que fica sozinho na linha. Recarrega a página, para tirar a experiência.

2. No `:root`, a seguir à `--cor-tinta`, acrescenta a variável do espaço do site, `--espaco: 1rem;`. Muda o comentário por cima do `:root` para `/* As cores e o espaço do site. As cores têm os nomes do material do clube. */`. Na regra do `nav ul`, a seguir à abertura da chaveta, acrescenta:

   ```css
   display: flex;
   gap: var(--espaco);
   ```

3. Guarda e recarrega. O que deves ver: as ligações do menu lado a lado, com um espaço entre elas. O contentor é o `ul`, e os itens são os `li`.

### Paragem 7

O menu está numa linha, por baixo do nome do site.

Pensa antes de continuares: as ligações estão dentro dos `li`. São itens do contentor flex? A resposta: não. Os itens são só os filhos diretos do `ul`, os `li`. As ligações estão um nível abaixo.

## Fase 8: O espaço entre os itens e o alinhamento

Pões o nome do site e o menu na mesma linha, um em cada ponta, e guardas a arrumação num commit. Rever: [O espaço entre os itens e o alinhamento](../03-css-e-flexbox.md#o-espaço-entre-os-itens-e-o-alinhamento) e [Os itens que passam à linha seguinte e crescem](../03-css-e-flexbox.md#os-itens-que-passam-à-linha-seguinte-e-crescem).

1. Na regra do `header`, a seguir à abertura da chaveta, acrescenta:

   ```css
   display: flex;
   flex-wrap: wrap;
   justify-content: space-between;
   align-items: center;
   gap: var(--espaco);
   padding: var(--espaco);
   ```

2. Guarda e recarrega. O que deves ver: o nome do site à esquerda e o menu à direita, na mesma linha, alinhados pelo meio. A faixa tem espaço à volta.

3. Estreita a janela do browser o mais que dá, arrastando o lado direito. Depois aumenta o zoom para 200%, com Ctrl e a tecla +, ou Cmd e + no Mac. O que deves ver: quando o nome e o menu já não cabem lado a lado, o menu passa para baixo do nome. É o `flex-wrap`. Volta o zoom a 100%, com Ctrl e 0, ou Cmd e 0 no Mac, e alarga a janela.

4. Guarda a arrumação num commit:

   ```bash
   git add estilos.css
   git commit -m "Arruma o cabeçalho e o menu com o Flexbox"
   ```

   O que deves ver: `1 file changed`.

### Paragem 8

O cabeçalho tem o nome e o menu na mesma linha, como no wireframe largo, e a arrumação está no Git.

O ficheiro `estilos.css` do exemplo, como deve estar agora:

```css
/* estilos.css: a folha de estilos do site do Clube de Xadrez.
   As duas páginas ligam-se a ela com o elemento link, no head. */

/* As cores e o espaço do site. As cores têm os nomes do material do clube. */
:root {
  --cor-tabuleiro: #3f6b4a;
  --cor-papel: #f7f2e4;
  --cor-tinta: #221c17;
  --espaco: 1rem;
}

/* A letra dos títulos, guardada na pasta letras do site. */
@font-face {
  font-family: "Young Serif";
  src: url("letras/young-serif.ttf");
}

/* O corpo da página: as cores que os outros elementos herdam. */
body {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 1.125rem;
  line-height: 1.5;
  color: var(--cor-tinta);
  background-color: var(--cor-papel);
}

/* Os títulos na cor do tabuleiro. */
h1,
h2 {
  font-family: "Young Serif", Georgia, serif;
  font-weight: normal;
  line-height: 1.2;
  color: var(--cor-tabuleiro);
}

/* O cabeçalho: texto da cor do papel sobre a cor do tabuleiro. */
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--espaco);
  padding: var(--espaco);
  color: var(--cor-papel);
  background-color: var(--cor-tabuleiro);
}

/* O nome do site, maior, na letra dos títulos, sem a margem dos parágrafos. */
header p {
  margin: 0;
  font-family: "Young Serif", Georgia, serif;
  font-size: 1.75rem;
}

/* O menu: a lista sem bolinhas nem o recuo onde elas ficavam. */
nav ul {
  display: flex;
  gap: var(--espaco);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* As ligações do cabeçalho na cor do papel: a cor das ligações não se herda. */
header a {
  color: var(--cor-papel);
}

/* As ligações do conteúdo na cor do tabuleiro, e não no azul do browser. */
main a {
  color: var(--cor-tabuleiro);
}
```

As regras vão do geral para o particular. Primeiro as variáveis, a letra, o corpo da página e os títulos, e por fim o cabeçalho, o que está dentro dele e as ligações. Todas as cores vêm das variáveis do `:root`.

Pensa antes de continuares: no `header`, o que faria o `justify-content: center`, em vez do `space-between`? A resposta: o nome e o menu juntavam-se ao centro da faixa, com o `gap` entre eles.

## Fase 9: O seletor de classe

Acrescentas à página inicial a lista dos itens do teu site, que vão ser cartões, e dás-lhe uma classe. Rever: [O seletor de classe](../03-css-e-flexbox.md#o-seletor-de-classe).

1. Em `index.html`, dentro do `main`, a seguir à última secção, acrescenta uma secção com os itens da coleção do teu site. Põe pelo menos quatro, numa lista com a classe `cartoes`. Cada item tem um desenho, um nome e uma frase curta. No exemplo, são as peças do xadrez, com os desenhos da [pasta de apoio](03-css-e-flexbox-laboratorio/README.md), que copias para a pasta `imagens`:

   ```html
   <section>
     <h2>As peças e como se movem</h2>
     <!-- A classe "cartoes" diz ao CSS que cada peça aparece num cartão.
          O alt dos desenhos fica vazio, porque o nome da peça vem logo a seguir. -->
     <ul class="cartoes">
       <li>
         <img src="imagens/rei.svg" alt="" width="64" height="64">
         <h3>Rei</h3>
         <p>Uma casa, em qualquer direção.</p>
       </li>
       <li>
         <img src="imagens/dama.svg" alt="" width="64" height="64">
         <h3>Dama</h3>
         <p>As casas que quiser, em qualquer direção.</p>
       </li>
       <li>
         <img src="imagens/torre.svg" alt="" width="64" height="64">
         <h3>Torre</h3>
         <p>Em linha reta, na horizontal ou na vertical.</p>
       </li>
       <li>
         <img src="imagens/bispo.svg" alt="" width="64" height="64">
         <h3>Bispo</h3>
         <p>As casas que quiser, na diagonal.</p>
       </li>
       <li>
         <img src="imagens/cavalo.svg" alt="" width="64" height="64">
         <h3>Cavalo</h3>
         <p>Em L, e salta por cima das outras peças.</p>
       </li>
       <li>
         <img src="imagens/peao.svg" alt="" width="64" height="64">
         <h3>Peão</h3>
         <p>Uma casa em frente; come na diagonal.</p>
       </li>
     </ul>
   </section>
   ```

   Se ainda não tens imagens dos teus itens, deixa só o nome e a frase.

2. Em `estilos.css`, no fim, acrescenta:

   ```css
   /* A lista dos cartões, sem bolinhas nem recuo. */
   .cartoes {
     padding: 0;
     list-style: none;
   }
   ```

3. Guarda os dois ficheiros e recarrega. O que deves ver: a lista nova sem bolinhas e encostada à esquerda, com os desenhos. A lista "O que precisas de trazer" continua com bolinhas, porque não tem a classe.

### Paragem 9

A página inicial tem a lista da tua coleção, com a classe `cartoes`.

Pensa antes de continuares: porque é que a classe se chama `cartoes`, e não `lista-verde`? A resposta: o nome diz o que os elementos são. Se um dia mudares a cor, o nome continua certo.

## Fase 10: O modelo de caixa

Transformas cada item da lista num cartão, com espaço interior, borda, cantos redondos e margem, e dás espaço ao rodapé. Rever: [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa) e [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos).

1. No `:root`, a seguir à `--cor-tabuleiro`, acrescenta a cor dos cartões, `--cor-casa-clara: #e8e4c4;`. Escolhe uma cor do teu objeto onde o texto escuro se leia bem. A seguir à regra do `.cartoes`, acrescenta:

   ```css
   /* Cada cartão é uma casa clara do tabuleiro, com a borda grossa das casas escuras. */
   .cartoes li {
     margin-bottom: var(--espaco);
     padding: var(--espaco);
     border: 3px solid var(--cor-tabuleiro);
     border-radius: 0.25rem;
     background-color: var(--cor-casa-clara);
   }
   ```

2. Guarda e recarrega. O que deves ver: cada item numa caixa da cor das casas claras, com uma borda grossa e os cantos pouco redondos. Os cartões ficam uns por baixo dos outros, separados por um espaço.

3. No separador Elements, carrega num dos `li` dos cartões e abre o separador Computed. O que deves ver: no topo, o desenho da caixa, com a margem, a borda, o espaço interior e o conteúdo. Os tamanhos são `16` na margem de baixo, `3` na borda e `16` no espaço interior. O espaço interior é `1rem`, e dá 16, e não 18, porque o `rem` conta a partir do `html`, e não do `body`.

4. Dentro de cada cartão, o nome e a frase trazem as margens do browser. A seguir à regra `.cartoes li`, acrescenta:

   ```css
   /* O nome do item, na letra dos títulos, com pouco espaço à volta. */
   .cartoes h3 {
     margin-top: 0.5rem;
     margin-bottom: 0.25rem;
     font-family: "Young Serif", Georgia, serif;
     font-size: 1.375rem;
     font-weight: normal;
     color: var(--cor-tabuleiro);
   }

   /* A frase do item, sem a margem dos parágrafos. */
   .cartoes p {
     margin: 0;
   }
   ```

   Guarda e recarrega. O que deves ver: o nome de cada peça na letra dos títulos, junto da frase.

5. A seguir à regra do `main a`, acrescenta a regra do rodapé:

   ```css
   /* O rodapé: letra mais pequena, com espaço à volta. */
   footer {
     padding: var(--espaco);
     font-size: 0.875rem;
   }
   ```

   Guarda e recarrega. O que deves ver: o rodapé com letra mais pequena, afastado dos lados da janela.

### Paragem 10

Os itens da tua coleção são cartões, uns por baixo dos outros.

Pensa antes de continuares: no cartão, o fundo da casa clara pinta a margem? A resposta: não. O fundo pinta o conteúdo e o espaço interior. A margem fica sempre transparente, e por isso vês o fundo da página entre os cartões.

## Fase 11: A largura de uma caixa e o box-sizing

Dás uma largura ao conteúdo principal, encontras no inspetor a caixa que sai da página e corriges a conta da largura. Depois, o conteúdo principal passa a ser o objeto do teu site, pousado no fundo da página. Rever: [A largura de uma caixa e o box-sizing](../03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing) e [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos).

1. A seguir à regra `h1, h2`, acrescenta:

   ```css
   /* O conteúdo principal é a folha de anotação: papel, ao centro,
      sem passar de uma largura confortável. */
   main {
     width: 100%;
     max-width: 52rem;
     margin: 0 auto;
     padding: var(--espaco);
     background-color: var(--cor-papel);
   }
   ```

   O fundo do `main` tem a cor do fundo da página, e por isso ainda não se vê.

2. Guarda e recarrega. Numa janela larga, o conteúdo fica numa coluna ao centro. Agora estreita a janela o mais que o browser deixar. O que deves ver: aparece em baixo uma barra de deslocamento horizontal, e a página mexe para o lado. Este é o erro.

3. Procura a causa. No separador Elements, passa o rato pelo `main`. O que deves ver: a caixa do `main` sai pelo lado direito da janela. No separador Computed, o desenho da caixa mostra o conteúdo com a largura da janela e 16 de espaço interior de cada lado. A caixa inteira tem a largura da janela mais 32 píxeis.

4. Corrige a causa, e não o sítio onde o erro se vê. A seguir ao `@font-face`, acrescenta:

   ```css
   /* A largura de cada caixa passa a incluir o espaço interior e a borda. */
   * {
     box-sizing: border-box;
   }
   ```

5. Guarda e recarrega, com a janela estreita. O que deves ver: a barra horizontal desapareceu, e o `main` cabe na janela. No desenho da caixa, o conteúdo passa a ter a largura da janela menos 32, e a caixa inteira cabe na janela.

6. No `registo.md`, escreve o erro em três linhas: o que viste, a causa que encontraste no inspetor e a regra que o corrigiu.

7. Agora pousa a folha no tabuleiro. No exemplo, copia o `tabuleiro.svg` da [pasta de apoio](03-css-e-flexbox-laboratorio/README.md) para a pasta `imagens` do site. Na regra do `body`, troca o fundo pela cor do tabuleiro e acrescenta a imagem:

   ```css
   background-color: var(--cor-tabuleiro);
   background-image: url("imagens/tabuleiro.svg");
   ```

   Muda também o comentário da regra para `/* O corpo da página: o tabuleiro onde a folha está pousada, e as cores que os outros elementos herdam. */`, em duas linhas. No teu site, o fundo é o sítio onde o teu objeto está pousado, numa cor forte ou escura do teu mundo. Se for uma cor nova, junta-a primeiro ao `:root`. A imagem é opcional, e não é tua: diz de onde veio no README, como a letra. No exemplo, `O padrão do tabuleiro vem dos materiais da disciplina.`

8. Guarda e recarrega. O que deves ver: o tabuleiro a encher a página, e o conteúdo principal numa folha de papel ao centro. Em cima, o cabeçalho continua numa faixa lisa. Em baixo, o texto escuro do rodapé quase não se lê sobre o verde.

9. Acerta o cabeçalho e o rodapé. Na regra do `header`, apaga a linha do `background-color`, porque o fundo da página já é dessa cor. Na regra do `footer`, acrescenta `color: var(--cor-papel);`. A seguir à regra do `main`, acrescenta:

   ```css
   /* O cabeçalho e o rodapé com a largura da folha, por cima e por baixo dela. */
   header,
   footer {
     max-width: 52rem;
     margin: 0 auto;
   }
   ```

   Muda o comentário do `header` para `/* O cabeçalho: o nome do site e o menu, na cor do papel, sobre o tabuleiro. */` e o do `footer` para `/* O rodapé: por baixo da folha, em letra mais pequena, na cor do papel. */`. Guarda e recarrega, numa janela larga. O que deves ver: o nome do site e o menu por cima da folha, alinhados com os lados dela. O rodapé fica por baixo, na cor do papel.

### Paragem 11

O conteúdo principal é uma folha ao centro, pousada no fundo do site, e cabe na janela em qualquer largura.

Pensa antes de continuares: porque é que, com a janela larga, a barra não aparecia? A resposta: com a janela larga, o `max-width` limitava o `main` a `52rem`, e sobrava espaço para os 32 píxeis. Só quando os `100%` passavam a contar é que a caixa ficava mais larga do que a janela.

## Fase 12: Os itens que passam à linha seguinte e crescem

Pões os cartões lado a lado, a passar à linha seguinte quando não cabem, e guardas a lista de cartões num commit. Rever: [Os itens que passam à linha seguinte e crescem](../03-css-e-flexbox.md#os-itens-que-passam-à-linha-seguinte-e-crescem).

1. Na regra do `.cartoes`, a seguir à abertura da chaveta, acrescenta:

   ```css
   display: flex;
   flex-wrap: wrap;
   gap: var(--espaco);
   ```

2. Na regra do `.cartoes li`, tira a linha `margin-bottom: var(--espaco);`, porque agora é o `gap` que afasta os cartões. No lugar dela, acrescenta:

   ```css
   flex-basis: 15rem;
   flex-grow: 1;
   ```

3. Antes de recarregares, prevê: numa janela larga, quantos cartões ficam em cada linha? Depois recarrega. O que deves ver, no exemplo: três cartões em cada linha, todos com a mesma largura, a ocupar a linha toda. Com o teu número de itens, a última linha pode ter menos cartões, que crescem até a preencher.

4. Estreita a janela devagar. O que deves ver: os cartões passam a dois por linha, e depois a um por linha, sem nunca aparecer a barra horizontal.

5. Guarda os cartões e o fundo num commit:

   ```bash
   git add index.html estilos.css imagens README.md
   git commit -m "Mostra a coleção em cartões"
   ```

   O que deves ver, no exemplo: `4 files changed`, com o `tabuleiro.svg` e a linha nova do README. Sem uma imagem de fundo, são `2 files changed`. Se não tens o `README.md`, tira-o do comando.

### Paragem 12

Os cartões arrumam-se sozinhos em qualquer largura, e estão no Git.

Pensa antes de continuares: o que acontecia sem o `flex-grow: 1`? A resposta: cada cartão ficava com os `15rem` de partida, e o espaço que sobra ficava vazio, à direita da linha.

## Fase 13: O foco tem de se ver

Provocas o erro de esconder o foco, corriges, e pões uma moldura que se vê em todos os fundos do site. Rever: [O foco tem de se ver](../03-css-e-flexbox.md#o-foco-tem-de-se-ver) e [As pseudo-classes :hover e :focus-visible](../03-css-e-flexbox.md#as-pseudo-classes-hover-e-focus-visible).

1. Abre a segunda página do teu site, que tem ligações no cabeçalho e uma no conteúdo, a de voltar à página inicial. Carrega num espaço vazio da página e depois na tecla Tab, várias vezes. O que deves ver: a moldura do browser a passar de ligação em ligação.

2. Provoca o erro. No fim do `estilos.css`, acrescenta:

   ```css
   a:focus {
     outline: none;
   }
   ```

   Guarda, recarrega e percorre outra vez a página com a tecla Tab. O que deves ver: nenhuma moldura. Não sabes em que ligação estás, e é isto que acontece a quem usa o teclado num site assim. Apaga estas três linhas e guarda.

3. No fim do `estilos.css`, acrescenta a moldura do site:

   ```css
   /* O foco do teclado bem visível, afastado da ligação. */
   a:focus-visible {
     outline: 3px solid var(--cor-tabuleiro);
     outline-offset: 2px;
   }
   ```

4. Guarda, recarrega e percorre a página com a tecla Tab. O que deves ver: no conteúdo, a ligação de voltar tem uma moldura grossa da cor forte. No cabeçalho, as ligações também a têm, mas quase não se vê, porque o fundo é da mesma cor.

5. A seguir à regra anterior, acrescenta:

   ```css
   /* No cabeçalho, o fundo é o tabuleiro: a moldura passa à cor das casas claras. */
   header a:focus-visible {
     outline-color: var(--cor-casa-clara);
   }
   ```

6. Guarda e recarrega, e percorre outra vez a página com a tecla Tab. O que deves ver: a moldura clara nas ligações do cabeçalho e da cor forte na do conteúdo. Para o confirmares no inspetor, carrega numa ligação do cabeçalho, no separador Elements, depois em `:hov`, no separador Styles, e marca `:focus-visible`. A regra `header a:focus-visible` aparece em cima. Na regra geral, abre o triângulo ao lado do `outline`: o `outline-color` aparece riscado, porque o seletor é menos específico.

7. Guarda o foco num commit:

   ```bash
   git add estilos.css
   git commit -m "Torna o foco visível nas ligações"
   git log --oneline
   ```

   O que deves ver: os commits do laboratório no topo do histórico, por cima dos do laboratório do Git.

8. No `registo.md`, cola a resposta do `git log --oneline`.

### Paragem 13

As duas páginas têm o aspeto completo, o foco vê-se em todas as ligações, e cada passo grande está num commit.

O ficheiro `estilos.css` do exemplo, completo:

```css
/* estilos.css: a folha de estilos do site do Clube de Xadrez.
   As duas páginas ligam-se a ela com o elemento link, no head. */

/* As cores e o espaço do site. As cores têm os nomes do material do clube. */
:root {
  --cor-tabuleiro: #3f6b4a;
  --cor-casa-clara: #e8e4c4;
  --cor-papel: #f7f2e4;
  --cor-tinta: #221c17;
  --espaco: 1rem;
}

/* A letra dos títulos, guardada na pasta letras do site. */
@font-face {
  font-family: "Young Serif";
  src: url("letras/young-serif.ttf");
}

/* A largura de cada caixa passa a incluir o espaço interior e a borda. */
* {
  box-sizing: border-box;
}

/* O corpo da página: o tabuleiro onde a folha está pousada,
   e as cores que os outros elementos herdam. */
body {
  margin: 0;
  font-family: Georgia, serif;
  font-size: 1.125rem;
  line-height: 1.5;
  color: var(--cor-tinta);
  background-color: var(--cor-tabuleiro);
  background-image: url("imagens/tabuleiro.svg");
}

/* Os títulos na cor do tabuleiro. */
h1,
h2 {
  font-family: "Young Serif", Georgia, serif;
  font-weight: normal;
  line-height: 1.2;
  color: var(--cor-tabuleiro);
}

/* O conteúdo principal é a folha de anotação: papel, ao centro,
   sem passar de uma largura confortável. */
main {
  width: 100%;
  max-width: 52rem;
  margin: 0 auto;
  padding: var(--espaco);
  background-color: var(--cor-papel);
}

/* O cabeçalho e o rodapé com a largura da folha, por cima e por baixo dela. */
header,
footer {
  max-width: 52rem;
  margin: 0 auto;
}

/* O cabeçalho: o nome do site e o menu, na cor do papel, sobre o tabuleiro. */
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--espaco);
  padding: var(--espaco);
  color: var(--cor-papel);
}

/* O nome do site, maior, na letra dos títulos, sem a margem dos parágrafos. */
header p {
  margin: 0;
  font-family: "Young Serif", Georgia, serif;
  font-size: 1.75rem;
}

/* O menu: a lista sem bolinhas nem o recuo onde elas ficavam. */
nav ul {
  display: flex;
  gap: var(--espaco);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* As ligações do cabeçalho na cor do papel: a cor das ligações não se herda. */
header a {
  color: var(--cor-papel);
}

/* As ligações do conteúdo na cor do tabuleiro, e não no azul do browser. */
main a {
  color: var(--cor-tabuleiro);
}

/* O rodapé: por baixo da folha, em letra mais pequena, na cor do papel. */
footer {
  padding: var(--espaco);
  font-size: 0.875rem;
  color: var(--cor-papel);
}

/* A lista dos cartões, sem bolinhas nem recuo. */
.cartoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco);
  padding: 0;
  list-style: none;
}

/* Cada cartão é uma casa clara do tabuleiro, com a borda grossa das casas escuras. */
.cartoes li {
  flex-basis: 15rem;
  flex-grow: 1;
  padding: var(--espaco);
  border: 3px solid var(--cor-tabuleiro);
  border-radius: 0.25rem;
  background-color: var(--cor-casa-clara);
}

/* O nome do item, na letra dos títulos, com pouco espaço à volta. */
.cartoes h3 {
  margin-top: 0.5rem;
  margin-bottom: 0.25rem;
  font-family: "Young Serif", Georgia, serif;
  font-size: 1.375rem;
  font-weight: normal;
  color: var(--cor-tabuleiro);
}

/* A frase do item, sem a margem dos parágrafos. */
.cartoes p {
  margin: 0;
}

/* O foco do teclado bem visível, afastado da ligação. */
a:focus-visible {
  outline: 3px solid var(--cor-tabuleiro);
  outline-offset: 2px;
}

/* No cabeçalho, o fundo é o tabuleiro: a moldura passa à cor das casas claras. */
header a:focus-visible {
  outline-color: var(--cor-casa-clara);
}
```

O ficheiro começa pelas variáveis, pela letra e pelas regras gerais e passa às zonas da página. Acaba nos casos particulares, os cartões e o foco. As duas regras do foco ficam no fim. A do cabeçalho ganha à outra pela especificidade, e não pela ordem.

Pensa antes de continuares: se tirasses a regra `header a:focus-visible`, o foco das ligações do cabeçalho deixava de existir? A resposta: não. O foco continuava lá, com a moldura da regra geral, mas da mesma cor que o fundo, e por isso ninguém o via. Um foco que não se vê é o mesmo que nenhum para quem usa o teclado.

## Se alguma coisa falhar

Primeiro, três verificações rápidas:

1. Guardaste o ficheiro? No VS Code, um ficheiro por guardar tem uma bolinha no separador. Guarda com Ctrl+S, ou Cmd+S no Mac.
2. Recarregaste a página? O browser só lê o `estilos.css` outra vez quando recarregas, com F5, ou Cmd+R no Mac.
3. O que diz o separador Styles? Carrega no elemento que não mudou e vê se a tua regra aparece, se está riscada ou se tem um triângulo amarelo.

### O fundo continua branco na fase 1

O browser não encontrou o `estilos.css`. Confirma que o ficheiro está na pasta do site, ao lado das páginas, e não dentro de `imagens`. Confirma letra a letra o `href` do `link` e o `rel="stylesheet"`. Se o ficheiro se chamar `estilos.css.txt`, apaga-o e cria-o outra vez no VS Code.

### Uma regra nova não faz nada

No separador Styles, a declaração aparece riscada com um triângulo amarelo: a propriedade ou o valor estão mal escritos. Se a regra nem aparece, o seletor não apanha o elemento: confere o nome, o ponto da classe e o espaço do seletor descendente. Pode faltar também a chaveta de fecho de uma regra anterior.

### Não encontro a linha Contrast ratio

Carregaste no quadrado colorido de uma cor de fundo, e não de uma cor de texto. O contraste só aparece na janela de escolher cores da propriedade `color`, mesmo quando ela está em `Inherited from`.

### Os títulos continuam na Georgia na fase 5

O browser não encontrou o ficheiro da letra e usou a seguinte da lista. Confirma que a pasta `letras` está na pasta do site, ao lado do `estilos.css`. Confirma letra a letra o nome do ficheiro no `url`, com a extensão. No painel Explorer do VS Code, vê se o ficheiro não ficou com `.ttf.ttf` no fim. O nome no `font-family` dos títulos tem de ser igual ao do `@font-face`, com as aspas.

### As ligações do menu continuam azuis depois da fase 6

A regra `header a` não está a ser aplicada. Confirma que tem um espaço entre `header` e `a`. Sem espaço, `headera` é o nome de um elemento que não existe.

### O fundo fica liso na fase 11

O browser não encontrou a imagem do fundo, e só pintou a cor. Confirma que o `tabuleiro.svg` está na pasta `imagens` e que o `url` diz `imagens/tabuleiro.svg`. O caminho conta a partir do `estilos.css`, que está na pasta do site.

### A barra horizontal não desaparece na fase 11

O `* { box-sizing: border-box; }` não está a ser aplicado. Confirma que a regra tem o asterisco e as chavetas. Se continuar, passa o rato pelas caixas no separador Elements e procura outra que saia pelo lado direito.

### Os desenhos não aparecem na fase 9

O browser não encontrou os ficheiros, e mostra só o espaço deles. Confirma que os desenhos estão na pasta `imagens` e que o `src` de cada um diz o nome certo, como `imagens/rei.svg`.

### Os cartões não ficam lado a lado na fase 12

O `display: flex` foi para a regra `.cartoes li`, e não para a `.cartoes`. O contentor é a lista, e os itens são os `li`.

### O git status mostra o registo.md

O `registo.md` fica ao lado da pasta do site, e por isso o `git status` não o devia mostrar. Se aparece, foi criado dentro da pasta do site. Move-o para a pasta de cima, no Explorador de Ficheiros, ou no Finder, no Mac.

## Desafios

1. Dá à imagem da segunda página do teu site uma borda e cantos redondos, sem mudar o HTML. Depois vê a página inicial: os desenhos dos cartões também mudaram? Escreve no `registo.md` porquê. Pista: o seletor pode escolher o `img` só dentro do `main`, para não apanhar um logótipo no cabeçalho.
2. Quando o rato passa por cima de um cartão, a borda muda para a cor da tinta. Pista: há uma pseudo-classe para o rato por cima, e ela pode juntar-se ao seletor do cartão.
3. Faz os cartões alternarem como as casas de um tabuleiro. Um fica com o fundo claro, e o seguinte com o fundo da cor forte e o texto claro. Mede o contraste dos dois e escreve-os no `registo.md`. Vê também se o nome e o desenho de cada peça se veem nos cartões escuros. Pista: a pseudo-classe `:nth-child(even)` escolhe os filhos pares, o segundo, o quarto, e assim por diante. Um desenho num `img` não muda de cor com o CSS, mas pode ter um fundo.

## Antes de terminares

- [ ] O `registo.md` diz o objeto, as cores e a letra do teu site, e o README diz de onde veio a letra.
- [ ] As duas páginas estão ligadas ao `estilos.css`, e o HTML só ganhou o `link` e a secção com a classe `cartoes`.
- [ ] A letra dos títulos está na pasta `letras`, com a licença, e entra no site pelo `@font-face`.
- [ ] As cores estão no `:root`, com nomes do mundo do teu site, e as regras usam as variáveis.
- [ ] O cabeçalho tem o nome e o menu na mesma linha, e as ligações têm contraste com o fundo.
- [ ] O conteúdo principal está ao centro, pousado no fundo da página.
- [ ] Os cartões passam de três para um por linha quando estreitas a janela, sem barra horizontal.
- [ ] O foco vê-se em todas as ligações das duas páginas.
- [ ] O `registo.md` tem os contrastes, a regra que ganhou na fase 6, o erro da fase 11 e o histórico do Git.
- [ ] O `git status` diz `nothing to commit, working tree clean`, e o histórico tem os quatro commits deste laboratório.

![Rodapé](../../imagens/rodape.png)
