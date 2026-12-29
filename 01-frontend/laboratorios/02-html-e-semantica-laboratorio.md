![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: HTML e semântica

## O que vais construir

Constróis as duas primeiras páginas do teu site, em HTML, ligadas uma à outra e verificadas. O exemplo é o começo de uma tier list, uma lista que arruma coisas em níveis, da melhor à pior. É sobre o que levar para a primeira noite no Minecraft, e as coisas entram no tema 03. Do exemplo aproveitas a forma, e os textos são os teus.

![A página inicial da tier list no fim do laboratório: texto preto em fundo branco, com o menu numa lista, um título grande, as regras da lista e o que ficou de fora.](../../imagens/tier-list-so-com-html.png)

1. [Fase 1: O esqueleto completo de uma página](#fase-1-o-esqueleto-completo-de-uma-página)
2. [Fase 2: As zonas da página: header, nav, main e footer](#fase-2-as-zonas-da-página-header-nav-main-e-footer)
3. [Fase 3: Títulos: de h1 a h6](#fase-3-títulos-de-h1-a-h6)
4. [Fase 4: Listas](#fase-4-listas)
5. [Fase 5: O texto alternativo](#fase-5-o-texto-alternativo)
6. [Fase 6: Caminhos relativos](#fase-6-caminhos-relativos)
7. [Fase 7: Verificar uma página](#fase-7-verificar-uma-página)
8. [Fase 8: Como o browser lida com os erros](#fase-8-como-o-browser-lida-com-os-erros)
9. [Fase 9, opcional: Uma tabela de dados cruza linhas e colunas](#fase-9-opcional-uma-tabela-de-dados-cruza-linhas-e-colunas)

## O que precisas

- O VS Code e o Chrome ou o Edge.
- O plano do teu site e a pasta onde o guardaste, do exercício 14 da [ficha do tema 01](../exercicios/01-web-e-planeamento-exercicios.md). Se não tens a pasta, o passo 1 diz como a criar.
- Uma imagem sobre o tema do teu site, para a segunda página. Se ainda não tens nenhuma, usas a [imagem provisória](02-html-e-semantica-laboratorio/README.md).

## Preparar o projeto

Os textos das páginas podem ser inventados e curtos. Nunca ponhas neles dados pessoais verdadeiros, teus ou de outras pessoas.

1. As páginas ficam na pasta do teu site, onde guardaste o plano. Se não a tens, cria-a onde o professor indicar. O nome vai em minúsculas, sem espaços nem acentos, como `tier-list-da-primeira-noite`. Lá dentro, cria uma pasta `imagens`.

2. Abre essa pasta no VS Code. O que deves ver: no painel Explorer, o nome da pasta em cima e `imagens` por baixo.

3. Cria o `registo.md`, onde vais anotar as verificações. Fica ao lado da pasta do site, e não dentro dela, para não ser publicado com as páginas. No menu File, escolhe New Text File, guarda, sobe para a pasta de cima e dá-lhe o nome `registo.md`. O que deves ver: o separador com esse nome, e nenhum `registo.md` no painel Explorer.

## Fase 1: O esqueleto completo de uma página

Escreves o esqueleto da página inicial e confirmas que o browser o lê. Rever: [O esqueleto completo de uma página](../02-html-e-semantica.md#o-esqueleto-completo-de-uma-página) e [O que vai no head](../02-html-e-semantica.md#o-que-vai-no-head).

1. Cria `index.html` na pasta do site, e não dentro de `imagens`, com este conteúdo. Escreve-o à mão, porque o atalho do VS Code põe a página em inglês. No `title`, troca o nome do site pelo do teu:

   ```html
   <!doctype html>
   <html lang="pt-PT">
     <head>
       <meta charset="utf-8">
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <title>Início | Tier list da primeira noite</title>
     </head>
     <body>
     </body>
   </html>
   ```

   Enquanto escreves, o VS Code acrescenta sozinho as etiquetas de fecho. Confirma que cada uma ficou no sítio certo, e guarda.

2. Abre a página no browser. O que deves ver: a janela em branco, porque o `body` está vazio, e no separador o título que escreveste. As outras linhas são informação sobre a página, e não aparecem nela. Se o separador mostrar `index.html`, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 1

A página abre em branco, com o teu título no separador. A partir daqui, trabalhas sempre assim: escreves, guardas e recarregas a página, com F5, ou Cmd+R no Mac.

## Fase 2: As zonas da página: header, nav, main e footer

Escreves as três zonas da página inicial: o cabeçalho com o menu, o conteúdo principal e o rodapé. Rever: [As zonas da página: header, nav, main e footer](../02-html-e-semantica.md#as-zonas-da-página-header-nav-main-e-footer) e [Uma ligação leva a outro sítio](../02-html-e-semantica.md#uma-ligação-leva-a-outro-sítio).

1. No mapa do teu site, escolhe a segunda página que vais fazer e dá-lhe um nome de ficheiro, em minúsculas e sem espaços, como `duelo.html`. O menu vai ligar para ele.

2. Em `index.html`, entre `<body>` e `</body>`, acrescenta o cabeçalho, com o nome do teu site e as tuas duas páginas:

   ```html
   <header>
     <p>Tier list da primeira noite</p>
     <nav>
       <ul>
         <li><a href="index.html">Início</a></li>
         <li><a href="duelo.html">O duelo</a></li>
       </ul>
     </nav>
   </header>
   ```

   O nome do site fica num `p`, porque o `h1` é para o assunto da página. Recarrega. O que deves ver: o nome do site e, por baixo, uma lista com duas ligações.

3. A seguir ao `</header>`, acrescenta o conteúdo principal. O `h1` diz o que se encontra nesta página, e o parágrafo apresenta-a:

   ```html
   <main>
     <h1>O que levas para a primeira noite</h1>
     <p>Da que não largas à que fica para depois.</p>
   </main>
   ```

   O que deves ver: por baixo do menu, o título em letra grande e o parágrafo.

4. A seguir ao `</main>`, acrescenta o rodapé, com a informação final:

   ```html
   <footer>
     <p>Página de fãs, sem ligação à Mojang nem à Microsoft.</p>
   </footer>
   ```

   O que deves ver: o parágrafo do rodapé no fim da página.

5. Carrega na segunda ligação do menu. O que deves ver: "Não foi possível aceder ao seu ficheiro", porque essa página ainda não existe. Volta atrás. Cria-la na fase 5.

### Paragem 2

A página mostra o cabeçalho com o menu, o conteúdo principal e o rodapé.

## Fase 3: Títulos: de h1 a h6

Divides o conteúdo principal em secções e escreves o índice da página. Rever: [Títulos: de h1 a h6](../02-html-e-semantica.md#títulos-de-h1-a-h6) e [As partes do conteúdo: section, article e aside](../02-html-e-semantica.md#as-partes-do-conteúdo-section-article-e-aside).

1. Em `index.html`, a seguir ao parágrafo do `main`, acrescenta duas secções, cada uma com o seu `h2`. Tira-as do teu wireframe. Uma delas tem de falar de várias coisas do mesmo tipo, porque vai ser uma lista na fase 4:

   ```html
   <section>
     <h2>As regras da lista</h2>
     <p>Só conta a primeira noite, num mundo novo. O que só se arranja no dia seguinte não entra.</p>
   </section>

   <section>
     <h2>O que ficou de fora</h2>
     <p>O diamante e a sela.</p>
   </section>
   ```

   O que deves ver: os dois títulos, mais pequenos do que o `h1`, cada um com o seu parágrafo.

2. Escreve no `registo.md` o índice dos títulos da página, com a indentação a mostrar os níveis:

   ```text
   h1  O que levas para a primeira noite
       h2  As regras da lista
       h2  O que ficou de fora
   ```

### Paragem 3

O índice da tua página tem um só `h1`, e os `h2` vêm a seguir, sem saltos.

## Fase 4: Listas

Trocas um parágrafo por uma lista, escolhida com o teste da troca. Rever: [Listas](../02-html-e-semantica.md#listas).

1. Na secção que fala de várias coisas, faz o teste: se trocares duas de lugar, a informação fica errada? Se fica, é um `ol`. Se não fica, é um `ul`. No exemplo, o diamante e a sela trocam-se à vontade. Substitui o parágrafo pela lista:

   ```html
   <ul>
     <li>O diamante: sem uma picareta de ferro, não o consegues tirar.</li>
     <li>A sela: ainda não tens cavalo.</li>
   </ul>
   ```

   O que deves ver: os itens, com uma bolinha à frente, num `ul`, ou com um número, num `ol`.

2. Indenta o ficheiro inteiro com o Format Document: Shift+Alt+F no Windows, Shift+Option+F no Mac. O que deves ver: o `header`, o `main` e o `footer` à mesma distância da margem. O VS Code encosta o `head` e o `body` à margem e acrescenta linhas em branco, mas a página não muda. Se uma etiqueta de fecho ficar desalinhada da sua abertura, há um erro de aninhamento perto dela.

### Paragem 4

A primeira página está completa. O `index.html` do exemplo, com a indentação dos materiais:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Início | Tier list da primeira noite</title>
  </head>
  <body>
    <header>
      <p>Tier list da primeira noite</p>
      <nav>
        <ul>
          <li><a href="index.html">Início</a></li>
          <li><a href="duelo.html">O duelo</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>O que levas para a primeira noite</h1>
      <p>Da que não largas à que fica para depois.</p>

      <section>
        <h2>As regras da lista</h2>
        <p>Só conta a primeira noite, num mundo novo. O que só se arranja no dia seguinte não entra.</p>
      </section>

      <section>
        <h2>O que ficou de fora</h2>
        <ul>
          <li>O diamante: sem uma picareta de ferro, não o consegues tirar.</li>
          <li>A sela: ainda não tens cavalo.</li>
        </ul>
      </section>
    </main>
    <footer>
      <p>Página de fãs, sem ligação à Mojang nem à Microsoft.</p>
    </footer>
  </body>
</html>
```

O `body` tem três zonas. O `header` e o `footer` vão repetir-se na segunda página, e só o `main` é desta.

## Fase 5: O texto alternativo

Crias a segunda página a partir da primeira e pões nela uma imagem, com o texto alternativo certo. Rever: [Imagens](../02-html-e-semantica.md#imagens) e [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

1. Põe a tua imagem na pasta `imagens`, com um nome em minúsculas e sem espaços, como `duelo.jpg`. Se não for feita por ti, anota no `registo.md` de onde veio e qual é a licença. Uma fotografia do telemóvel reduz-se primeiro para 600 a 800 píxeis de largura, no Paint, no Windows, ou na Pré-visualização, no Mac. Se não tens imagem, copia a [imagem provisória](02-html-e-semantica-laboratorio/README.md), sem lhe mudar o nome.

2. Cria a segunda página a partir de uma cópia da primeira, porque o esqueleto, o cabeçalho e o rodapé são iguais. No painel Explorer, com o botão direito no `index.html`, escolhe Copy. Numa zona vazia do painel, também com o botão direito, escolhe Paste. Muda o nome da cópia com Rename... para o que está no menu, como `duelo.html`.

3. Abre a cópia. Confirma no separador do VS Code que é ela, e não o `index.html`. Muda o `title`:

   ```html
   <title>O duelo | Tier list da primeira noite</title>
   ```

4. Substitui tudo o que está dentro do `main` pelo conteúdo desta página: um `h1`, um ou dois parágrafos e a imagem. No exemplo, com a imagem provisória:

   ```html
   <main>
     <h1>O duelo: cama ou tocha</h1>
     <p>Só podes levar uma. A cama salta a noite, e a tocha deixa-te trabalhar nela.</p>
     <p>O desenho do duelo vai entrar aqui.</p>
     <!-- Imagem provisória: troca-a pelo desenho do duelo. -->
     <img src="imagens/imagem-provisoria.svg" alt="Imagem provisória" width="400" height="300">
   </main>
   ```

   O `alt` da imagem provisória diz só "Imagem provisória", porque é tudo o que ela transmite. Com a tua imagem, escreve o que dirias ao telefone no sítio dela. No `width` e no `height`, põe as medidas verdadeiras. No Windows, estão nas propriedades do ficheiro, no separador Detalhes. No Mac, em Obter informações.

5. Abre esta página no browser. O que deves ver: o título novo no separador, o mesmo cabeçalho e o mesmo rodapé, e a imagem por baixo dos parágrafos. Se a imagem não aparecer, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 5

A segunda página abre, com a imagem e o seu texto alternativo.

## Fase 6: Caminhos relativos

Ligas as duas páginas nos dois sentidos e confirmas que cada caminho chega ao seu ficheiro. Rever: [Caminhos relativos](../02-html-e-semantica.md#caminhos-relativos).

1. Na segunda página, no fim do `main`, acrescenta uma ligação de volta. Não vai num `nav`, porque não é a navegação principal:

   ```html
   <p>Volta <a href="index.html">à lista</a>.</p>
   ```

2. Na página inicial, carrega na segunda ligação do menu. O que deves ver: a segunda página, onde na fase 2 aparecia um erro. O ficheiro já existe, e o nome dele é igual ao do `href`. Confirma também as maiúsculas. Um `Duelo.html` no `href` funciona no teu computador, mas dá erro na maior parte dos servidores.

3. Na segunda página, experimenta o "Início" do menu e a ligação de volta. O que deves ver: as duas levam à página inicial.

### Paragem 6

Vais de uma página à outra e voltas. O `duelo.html` do exemplo, como deve estar agora:

```html
<!doctype html>
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>O duelo | Tier list da primeira noite</title>
  </head>
  <body>
    <header>
      <p>Tier list da primeira noite</p>
      <nav>
        <ul>
          <li><a href="index.html">Início</a></li>
          <li><a href="duelo.html">O duelo</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>O duelo: cama ou tocha</h1>
      <p>Só podes levar uma. A cama salta a noite, e a tocha deixa-te trabalhar nela.</p>
      <p>O desenho do duelo vai entrar aqui.</p>
      <!-- Imagem provisória: troca-a pelo desenho do duelo. -->
      <img src="imagens/imagem-provisoria.svg" alt="Imagem provisória" width="400" height="300">
      <p>Volta <a href="index.html">à lista</a>.</p>
    </main>
    <footer>
      <p>Página de fãs, sem ligação à Mojang nem à Microsoft.</p>
    </footer>
  </body>
</html>
```

O cabeçalho e o rodapé são os da página inicial. Os `href` e o `src` partem da pasta onde está a página.

## Fase 7: Verificar uma página

Fazes as verificações do guia nas duas páginas. Rever: [Verificar uma página](../02-html-e-semantica.md#verificar-uma-página).

Para cada um dos passos 1 a 5, escreve uma linha no `registo.md`: o que verificaste, se passou e, se não passou, o que corrigiste.

1. Ligações. Carrega em cada ligação das duas páginas. O que deves ver: cada uma leva ao sítio certo.

2. Ordem de leitura. Lê cada página de cima a baixo, como se a visses pela primeira vez. Escreve no `registo.md` o índice dos títulos da segunda página. No exemplo, tem só um `h1`.

3. Teclado. Carrega uma vez no nome do site, no topo, e larga o rato. Com Tab, o foco salta de ligação em ligação. Com Shift+Tab anda para trás, e com Enter segue a ligação. O que deves ver: o foco passa por todas, pela ordem em que as escreveste no ficheiro. O CSS vai mudar o aspeto da página, mas esta ordem fica.

4. Árvore do DOM. É a primeira das duas árvores do guia, e a outra é o passo 5. Abre as ferramentas do programador, no separador Elements, e abre os triângulos do `body`, do `header`, do `main` e do `footer`. O que deves ver: os mesmos elementos do teu ficheiro, pela mesma ordem. Um elemento que não escreveste quer dizer que o browser corrigiu um erro teu, perto dali.

5. Árvore de acessibilidade. Ainda no Elements, carrega no `main`. No painel ao lado, abre o separador Accessibility, que pode estar escondido atrás do botão `»`. O que deves ver: na linha Role, `main`. Carrega depois no `nav`, no `header` e no `footer`: são `navigation`, `banner` e `contentinfo`. Na imagem da segunda página, a linha Name mostra o teu `alt`.

6. Justifica três elementos que escolheste, cada um num comentário logo antes dele. A justificação diz o que o conteúdo é, e não o aspeto que tem:

   ```html
   <!-- É um ul, porque trocar o diamante com a sela não muda nada. -->
   ```

7. No brief do teu site, preenche dois campos da parte "As páginas". Um é o elemento HTML de cada zona do teu wireframe. O outro é a ordem por que o Tab passou nas ligações.

### Paragem 7

As cinco verificações estão no `registo.md`, as páginas têm os três comentários e o brief tem os dois campos.

## Fase 8: Como o browser lida com os erros

Estragas as tuas páginas de propósito, um erro de cada vez, para reconheceres cada um pelo que ele faz. Rever: [Como o browser lida com os erros](../02-html-e-semantica.md#como-o-browser-lida-com-os-erros). Depois de cada erro, desfaz a alteração, guarda e escreve uma linha no `registo.md` com o que viste.

1. A imagem que falta. No painel Explorer, acrescenta uma letra ao nome da imagem e recarrega a segunda página. O que deves ver: um ícone de imagem partida, com o texto do `alt`. No separador Console das ferramentas do programador, uma mensagem a vermelho diz que um ficheiro não carregou. Repõe o nome.

2. O caminho sem a pasta. No `src` da imagem, apaga `imagens/`. O que deves ver: a imagem desaparece outra vez, porque o browser a foi procurar na pasta da página. Repõe o caminho.

3. O título que salta um nível. Na primeira secção, muda o `h2` para `h4`, na abertura e no fecho. O que deves ver: só a letra do título muda. Parece uma questão de aspeto, mas no índice da página é um salto de `h1` para `h4`. Repõe o `h2`.

4. A lista dentro de um parágrafo. Escreve `<p>` antes do teu `<ul>` e `</p>` depois do `</ul>`. Se o VS Code acrescentar um `</p>` a mais, apaga-o. O que deves ver: na página, quase nada. No Elements, há um parágrafo vazio antes da lista e outro depois, porque um `p` não pode conter uma lista. Repõe a lista.

5. O negrito que ficou aberto. No primeiro parágrafo do `main` da página inicial, escreve `<strong>` antes de uma palavra e apaga o `</strong>` que o VS Code acrescentar. Antes de olhares, prevê: até onde vai o negrito? O que deves ver: vai até ao rodapé. No Elements há três `strong`, e só escreveste um. Apaga o `<strong>`.

6. Repete, depressa, a verificação das ligações e da árvore do DOM da fase 7. O que deves ver: as páginas como estavam antes desta fase.

### Paragem 8

O `registo.md` tem cinco linhas novas, uma por erro, e as páginas voltaram a passar as verificações.

## Fase 9, opcional: Uma tabela de dados cruza linhas e colunas

Se o teu site tiver informação que se lê em linhas e colunas, escreves-lhe uma tabela. Rever: [Uma tabela de dados cruza linhas e colunas](../02-html-e-semantica.md#uma-tabela-de-dados-cruza-linhas-e-colunas) e [Os cabeçalhos e a legenda dizem o que é cada valor](../02-html-e-semantica.md#os-cabeçalhos-e-a-legenda-dizem-o-que-é-cada-valor).

1. Procura no teu site valores que respondam a uma pergunta com uma linha e uma coluna. No exemplo: "quantas tochas dá um carvão?". Se não houver nenhum, não inventes uma tabela. Escreve porquê num comentário no `index.html`, logo antes do `</main>`, e passa ao fim do laboratório.

2. Na página onde faz sentido, escreve a tabela, com a legenda, os cabeçalhos das colunas e uma linha por registo. No exemplo, em `duelo.html`, logo antes da ligação de volta:

   ```html
   <table>
     <caption>O que custa cada uma</caption>
     <thead>
       <tr>
         <th scope="col">Objeto</th>
         <th scope="col">O que gastas</th>
         <th scope="col">Quantos dá</th>
       </tr>
     </thead>
     <tbody>
       <tr>
         <th scope="row">Cama</th>
         <td>3 lãs da mesma cor e 3 tábuas</td>
         <td>1</td>
       </tr>
       <tr>
         <th scope="row">Tocha</th>
         <td>1 carvão e 1 pau</td>
         <td>4</td>
       </tr>
     </tbody>
   </table>
   ```

   O que deves ver: a legenda por cima, e os valores em colunas, sem riscos entre as células. No separador Accessibility, o nome da `table` é o texto da legenda.

### Paragem 9

A tabela tem legenda, cabeçalhos com `scope` e só dados. Ou o teu `index.html` tem o comentário que explica porque não precisas dela.

## Se alguma coisa falhar

1. Já não te lembras de como se abre uma pasta, se cria um ficheiro ou se abrem as ferramentas do programador? Está no [laboratório do tema 01](01-web-e-planeamento-laboratorio.md).
2. Guardaste o ficheiro? Uma bolinha no separador do VS Code, no lugar da cruz, quer dizer que não.
3. Recarregaste a página? O browser não vê as alterações sozinho.
4. O browser tem aberta a página que estás a editar? Compara o endereço com o nome do ficheiro no VS Code.

### O separador mostra o nome do ficheiro em vez do título

O `title` tem um erro ou está fora do `head`. Confirma que abre com `<title>` e fecha com `</title>`.

### As letras acentuadas aparecem trocadas por símbolos estranhos

Confirma que `<meta charset="utf-8">` é a primeira linha dentro do `head`, e que a barra de baixo do VS Code diz UTF-8. Se disser outra coisa, carrega nela, escolhe Save with Encoding e depois UTF-8.

### Uma ligação dá "Não foi possível aceder ao seu ficheiro"

O `href` não é igual ao nome do ficheiro. Compara os dois, letra a letra, e corrige o `href`.

### A imagem não aparece

O `src` não corresponde ao sítio da imagem. Procura uma letra trocada, uma extensão diferente, como `.jpeg` no disco e `.jpg` no código, ou a pasta `imagens/` esquecida.

### A imagem aparece enorme

A fotografia tem milhares de píxeis de largura. Reduz a largura para 600 a 800, e escreve as medidas novas no `width` e no `height`.

### O separador Console não mostra nenhuma mensagem

A Console só mostra o que acontece enquanto está aberta. Com ela aberta, recarrega a página.

### A página aparece com as etiquetas à mostra, ou o VS Code não lhes dá cores

O nome do ficheiro não acaba em `.html`. Muda-o no painel Explorer.

### Metade da página ficou a negrito, ou com letra de título

Falta uma etiqueta de fecho, ou falta a barra nela, como `<strong>` onde devia estar `</strong>`. Procura o último sítio onde a página estava certa.

### O `registo.md` ficou dentro da pasta do site, ou não o encontras

Se aparece no painel Explorer, está dentro da pasta. Arrasta-o para a pasta de cima, no Explorador de Ficheiros ou no Finder. Para o voltares a abrir noutra aula, usa Open Recent, no menu File.

### O F12 não abre as ferramentas do programador

Em muitos portáteis, as teclas de cima fazem outras coisas. Experimenta Fn+F12 ou Ctrl+Shift+I, ou Cmd+Option+I no Mac, ou o botão direito do rato e Inspecionar.

## Desafios

1. Na página inicial, a seguir ao primeiro parágrafo do `main`, acrescenta uma ligação que salte para uma das secções da mesma página. Pista: o elemento de destino precisa de um nome que nenhum outro elemento da página tenha.
2. Põe no cabeçalho das duas páginas um pequeno desenho, ao lado do nome do site. Decide o `alt` e justifica-o num comentário logo antes do `img`. Pista: faz a pergunta do telefone, sabendo o que está escrito ao lado.
3. Numa das tuas páginas, acrescenta uma ligação para outro site, com mais informação sobre o teu tema. Pista: o destino não está na pasta do teu site.
4. Põe a imagem da segunda página num `figure`, com uma legenda que acrescente alguma coisa, como de onde vem. Pista: a legenda não repete o `alt`.

## Antes de terminares

- [ ] A pasta do teu site tem as duas páginas e a pasta `imagens`, com nomes em minúsculas, sem espaços e sem acentos.
- [ ] As duas páginas têm o esqueleto completo, com `lang="pt-PT"` e um `title` diferente em cada uma.
- [ ] O cabeçalho e o rodapé são iguais nas duas páginas, e cada página tem um só `h1`, sem saltos de nível a descer.
- [ ] A imagem tem o atributo `alt`, escrito com a pergunta do telefone.
- [ ] As ligações funcionam nos dois sentidos, também só com o teclado.
- [ ] O `registo.md` tem os dois índices, as cinco verificações e as cinco linhas dos erros, e as páginas têm os três comentários de justificação.
- [ ] Entregaste a pasta do teu site e o `registo.md`, como o professor indicou.

![Rodapé](../../imagens/rodape.png)
