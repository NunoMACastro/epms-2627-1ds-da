![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: CSS e Flexbox

## O que vais construir

Dás aspeto ao teu site com uma folha de estilos. Escolhes um objeto do mundo do teu tema, e as páginas ganham as cores dele, uma letra e cartões que se arrumam sozinhos. O exemplo é uma tier list da primeira noite no Minecraft. Uma tier list arruma coisas em níveis, da melhor à pior. Esta, por agora, só as tem por ordem. A página passa a ser um papel escrito à mão, pregado na parede de uma mina:

![A página inicial da tier list no fim do laboratório: um papel claro sobre uma parede de pedra escura, com os títulos em letra de mão e seis cartões, três por linha.](../../imagens/tier-list-com-css.png)

1. [Fase 1: A folha de estilos externa](#fase-1-a-folha-de-estilos-externa)
2. [Fase 2: O browser já tem estilos](#fase-2-o-browser-já-tem-estilos)
3. [Fase 3: As cores](#fase-3-as-cores)
4. [Fase 4: As variáveis de CSS](#fase-4-as-variáveis-de-css)
5. [Fase 5: Uma letra guardada no site](#fase-5-uma-letra-guardada-no-site)
6. [Fase 6: O seletor descendente](#fase-6-o-seletor-descendente)
7. [Fase 7: O Flexbox põe os filhos lado a lado](#fase-7-o-flexbox-põe-os-filhos-lado-a-lado)
8. [Fase 8: O espaço entre os itens e o alinhamento](#fase-8-o-espaço-entre-os-itens-e-o-alinhamento)
9. [Fase 9: O seletor de classe](#fase-9-o-seletor-de-classe)
10. [Fase 10: O modelo de caixa](#fase-10-o-modelo-de-caixa)
11. [Fase 11: A largura de uma caixa e o box-sizing](#fase-11-a-largura-de-uma-caixa-e-o-box-sizing)
12. [Fase 12: Fundos, bordas e cantos redondos](#fase-12-fundos-bordas-e-cantos-redondos)
13. [Fase 13: Os itens que passam à linha seguinte e crescem](#fase-13-os-itens-que-passam-à-linha-seguinte-e-crescem)
14. [Fase 14: O foco tem de se ver](#fase-14-o-foco-tem-de-se-ver)

## O que precisas

- O VS Code e o Chrome ou o Edge, com as ferramentas do programador, que abres com F12.
- A pasta do teu site, já no Git, do [laboratório do tema 01 do Git](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md), com o `registo.md` ao lado dela. Se não a tens, copia a pasta `tier-list-da-primeira-noite` da [pasta de apoio](03-css-e-flexbox-laboratorio/README.md): são as páginas do exemplo, ainda sem CSS.
- Internet, na fase 5, para descarregares a letra dos títulos.

## Preparar o projeto

1. Abre o teu site no VS Code, e um terminal na pasta dele. O `git status` deve responder `nothing to commit, working tree clean`. Se aparecerem ficheiros mudados, guarda-os primeiro num commit. Se partiste da pasta do exemplo, a resposta é `fatal: not a git repository`. Põe-na primeiro no Git, como na [fase 11 do laboratório do Git](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md#fase-11-o-teu-site-no-git), e cria um `registo.md` ao lado dela.

2. Abre a página inicial no browser. Deixa-a aberta, porque vais recarregá-la muitas vezes.

3. Um site com cara própria vai buscá-la ao mundo do seu tema. Escolhe um objeto desse mundo: um cartão de cozinha para receitas, um bilhete de jogo para futebol. O objeto não se desenha: dá as cores, a letra e o fundo. No fim do `registo.md`, escreve o título `## Laboratório de CSS` e estas três linhas, com as tuas respostas:

   ```text
   O objeto: um papel escrito à mão, pregado na parede de uma mina.
   As cores: o cinzento da pedra, o papel, a cartolina dos cartões e a tinta preta.
   A letra dos títulos: a de quem escreve à mão, à pressa.
   ```

   Precisas de três ou quatro cores: uma clara, para o fundo do texto, uma escura, para o texto, e uma ou duas fortes.

4. Os comentários do exemplo falam da pedra e do papel. Nos teus, escreve as coisas do teu site. Sempre que mudares uma regra, acerta também o comentário dela.

## Fase 1: A folha de estilos externa

Crias a folha de estilos e ligas-lhe as duas páginas, com uma primeira regra que se nota logo. Rever: [A folha de estilos externa](../03-css-e-flexbox.md#a-folha-de-estilos-externa).

1. Cria `estilos.css` na pasta do site, ao lado das páginas, e não dentro de `imagens`. Esta é a primeira versão, que só muda o fundo da página:

   ```css
   /* estilos.css: a folha de estilos da tier list da primeira noite.
      As duas páginas ligam-se a ela com o elemento link, no head. */

   /* Um fundo da cor do papel, para confirmar que a folha está ligada. */
   body {
     background-color: #f3f1ea;
   }
   ```

   Usa a cor clara do teu objeto. Antes do código, o VS Code mostra um quadradinho com a cor. Passa o rato por ele: abre-se uma janela de escolher cores, e o código muda quando mexes nela.

2. Em `index.html`, a seguir à linha do `title`, acrescenta:

   ```html
   <!-- A folha de estilos: o mesmo ficheiro dá o aspeto às duas páginas. -->
   <link rel="stylesheet" href="estilos.css">
   ```

   Faz o mesmo na segunda página, `duelo.html` no exemplo. Guarda os três ficheiros.

3. Recarrega a página. O que deves ver: o fundo com a tua cor, e tudo o resto igual. O browser encontrou o `estilos.css`. Se o fundo continuar branco, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

4. Abre a segunda página, pelo menu. O que deves ver: o mesmo fundo, porque as duas páginas usam a mesma folha. O HTML só ganhou o `link`: o que cada elemento é continua igual.

### Paragem 1

As duas páginas estão ligadas ao `estilos.css`, e a primeira regra funciona.

## Fase 2: O browser já tem estilos

Vês no inspetor os estilos que o browser dá aos elementos e tiras a margem que ele põe à volta da página. Rever: [O browser já tem estilos](../03-css-e-flexbox.md#o-browser-já-tem-estilos).

1. Abre as ferramentas do programador. No separador Elements, carrega no `h1`. Do lado direito, no separador Styles, procura uma regra marcada `user agent stylesheet`, com `font-size: 2em` e `font-weight: bold`. É dos estilos do browser que vem o título grande e a negrito.

2. Carrega agora no `body`. No separador Styles, a regra `user agent stylesheet` do `body` tem `margin: 8px`. É essa margem que deixa um espaço entre o conteúdo e os lados da janela.

3. Em `estilos.css`, na regra do `body`, acrescenta `margin: 0;`, a seguir à abertura da chaveta. Guarda e recarrega. O que deves ver: o texto encostado aos lados da janela. No separador Styles, a margem do browser aparece agora riscada. As tuas regras ganham sempre às do browser.

### Paragem 2

A página já não tem a margem do browser, e sabes encontrar no inspetor de onde vem cada estilo.

## Fase 3: As cores

Dás cor ao texto, aos títulos e ao cabeçalho, e medes no inspetor se o texto se lê bem. Rever: [As cores](../03-css-e-flexbox.md#as-cores) e [O contraste entre o texto e o fundo](../03-css-e-flexbox.md#o-contraste-entre-o-texto-e-o-fundo).

1. Em `estilos.css`, acrescenta à regra do `body` a cor do texto. A seguir a ela, acrescenta duas regras novas. A cor escura vai para o texto, e a forte para os títulos e o cabeçalho. A clara vai para o texto do cabeçalho. O ficheiro fica assim, com as tuas cores:

   ```css
   /* estilos.css: a folha de estilos da tier list da primeira noite.
      As duas páginas ligam-se a ela com o elemento link, no head. */

   /* O corpo da página: as cores que os outros elementos herdam. */
   body {
     margin: 0;
     color: #1f1d2b;
     background-color: #f3f1ea;
   }

   /* Os títulos na cor da pedra. */
   h1,
   h2 {
     color: #3b3d4d;
   }

   /* O cabeçalho: texto da cor do papel sobre a cor da pedra. */
   header {
     color: #f3f1ea;
     background-color: #3b3d4d;
   }
   ```

2. Guarda e recarrega. O que deves ver: os títulos na cor forte, e o cabeçalho numa faixa dessa cor. O nome do site herda a cor do `header`, e por isso fica claro. As ligações do menu continuam azuis e quase não se veem. Por cima da faixa fica uma tira da cor do fundo, que é a margem que o browser dá ao parágrafo do nome. As duas coisas resolvem-se na fase 6.

3. Mede o contraste dos títulos. No separador Elements, carrega no `h1`. No separador Styles, na regra `h1, h2`, carrega no quadrado colorido ao lado da cor. Na janela de escolher cores, procura a linha `Contrast ratio`. O que deves ver: um número, que no exemplo é perto de 9,5, e uma marca a dizer que chega. Se for menor do que 4,5, escolhe uma cor mais escura e volta a medir.

4. Mede agora o contraste do texto. Carrega no primeiro parágrafo do `main`. No separador Styles, a cor dele aparece em `Inherited from body`: carrega no quadrado colorido dessa cor e lê o `Contrast ratio`. No exemplo, é perto de 14,6. No `registo.md`, escreve os dois números. O cabeçalho não precisa de outra medição: tem as duas cores dos títulos, trocadas, e o contraste é o mesmo.

### Paragem 3

O site tem as suas cores, e os dois contrastes estão no `registo.md`.

## Fase 4: As variáveis de CSS

Dás nomes às tuas cores e trocas as cores escritas nas regras pelos nomes. Rever: [As variáveis de CSS](../03-css-e-flexbox.md#as-variáveis-de-css).

1. Em `estilos.css`, a seguir ao comentário do início, acrescenta:

   ```css
   /* As cores do site, com os nomes das coisas da mina. */
   :root {
     --cor-pedra: #3b3d4d;
     --cor-papel: #f3f1ea;
     --cor-tinta: #1f1d2b;
   }
   ```

   Dá às tuas cores os nomes das coisas do teu mundo, como as escreveste no `registo.md`. Se um dia mudares o cinzento, `--cor-pedra` continua a dizer o que é.

2. Nas regras do `body`, do `h1, h2` e do `header`, troca cada cor pela variável com o mesmo valor. A regra do `body` fica assim:

   ```css
   body {
     margin: 0;
     color: var(--cor-tinta);
     background-color: var(--cor-papel);
   }
   ```

3. Guarda e recarrega. O que deves ver: a página exatamente igual, porque as variáveis têm os mesmos valores.

4. Põe-nas à prova: muda o valor de `--cor-pedra` para uma cor bem diferente, como `#8b1e3f`, e recarrega. O que deves ver: os títulos e o cabeçalho com a cor nova ao mesmo tempo, com uma só linha mudada. Volta a pôr a tua cor.

### Paragem 4

Todas as cores do site estão escritas uma só vez, no `:root`.

## Fase 5: Uma letra guardada no site

Descarregas uma letra para os títulos, liga-la ao site e escolhes os tamanhos, em `rem`. Rever: [Uma letra guardada no site](../03-css-e-flexbox.md#uma-letra-guardada-no-site), [O tipo de letra e o tamanho do texto](../03-css-e-flexbox.md#o-tipo-de-letra-e-o-tamanho-do-texto) e [As unidades: px e rem](../03-css-e-flexbox.md#as-unidades-px-e-rem).

1. Procura em `fonts.google.com` uma letra que combine com o teu objeto. Na página dela, carrega em Get font e depois em Download all. O browser guarda um ficheiro `.zip`. Abre-o com duplo clique. Lá dentro estão o ficheiro da letra, acabado em `-Regular.ttf`, e a licença, um ficheiro `.txt`, quase sempre `OFL.txt`. Se o zip tiver uma pasta `static`, a letra está nela. No exemplo, é a Patrick Hand, que também está na [pasta de apoio](03-css-e-flexbox-laboratorio/README.md).

2. Na pasta do teu site, ao lado de `imagens`, cria a pasta `letras` e copia para lá os dois ficheiros. No painel Explorer do VS Code, muda-lhes os nomes: minúsculas, hífenes entre as palavras e sem o `-Regular`. O VS Code mostra o nome inteiro, com a extensão, que o Explorador de Ficheiros do Windows esconde. O que deves ver, no exemplo: `patrick-hand.ttf` e `ofl.txt` dentro de `letras`.

3. A letra não é tua, e o site diz de onde veio. No `README.md`, na secção "Imagens e tipos de letra de outros", acrescenta uma linha como esta. O nome da licença é o que vem no teu zip:

   ```text
   A letra dos títulos é a Patrick Hand, das Google Fonts, com a licença SIL Open Font License, que está em letras/ofl.txt.
   ```

   Se ainda não tens o `README.md`, escreve a linha no `registo.md`, para a passares mais tarde.

4. Em `estilos.css`, a seguir à regra do `:root`, acrescenta a regra que dá um nome à letra, com o caminho do teu ficheiro no `url`:

   ```css
   /* A letra dos títulos, guardada na pasta letras do site. */
   @font-face {
     font-family: "Patrick Hand";
     src: url("letras/patrick-hand.ttf");
   }
   ```

   Sozinha, a regra não muda nada na página.

5. Na regra do `body`, a seguir ao `margin: 0;`, acrescenta a letra do texto, que já vem no Windows e no macOS:

   ```css
   font-family: Verdana, "DejaVu Sans", sans-serif;
   line-height: 1.5;
   ```

6. Na regra `h1, h2`, a seguir à abertura da chaveta, acrescenta a letra nova:

   ```css
   font-family: "Patrick Hand", Verdana, sans-serif;
   font-weight: normal;
   line-height: 1.2;
   ```

   A Patrick Hand só tem a grossura normal. Sem o `font-weight`, o browser engrossava-a à força, e a letra ficava borrada.

7. A seguir à regra `h1, h2`, acrescenta os tamanhos:

   ```css
   h1 {
     font-size: 3rem;
   }

   h2 {
     font-size: 2.25rem;
   }
   ```

8. Guarda e recarrega. O que deves ver: os títulos na letra nova, e o texto na Verdana, com as linhas mais afastadas. Para confirmares que a letra veio do ficheiro, carrega no `h1`, no separador Elements, e abre o Computed. No fim, em Rendered Fonts, aparece o nome da tua letra. Se aparecer Verdana, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

9. Faz uma experiência. No separador Elements, carrega no `html`. No topo do Styles, dentro das chavetas de `element.style`, escreve `font-size: 20px`. O que deves ver: o texto e os títulos crescem todos. É o que acontece a quem aumenta a letra nas definições do browser. Se os títulos estivessem em `px`, ficavam na mesma. Recarrega, para tirar a experiência.

10. Guarda esta parte num commit:

    ```bash
    git status
    git add estilos.css index.html duelo.html letras README.md
    git diff --staged
    git commit -m "Acrescenta as cores e a letra do site"
    ```

    O que deves ver: no `git status`, o `estilos.css` e a pasta `letras/` em `Untracked files`, e as páginas e o README em `Changes not staged for commit`. O nome de uma pasta no `git add` junta tudo o que está dentro dela. No `git diff --staged`, o ficheiro da letra aparece só como `Binary files`, porque não é texto. O commit responde `6 files changed`. Se não tens o `README.md`, tira-o do `git add`, e são `5 files changed`.

### Paragem 5

A primeira parte do aspeto do site está no histórico do Git, com a letra e a licença dela.

## Fase 6: O seletor descendente

Mudas só o que está dentro do cabeçalho, o nome do site, o menu e as ligações, sem lhes dares classes. Depois, dás cor às ligações do conteúdo. Rever: [O seletor descendente](../03-css-e-flexbox.md#o-seletor-descendente).

1. A seguir à regra do `header`, acrescenta a regra do nome do site, que escolhe só os parágrafos que estão dentro do `header`:

   ```css
   /* O nome do site, maior, na letra dos títulos, sem a margem dos parágrafos. */
   header p {
     margin: 0;
     font-family: "Patrick Hand", Verdana, sans-serif;
     font-size: 1.75rem;
   }
   ```

   Guarda e recarrega. O que deves ver: o nome do site maior, na letra dos títulos, e sem a tira clara por cima da faixa. O parágrafo do rodapé não mudou, porque não está dentro do `header`.

2. A seguir à regra `header p`, acrescenta:

   ```css
   /* O menu: a lista sem bolinhas nem o recuo onde elas ficavam. */
   nav ul {
     margin: 0;
     padding: 0;
     list-style: none;
   }
   ```

   Guarda e recarrega. O que deves ver: o menu sem bolinhas e sem recuo. As outras listas da página continuam com as delas, porque não estão dentro do `nav`.

3. No separador Elements, carrega na primeira ligação do menu e procura a cor no separador Styles. O que deves ver: o `color` do `header` aparece mais abaixo, em `Inherited from header`, riscado. A cor que vale vem de uma regra `user agent stylesheet`, chamada `a:-webkit-any-link`. O browser tem uma regra para o `a`, e uma regra para o elemento ganha sempre à herança.

4. A seguir à regra do `nav ul`, acrescenta duas regras, uma para as ligações do cabeçalho e outra para as do conteúdo:

   ```css
   /* As ligações do cabeçalho na cor do papel: a cor das ligações não se herda. */
   header a {
     color: var(--cor-papel);
   }

   /* As ligações do conteúdo na cor da pedra, e não no azul do browser. */
   main a {
     color: var(--cor-pedra);
   }
   ```

   Guarda e recarrega. O que deves ver: as ligações do menu na cor do papel. Na segunda página, a ligação de voltar fica na cor forte do site, sublinhada como antes. O sublinhado fica, para a ligação se distinguir do texto sem depender só da cor.

5. Carrega outra vez na primeira ligação do menu, no separador Elements. O que deves ver: a regra `header a` em cima, com o `color` a valer, e a do browser mais abaixo, com a cor riscada. Ao lado da tua regra está `estilos.css` e o número da linha.

6. No `registo.md`, escreve numa linha a regra que ganhou na cor dessa ligação, com o ficheiro e a linha, e porque ganhou.

### Paragem 6

O nome do site está maior e o menu não tem bolinhas. As ligações têm as cores do site: a do papel no cabeçalho e a forte no conteúdo.

## Fase 7: O Flexbox põe os filhos lado a lado

Pões os itens do menu lado a lado, com o Flexbox. Rever: [O Flexbox põe os filhos lado a lado](../03-css-e-flexbox.md#o-flexbox-põe-os-filhos-lado-a-lado).

1. Antes de mexeres, prevê: se puseres `display: flex` no `nav`, os itens do menu ficam lado a lado? Experimenta: carrega no `nav`, no separador Elements, e escreve `display: flex` no `element.style`. O que deves ver: nada muda no menu. O `nav` tem um só filho, o `ul`, e é esse que fica sozinho na linha. Recarrega a página, para tirar a experiência.

2. No `:root`, a seguir à `--cor-tinta`, acrescenta a variável do espaço do site:

   ```css
   --espaco: 1rem;
   ```

   Na regra do `nav ul`, a seguir à abertura da chaveta, acrescenta:

   ```css
   display: flex;
   gap: var(--espaco);
   ```

3. Guarda e recarrega. O que deves ver: as ligações do menu lado a lado, com um espaço entre elas. O contentor é o `ul`, e os itens são os `li`. As ligações estão um nível abaixo, dentro dos itens.

### Paragem 7

O menu está numa linha, por baixo do nome do site.

## Fase 8: O espaço entre os itens e o alinhamento

Pões o nome do site e o menu na mesma linha, um em cada ponta, e guardas a arrumação num commit. Rever: [O espaço entre os itens e o alinhamento](../03-css-e-flexbox.md#o-espaço-entre-os-itens-e-o-alinhamento).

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

3. No separador Styles, com o `header` escolhido, muda o `space-between` para `center`. O que deves ver: o nome e o menu juntam-se ao centro da faixa, com o `gap` entre eles. Experimenta também `flex-start`. Recarrega, para voltares ao que tens no ficheiro.

4. Estreita a janela do browser o mais que dá. Depois aumenta o zoom para 200%, com Ctrl e a tecla +, ou Cmd e + no Mac. O que deves ver: quando o nome e o menu já não cabem lado a lado, o menu passa para baixo do nome. É o `flex-wrap`. Volta o zoom a 100%, com Ctrl e 0, ou Cmd e 0 no Mac, e alarga a janela.

5. Guarda a arrumação num commit:

   ```bash
   git add estilos.css
   git commit -m "Arruma o cabeçalho e o menu com o Flexbox"
   ```

   O que deves ver: `1 file changed`.

### Paragem 8

O cabeçalho tem o nome e o menu na mesma linha, e a arrumação está no Git. O ficheiro `estilos.css` do exemplo, como deve estar agora:

```css
/* estilos.css: a folha de estilos da tier list da primeira noite.
   As duas páginas ligam-se a ela com o elemento link, no head. */

/* As cores e o espaço do site. As cores têm os nomes das coisas da mina. */
:root {
  --cor-pedra: #3b3d4d;
  --cor-papel: #f3f1ea;
  --cor-tinta: #1f1d2b;
  --espaco: 1rem;
}

/* A letra dos títulos, guardada na pasta letras do site. */
@font-face {
  font-family: "Patrick Hand";
  src: url("letras/patrick-hand.ttf");
}

/* O corpo da página: as cores que os outros elementos herdam. */
body {
  margin: 0;
  font-family: Verdana, "DejaVu Sans", sans-serif;
  line-height: 1.5;
  color: var(--cor-tinta);
  background-color: var(--cor-papel);
}

/* Os títulos, escritos à mão, na cor da pedra. */
h1,
h2 {
  font-family: "Patrick Hand", Verdana, sans-serif;
  font-weight: normal;
  line-height: 1.2;
  color: var(--cor-pedra);
}

h1 {
  font-size: 3rem;
}

h2 {
  font-size: 2.25rem;
}

/* O cabeçalho: texto da cor do papel sobre a cor da pedra. */
header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--espaco);
  padding: var(--espaco);
  color: var(--cor-papel);
  background-color: var(--cor-pedra);
}

/* O nome do site, maior, na letra dos títulos, sem a margem dos parágrafos. */
header p {
  margin: 0;
  font-family: "Patrick Hand", Verdana, sans-serif;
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

/* As ligações do conteúdo na cor da pedra, e não no azul do browser. */
main a {
  color: var(--cor-pedra);
}
```

Os comentários do teu podem dizer outras coisas. As regras vão do geral para o particular. Primeiro as variáveis, a letra, o corpo da página e os títulos, e por fim o cabeçalho, o que está dentro dele e as ligações.

## Fase 9: O seletor de classe

Acrescentas à página inicial a lista dos itens do teu site, que vão ser cartões, e dás-lhe uma classe. Rever: [O seletor de classe](../03-css-e-flexbox.md#o-seletor-de-classe).

1. Em `index.html`, dentro do `main`, a seguir à última secção, acrescenta uma secção com a coleção do teu site. Põe pelo menos quatro itens, numa lista com a classe `cartoes`. Cada item tem um desenho, um nome e uma frase curta. No exemplo, a lista é um `ol`, porque a ordem conta, e os mobs hostis são as criaturas do jogo que te atacam. Os desenhos estão na [pasta de apoio](03-css-e-flexbox-laboratorio/README.md), e copiam-se para a pasta `imagens`:

   ```html
   <section>
     <h2>As coisas, por ordem</h2>
     <!-- A classe "cartoes" diz ao CSS que cada coisa aparece num cartão.
          O alt dos desenhos fica vazio, porque o nome vem logo a seguir. -->
     <ol class="cartoes">
       <li>
         <img src="imagens/cama.svg" alt="" width="64" height="64">
         <h3>Cama</h3>
         <p>Dormes, e a noite passa.</p>
       </li>
       <li>
         <img src="imagens/tocha.svg" alt="" width="64" height="64">
         <h3>Tocha</h3>
         <p>Onde há luz, não nascem mobs hostis.</p>
       </li>
       <li>
         <img src="imagens/picareta.svg" alt="" width="64" height="64">
         <h3>Picareta</h3>
         <p>Sem ela, não há pedra nem carvão.</p>
       </li>
       <li>
         <img src="imagens/pao.svg" alt="" width="64" height="64">
         <h3>Pão</h3>
         <p>Enche a barra da fome, e a vida volta.</p>
       </li>
       <li>
         <img src="imagens/escudo.svg" alt="" width="64" height="64">
         <h3>Escudo</h3>
         <p>Trava as flechas do Esqueleto.</p>
       </li>
       <li>
         <img src="imagens/espada.svg" alt="" width="64" height="64">
         <h3>Espada</h3>
         <p>Para quando já não dá para fugir.</p>
       </li>
     </ol>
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

3. Guarda os dois ficheiros e recarrega. O que deves ver: a lista nova sem bolinhas e encostada à esquerda, com os desenhos. A lista "O que ficou de fora" continua com bolinhas, porque não tem a classe. O nome `cartoes` diz o que os elementos são, e continua certo se um dia lhes mudares as cores.

### Paragem 9

A página inicial tem a lista da tua coleção, com a classe `cartoes`.

## Fase 10: O modelo de caixa

Transformas cada item da lista num cartão, com espaço interior, borda, cantos redondos e margem, e dás espaço ao rodapé. Rever: [O modelo de caixa](../03-css-e-flexbox.md#o-modelo-de-caixa).

1. No `:root`, a seguir à `--cor-pedra`, acrescenta a cor dos cartões. Escolhe uma cor do teu objeto onde o texto escuro se leia bem:

   ```css
   --cor-cartolina: #dcd8ca;
   ```

   A seguir à regra do `.cartoes`, acrescenta:

   ```css
   /* Cada cartão é um pedaço de cartolina colado ao papel. */
   .cartoes li {
     margin-bottom: var(--espaco);
     padding: var(--espaco);
     border: 3px solid var(--cor-pedra);
     border-radius: 0.25rem;
     background-color: var(--cor-cartolina);
   }
   ```

2. Guarda e recarrega. O que deves ver: cada item numa caixa com a cor dos cartões, com uma borda grossa e os cantos pouco redondos. Os cartões ficam uns por baixo dos outros. Entre eles vê-se o fundo da página, porque a margem é sempre transparente.

3. No separador Elements, carrega num dos `li` dos cartões e abre o Computed. O que deves ver: no topo, o desenho da caixa. A margem de baixo tem `16`, a borda `3` e o espaço interior `16`, que é o `1rem`.

4. Dentro de cada cartão, o nome e a frase trazem as margens do browser. A seguir à regra `.cartoes li`, acrescenta:

   ```css
   /* O nome da coisa, na letra dos títulos, com pouco espaço à volta. */
   .cartoes h3 {
     margin-top: 0.5rem;
     margin-bottom: 0.25rem;
     font-family: "Patrick Hand", Verdana, sans-serif;
     font-size: 1.625rem;
     font-weight: normal;
     color: var(--cor-pedra);
   }

   /* A frase da coisa, sem a margem dos parágrafos. */
   .cartoes p {
     margin: 0;
   }
   ```

   Guarda e recarrega. O que deves ver: o nome de cada item na letra dos títulos, junto da frase.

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

## Fase 11: A largura de uma caixa e o box-sizing

Dás uma largura ao conteúdo principal, encontras no inspetor a caixa que sai da página e corriges a conta da largura. Rever: [A largura de uma caixa e o box-sizing](../03-css-e-flexbox.md#a-largura-de-uma-caixa-e-o-box-sizing).

1. A seguir à regra do `h2`, acrescenta:

   ```css
   /* O conteúdo principal é o papel: ao centro, sem passar de uma largura
      confortável. */
   main {
     width: 100%;
     max-width: 52rem;
     margin: 0 auto;
     padding: var(--espaco);
     background-color: var(--cor-papel);
   }
   ```

   O fundo do `main` tem a cor do fundo da página, e por isso ainda não se vê.

2. Guarda e recarrega. Numa janela larga, o conteúdo fica numa coluna ao centro. Agora estreita a janela o mais que o browser deixar. O que deves ver: a página mexe para o lado, com uma barra de deslocamento em baixo. Este é o erro. Com a janela larga não aparecia, porque o `max-width` ainda deixava espaço dos lados.

3. Procura a causa. No separador Elements, passa o rato pelo `main`. O que deves ver: a caixa dele sai pelo lado direito da janela. No Computed, o desenho mostra o conteúdo com a largura da janela e mais 16 de espaço interior de cada lado. A caixa inteira tem 32 píxeis a mais do que a janela.

4. Corrige a causa, e não o sítio onde o erro se vê. A seguir ao `@font-face`, acrescenta:

   ```css
   /* A largura de cada caixa passa a incluir o espaço interior e a borda. */
   * {
     box-sizing: border-box;
   }
   ```

5. Guarda e recarrega, com a janela estreita. O que deves ver: a barra horizontal desapareceu, e o `main` cabe na janela. No desenho da caixa, foi o conteúdo que encolheu 32 píxeis.

6. No `registo.md`, escreve o erro em três linhas: o que viste, a causa que encontraste no inspetor e a regra que o corrigiu.

### Paragem 11

O conteúdo principal está ao centro e cabe na janela em qualquer largura.

## Fase 12: Fundos, bordas e cantos redondos

O conteúdo principal passa a ser o objeto do teu site, pousado num fundo de outra cor. Rever: [Fundos, bordas e cantos redondos](../03-css-e-flexbox.md#fundos-bordas-e-cantos-redondos).

1. No exemplo, copia o `pedra.svg` da [pasta de apoio](03-css-e-flexbox-laboratorio/README.md) para a pasta `imagens` do site. Na regra do `body`, troca a linha do fundo por estas duas:

   ```css
   background-color: var(--cor-pedra);
   background-image: url("imagens/pedra.svg");
   ```

   No teu site, o fundo é o sítio onde o teu objeto está, numa cor forte ou escura. A imagem é opcional. Se for uma cor nova, junta-a primeiro ao `:root`.

2. Guarda e recarrega. O que deves ver: a parede de pedra a encher a página, e o conteúdo principal num papel ao centro. Em cima, o cabeçalho continua numa faixa lisa. Em baixo, o texto escuro do rodapé quase não se lê.

3. Na regra do `header`, apaga a linha do `background-color`, porque o fundo da página já é dessa cor. Na regra do `footer`, acrescenta a cor clara:

   ```css
   color: var(--cor-papel);
   ```

4. A seguir à regra do `main`, acrescenta:

   ```css
   /* O cabeçalho e o rodapé com a largura do papel, por cima e por baixo dele. */
   header,
   footer {
     max-width: 52rem;
     margin: 0 auto;
   }
   ```

   Guarda e recarrega, numa janela larga. O que deves ver: o nome do site e o menu por cima do papel, alinhados com os lados dele. O rodapé fica por baixo, na cor do papel.

5. As imagens que não fizeste também levam uma linha no `README.md`. No exemplo, `Os desenhos das coisas e a parede de pedra vêm dos materiais da disciplina.`

### Paragem 12

O conteúdo principal é um papel ao centro, sobre o fundo do site.

## Fase 13: Os itens que passam à linha seguinte e crescem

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

4. No separador Styles, com um dos `li` escolhido, tira a marca da caixa ao lado do `flex-grow`. O que deves ver: os cartões encolhem para os 15rem de partida, e sobra um espaço vazio à direita. Volta a pôr a marca.

5. Estreita a janela devagar. O que deves ver: os cartões passam a dois por linha, e depois a um por linha, e a página nunca mexe para o lado.

6. Guarda os cartões e o fundo num commit:

   ```bash
   git add index.html estilos.css imagens README.md
   git commit -m "Mostra a coleção em cartões"
   ```

   O que deves ver, no exemplo: `10 files changed`, com os seis desenhos e a `pedra.svg` em `create mode`. No teu, o número depende das imagens que juntaste. Se não tens o `README.md`, tira-o do comando.

### Paragem 13

Os cartões arrumam-se sozinhos em qualquer largura, e estão no Git.

## Fase 14: O foco tem de se ver

Provocas o erro de esconder o foco, corriges, e pões uma moldura que se vê em todos os fundos do site. Rever: [O foco tem de se ver](../03-css-e-flexbox.md#o-foco-tem-de-se-ver) e [As pseudo-classes :hover e :focus-visible](../03-css-e-flexbox.md#as-pseudo-classes-hover-e-focus-visible).

1. Abre a segunda página do teu site, que tem ligações no cabeçalho e uma no conteúdo, a de voltar à página inicial. Carrega num espaço vazio da página e depois na tecla Tab, várias vezes. O que deves ver: a moldura do browser a passar de ligação em ligação.

2. Provoca o erro. No fim do `estilos.css`, acrescenta:

   ```css
   a:focus {
     outline: none;
   }
   ```

   Guarda, recarrega e volta a carregar em Tab. O que deves ver: nenhuma moldura. Não sabes em que ligação estás, e é isto que acontece a quem usa o teclado num site assim. Apaga estas três linhas e guarda.

3. No fim do `estilos.css`, acrescenta a moldura do site:

   ```css
   /* O foco do teclado bem visível, afastado da ligação. */
   a:focus-visible {
     outline: 3px solid var(--cor-pedra);
     outline-offset: 2px;
   }
   ```

   Guarda, recarrega e percorre a página com a tecla Tab. O que deves ver: no conteúdo, a ligação de voltar tem uma moldura grossa da cor forte. No cabeçalho, as ligações também a têm, mas não se vê, porque o fundo é da mesma cor. Quem usa o teclado continua sem saber onde está.

4. A seguir à regra anterior, acrescenta:

   ```css
   /* No cabeçalho, o fundo é a pedra: a moldura passa à cor da cartolina. */
   header a:focus-visible {
     outline-color: var(--cor-cartolina);
   }
   ```

   Guarda, recarrega e percorre outra vez a página com a tecla Tab. O que deves ver: a moldura clara nas ligações do cabeçalho e da cor forte na do conteúdo.

5. Confirma-o no inspetor. Carrega numa ligação do cabeçalho, no separador Elements, depois em `:hov`, no separador Styles, e marca `:focus-visible`. O que deves ver: a regra `header a:focus-visible` em cima. Na regra geral, abre o triângulo ao lado do `outline`: o `outline-color` aparece riscado, porque o seletor é menos específico.

6. Guarda o foco num commit:

   ```bash
   git add estilos.css
   git commit -m "Torna o foco visível nas ligações"
   git log --oneline
   ```

   O que deves ver: os quatro commits do laboratório no topo do histórico, por cima dos do laboratório do Git. No `registo.md`, cola a resposta do `git log --oneline`.

### Paragem 14

As duas páginas têm o aspeto completo, o foco vê-se em todas as ligações, e cada passo grande está num commit. O ficheiro `estilos.css` do exemplo, completo:

```css
/* estilos.css: a folha de estilos da tier list da primeira noite.
   As duas páginas ligam-se a ela com o elemento link, no head. */

/* As cores e o espaço do site. As cores têm os nomes das coisas da mina. */
:root {
  --cor-pedra: #3b3d4d;
  --cor-cartolina: #dcd8ca;
  --cor-papel: #f3f1ea;
  --cor-tinta: #1f1d2b;
  --espaco: 1rem;
}

/* A letra dos títulos, guardada na pasta letras do site. */
@font-face {
  font-family: "Patrick Hand";
  src: url("letras/patrick-hand.ttf");
}

/* A largura de cada caixa passa a incluir o espaço interior e a borda. */
* {
  box-sizing: border-box;
}

/* O corpo da página: a parede da mina onde o papel está pregado,
   e as cores que os outros elementos herdam. */
body {
  margin: 0;
  font-family: Verdana, "DejaVu Sans", sans-serif;
  line-height: 1.5;
  color: var(--cor-tinta);
  background-color: var(--cor-pedra);
  background-image: url("imagens/pedra.svg");
}

/* Os títulos, escritos à mão, na cor da pedra. */
h1,
h2 {
  font-family: "Patrick Hand", Verdana, sans-serif;
  font-weight: normal;
  line-height: 1.2;
  color: var(--cor-pedra);
}

h1 {
  font-size: 3rem;
}

h2 {
  font-size: 2.25rem;
}

/* O conteúdo principal é o papel: ao centro, sem passar de uma largura
   confortável. */
main {
  width: 100%;
  max-width: 52rem;
  margin: 0 auto;
  padding: var(--espaco);
  background-color: var(--cor-papel);
}

/* O cabeçalho e o rodapé com a largura do papel, por cima e por baixo dele. */
header,
footer {
  max-width: 52rem;
  margin: 0 auto;
}

/* O cabeçalho: o nome do site e o menu, na cor do papel, sobre a pedra. */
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
  font-family: "Patrick Hand", Verdana, sans-serif;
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

/* As ligações do conteúdo na cor da pedra, e não no azul do browser. */
main a {
  color: var(--cor-pedra);
}

/* O rodapé: por baixo do papel, em letra mais pequena, na cor do papel. */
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

/* Cada cartão é um pedaço de cartolina colado ao papel. */
.cartoes li {
  flex-basis: 15rem;
  flex-grow: 1;
  padding: var(--espaco);
  border: 3px solid var(--cor-pedra);
  border-radius: 0.25rem;
  background-color: var(--cor-cartolina);
}

/* O nome da coisa, na letra dos títulos, com pouco espaço à volta. */
.cartoes h3 {
  margin-top: 0.5rem;
  margin-bottom: 0.25rem;
  font-family: "Patrick Hand", Verdana, sans-serif;
  font-size: 1.625rem;
  font-weight: normal;
  color: var(--cor-pedra);
}

/* A frase da coisa, sem a margem dos parágrafos. */
.cartoes p {
  margin: 0;
}

/* O foco do teclado bem visível, afastado da ligação. */
a:focus-visible {
  outline: 3px solid var(--cor-pedra);
  outline-offset: 2px;
}

/* No cabeçalho, o fundo é a pedra: a moldura passa à cor da cartolina. */
header a:focus-visible {
  outline-color: var(--cor-cartolina);
}
```

Também aqui, os comentários do teu são outros. O ficheiro começa pelas variáveis, pela letra e pelas regras gerais e passa às zonas da página. Acaba nos casos particulares, os cartões e o foco. As duas regras do foco ficam no fim. A do cabeçalho ganha à outra pela especificidade, e não pela ordem.

## Se alguma coisa falhar

Primeiro, as verificações rápidas:

1. Guardaste o ficheiro e recarregaste a página? No VS Code, um ficheiro por guardar tem uma bolinha no separador.
2. O que diz o separador Styles? Carrega no elemento que não mudou e vê se a tua regra aparece, se está riscada ou se tem um triângulo amarelo.
3. Não te lembras de um gesto? Abrir uma pasta e criar um ficheiro estão no [laboratório 01](01-web-e-planeamento-laboratorio.md#preparar-o-projeto). Abrir o `registo.md` está no [laboratório 02](02-html-e-semantica-laboratorio.md#o-registomd-ficou-dentro-da-pasta-do-site-ou-não-o-encontras). O terminal está no [laboratório 01 do Git](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md#fase-1-o-terminal-recebe-comandos), que diz também [como se sai de uma resposta aos bocados](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md#a-última-linha-do-terminal-é--ou-end).

### O fundo continua branco na fase 1

O browser não encontrou o `estilos.css`. Confirma que o ficheiro está na pasta do site, ao lado das páginas, e não dentro de `imagens`. Confirma letra a letra o `href` do `link` e o `rel="stylesheet"`. Se o ficheiro se chamar `estilos.css.txt`, apaga-o e cria-o outra vez no VS Code.

### Uma regra nova não faz nada

Se a declaração aparece riscada com um triângulo amarelo, a propriedade ou o valor estão mal escritos. Se a regra nem aparece, o seletor não apanha o elemento: confere o nome, o ponto da classe e o espaço do seletor descendente. Pode faltar também a chaveta de fecho de uma regra anterior.

### Não encontro a linha Contrast ratio

Carregaste no quadrado colorido de uma cor de fundo, e não de uma cor de texto. O contraste só aparece na janela de escolher cores da propriedade `color`, mesmo quando ela está em `Inherited from`. A partir da fase 12, no cabeçalho, a linha também não aparece, porque o fundo tem uma imagem: desliga por momentos o `background-image` do `body`.

### Os títulos não ficam na letra nova na fase 5

O browser não encontrou o ficheiro da letra e usou a seguinte da lista. Confirma que a pasta `letras` está na pasta do site, ao lado do `estilos.css`. Confirma letra a letra o nome do ficheiro no `url`, com a extensão. No painel Explorer do VS Code, vê se o ficheiro não ficou com `.ttf.ttf` no fim. O nome no `font-family` dos títulos tem de ser igual ao do `@font-face`, com as aspas.

### As ligações do menu continuam azuis depois da fase 6

A regra `header a` não está a ser aplicada. Confirma que tem um espaço entre `header` e `a`. Sem espaço, `headera` é o nome de um elemento que não existe.

### Os desenhos não aparecem na fase 9

O browser não encontrou os ficheiros, e mostra só o espaço deles. Confirma que os desenhos estão na pasta `imagens` e que o `src` de cada um diz o nome certo, como `imagens/cama.svg`.

### A barra horizontal não desaparece na fase 11

O `* { box-sizing: border-box; }` não está a ser aplicado. Confirma que a regra tem o asterisco e as chavetas. Se continuar, passa o rato pelas caixas no separador Elements e procura outra que saia pelo lado direito.

### O fundo fica liso na fase 12

O browser não encontrou a imagem do fundo, e só pintou a cor. Confirma que o `pedra.svg` está na pasta `imagens` e que o `url` diz `imagens/pedra.svg`. O caminho conta a partir do `estilos.css`, que está na pasta do site.

### Os cartões não ficam lado a lado na fase 13

O `display: flex` foi para a regra `.cartoes li`, e não para a `.cartoes`. O contentor é a lista, e os itens são os `li`.

### O git status mostra o registo.md

O `registo.md` fica ao lado da pasta do site, e por isso o `git status` não o devia mostrar. Se aparece, foi criado dentro da pasta do site. Move-o para a pasta de cima.

## Desafios

1. Dá à imagem da segunda página do teu site uma borda e cantos redondos, sem mudar o HTML. Depois vê a página inicial: os desenhos dos cartões também mudaram? Escreve no `registo.md` porquê. Pista: o seletor pode escolher o `img` só dentro do `main`, para não apanhar um logótipo no cabeçalho.
2. Quando o rato passa por cima de um cartão, a borda muda para a cor da tinta. Pista: há uma pseudo-classe para o rato por cima, e ela pode juntar-se ao seletor do cartão.
3. Faz os cartões alternarem de cor. Um fica com o fundo claro, e o seguinte com o fundo da cor forte e o texto claro. Mede o contraste dos dois e escreve-os no `registo.md`. Vê também se o nome de cada item se lê nos cartões escuros. Pista: a pseudo-classe `:nth-child(even)` escolhe os filhos pares, o segundo, o quarto, e assim por diante.

## Antes de terminares

- [ ] O `registo.md` diz o objeto, as cores e a letra do teu site, e o README diz de onde vieram a letra e as imagens.
- [ ] As duas páginas estão ligadas ao `estilos.css`, e o HTML só ganhou o `link` e a secção com a classe `cartoes`.
- [ ] A letra dos títulos está na pasta `letras`, com a licença, e entra no site pelo `@font-face`.
- [ ] As cores estão no `:root`, com nomes do mundo do teu site, e as regras usam as variáveis.
- [ ] O cabeçalho tem o nome e o menu na mesma linha, e as ligações têm contraste com o fundo.
- [ ] O conteúdo principal está ao centro, sobre o fundo da página.
- [ ] Os cartões passam de três para um por linha quando estreitas a janela, e a página nunca mexe para o lado.
- [ ] O foco vê-se em todas as ligações das duas páginas.
- [ ] O `registo.md` tem os dois contrastes, a regra que ganhou na fase 6, o erro da fase 11 e o histórico do Git.
- [ ] O `git status` diz `nothing to commit, working tree clean`, e o histórico tem os quatro commits deste laboratório.

![Rodapé](../../imagens/rodape.png)
