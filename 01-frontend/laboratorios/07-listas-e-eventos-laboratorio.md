![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Listas e eventos

## O que vais construir

Constróis a página da tua equipa de criaturas: a equipa vive numa lista, no script, e a página desenha um cartão por criatura. Um campo filtra os cartões pelo nome, e o botão de cada cartão liberta a criatura. No fim, a coleção do teu site também passa a sair de uma lista.

No fim da fase 9, com "inha" escrito no campo, a página fica assim:

![A página da equipa com "inha" no campo: os cromos da Gotinha e da Brasinha, com o botão Libertar.](../../imagens/clube-das-criaturas-equipa.png)

1. [Fase 1: Um objeto junta os dados de uma coisa](#fase-1-um-objeto-junta-os-dados-de-uma-coisa)
2. [Fase 2: Uma lista guarda vários objetos](#fase-2-uma-lista-guarda-vários-objetos)
3. [Fase 3: O createElement cria um elemento novo](#fase-3-o-createelement-cria-um-elemento-novo)
4. [Fase 4: Uma função desenha a lista toda](#fase-4-uma-função-desenha-a-lista-toda)
5. [Fase 5: O objeto do evento diz o que aconteceu](#fase-5-o-objeto-do-evento-diz-o-que-aconteceu)
6. [Fase 6: Procurar um texto dentro de outro](#fase-6-procurar-um-texto-dentro-de-outro)
7. [Fase 7: A lista vazia tem uma mensagem](#fase-7-a-lista-vazia-tem-uma-mensagem)
8. [Fase 8: O botão de cada cartão sabe qual é o seu](#fase-8-o-botão-de-cada-cartão-sabe-qual-é-o-seu)
9. [Fase 9: Os dados mudam primeiro, e a página desenha-se a partir deles](#fase-9-os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles)
10. [Fase 10: Cada cartão pode ser diferente](#fase-10-cada-cartão-pode-ser-diferente)

## O que precisas

- O VS Code e um browser, o Chrome ou o Edge, com as ferramentas do programador.
- O [código de partida](07-listas-e-eventos-laboratorio/README.md), com o `index.html`, o `estilos.css` e a pasta `imagens` da página da equipa.
- Na fase 10, a pasta do teu site, com o `site.js` da fase 9 do [laboratório 06](06-javascript-e-dom-laboratorio.md#fase-9-uma-condição-decide-se-a-página-muda). Se não a tiveres, faz primeiro essa fase.

## Preparar o projeto

1. Ao lado da pasta do teu site, e não dentro dela, cria a pasta `equipa-de-criaturas`. Copia para lá o `index.html`, o `estilos.css` e a pasta `imagens` do código de partida, como o README dele explica.

2. No VS Code, no menu File, escolhe Open Folder e abre a pasta `equipa-de-criaturas`. No painel Explorer, deves ver a pasta `imagens`, com seis ficheiros, e o `estilos.css` e o `index.html`. Faz duplo clique no `index.html` no Explorador de Ficheiros, ou no Finder do Mac, e não no VS Code, para o abrires no browser. O que deves ver: o título "A minha equipa" e o campo "Procurar uma criatura pelo nome", e mais nada. A lista da equipa está vazia, e a mensagem está escondida.

3. Abre as ferramentas do programador e o separador Console. Deixa-o aberto até ao fim do laboratório.

## Fase 1: Um objeto junta os dados de uma coisa

Crias o script da página e guardas nele os dados de uma criatura, num objeto. Rever: [Um objeto junta os dados de uma coisa](../07-listas-e-eventos.md#um-objeto-junta-os-dados-de-uma-coisa).

1. No `index.html`, a seguir à linha do `link` da folha de estilos, acrescenta `<script src="equipa.js" defer></script>`.

2. No painel Explorer, cria o ficheiro `equipa.js`, como no laboratório 06, com esta primeira versão:

   ```js
   // equipa.js: o comportamento da página da equipa de criaturas.
   // Guarda a equipa numa lista de objetos e desenha um cartão por criatura.
   // O campo de pesquisa filtra os cartões pelo nome, e o botão de cada cartão
   // liberta a criatura dele.

   const faiscao = { nome: "Faíscão", tipo: "elétrico", nivel: 5 };
   console.log(faiscao);
   console.log(faiscao.nome);
   console.log(`${faiscao.nome} é do tipo ${faiscao.tipo} e está no nível ${faiscao.nivel}.`);
   ```

3. Guarda os dois ficheiros e recarrega a página. O que deves ver na consola: primeiro o objeto, com as três propriedades; depois `Faíscão`; e por fim `Faíscão é do tipo elétrico e está no nível 5.`. Carrega no triângulo à esquerda do objeto: abre-se a lista das propriedades, por ordem alfabética, o `nivel`, o `nome` e o `tipo`. A última linha, `[[Prototype]]`, podes ignorá-la.

4. Antes de experimentares, prevê: o que mostra `faiscao.forca`, se o objeto não tem essa propriedade? Escreve `faiscao.forca` na consola e carrega em Enter. O que deves ver: `undefined`. Uma propriedade que não existe não dá erro, mas dá "não definido".

### Paragem 1

O `equipa.js` está ligado à página, e a consola mostra o objeto do Faíscão e as propriedades dele.

Pensa antes de continuares: porque é que o objeto é melhor do que três nomes soltos, como `nomeDoFaiscao`, `tipoDoFaiscao` e `nivelDoFaiscao`? A resposta: os três dados andam juntos num só valor. Com quatro criaturas, eram doze nomes soltos, e nada dizia quais pertenciam à mesma criatura.

## Fase 2: Uma lista guarda vários objetos

A equipa tem quatro criaturas, e passa a viver numa lista de objetos. Rever: [Uma lista guarda vários objetos](../07-listas-e-eventos.md#uma-lista-guarda-vários-objetos).

1. Em `equipa.js`, substitui a linha do `const faiscao` e as três linhas do `console.log` por:

   ```js
   // A equipa: uma lista de objetos, um por criatura.
   const equipa = [
     { nome: "Faíscão", tipo: "elétrico", nivel: 5, imagem: "imagens/faiscao.svg" },
     { nome: "Gotinha", tipo: "água", nivel: 3, imagem: "imagens/gotinha.svg" },
     { nome: "Brasinha", tipo: "fogo", nivel: 4, imagem: "imagens/brasinha.svg" },
     { nome: "Rebento", tipo: "planta", nivel: 2, imagem: "imagens/rebento.svg" }
   ];

   console.log(equipa.length);
   console.log(equipa[1].nome);
   ```

   Cada objeto guarda também a `imagem`, o caminho do retrato da criatura, na pasta `imagens`.

2. Guarda e recarrega. O que deves ver: `4` e depois `Gotinha`. O índice 1 é o segundo objeto da lista, porque o índice começa em 0, como em Python.

3. Prevê: o que mostra `equipa[equipa.length - 1].nome`? Escreve-o na consola. O que deves ver: `Rebento`. O `length` é 4, e o último índice é 3, um a menos.

### Paragem 2

A equipa está numa lista de quatro objetos, e a consola mostra o tamanho e o nome da Gotinha.

Pensa antes de continuares: o que mostrava `equipa[4]`? A resposta: `undefined`, porque a lista só tem os índices de 0 a 3.

## Fase 3: O `createElement` cria um elemento novo

Desenhas o primeiro cartão: o da primeira criatura da lista. Rever: [O createElement cria um elemento novo](../07-listas-e-eventos.md#o-createelement-cria-um-elemento-novo).

1. O cartão começa pelo retrato, um `img`. O `src` e o `alt` são os atributos do `img` que já conheces do HTML, e o script escreve-os como o `href` do guia. Em `equipa.js`, apaga as duas linhas do `console.log`. No fim do ficheiro, acrescenta:

   ```js

   // Os elementos da página de que o script precisa.
   const listaDaEquipa = document.querySelector("#equipa");

   // Um cartão, para a primeira criatura da lista.
   const primeira = equipa[0];
   const cartao = document.createElement("li");

   const retrato = document.createElement("img");
   retrato.src = primeira.imagem;
   retrato.alt = "";
   cartao.append(retrato);

   const nome = document.createElement("h2");
   nome.textContent = primeira.nome;
   cartao.append(nome);

   listaDaEquipa.append(cartao);
   ```

2. Guarda e recarrega. O que deves ver: um cromo com o retrato do Faíscão e o nome, numa faixa azul, e a seguir a casa vazia da caderneta. No separador Elements, dentro do `<ul id="equipa" class="cartoes">`, aparece um `<li>` com um `<img>` e um `<h2>`. O `alt` fica vazio, porque o nome vem logo a seguir. No VS Code, o `index.html` continua com a lista vazia: o cartão existe só no DOM.

3. O cartão fica com o tipo e o nível. A seguir à linha `cartao.append(nome);`, e antes da linha `listaDaEquipa.append(cartao);`, acrescenta:

   ```js

   const dados = document.createElement("p");
   dados.textContent = `Tipo: ${primeira.tipo}. Nível ${primeira.nivel}.`;
   cartao.append(dados);
   ```

   Guarda e recarrega. O que deves ver: por baixo do nome, "Tipo: elétrico. Nível 5.".

### Paragem 3

A página tem um cartão, criado pelo script a partir do primeiro objeto da lista.

Pensa antes de continuares: o que acontece se a linha `listaDaEquipa.append(cartao);` passar para antes da linha do `createElement("li")`? A resposta: o script para com um erro, porque o `cartao` ainda não existe nessa linha. Um elemento cria-se primeiro, e só depois se põe na página.

## Fase 4: Uma função desenha a lista toda

Duas funções passam a desenhar os quatro cartões. Uma cria o cartão de uma criatura, e a outra percorre a lista com o `for...of`. Rever: [O for...of percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista) e [Uma função desenha a lista toda](../07-listas-e-eventos.md#uma-função-desenha-a-lista-toda).

1. Experimenta primeiro o ciclo, na consola. Escreve `for (const criatura of equipa) { console.log(criatura.nome); }` e carrega em Enter. O que deves ver: os quatro nomes, um por linha, pela ordem da lista. Em cada volta, o `criatura` é outro objeto da equipa.

2. Em `equipa.js`, substitui todo o bloco do cartão da primeira criatura, desde o comentário `// Um cartão, para a primeira criatura da lista.` até à linha `listaDaEquipa.append(cartao);`, por:

   ```js
   /**
    * Cria o cartão de uma criatura, com o retrato, o nome, o tipo e o nível.
    * Não põe o cartão na página: devolve-o.
    * @param {object} criatura um dos objetos da lista equipa
    * @returns {HTMLElement} o li do cartão
    */
   function criarCartao(criatura) {
     const cartao = document.createElement("li");

     const retrato = document.createElement("img");
     retrato.src = criatura.imagem;
     retrato.alt = "";
     cartao.append(retrato);

     const nome = document.createElement("h2");
     nome.textContent = criatura.nome;
     cartao.append(nome);

     const dados = document.createElement("p");
     dados.textContent = `Tipo: ${criatura.tipo}. Nível ${criatura.nivel}.`;
     cartao.append(dados);

     return cartao;
   }

   /**
    * Desenha na página um cartão por criatura da lista recebida.
    * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
    * @param {object[]} lista as criaturas a mostrar
    */
   function desenharEquipa(lista) {
     listaDaEquipa.textContent = "";

     for (const criatura of lista) {
       listaDaEquipa.append(criarCartao(criatura));
     }
   }

   // Quando a página abre, desenha-se a equipa toda.
   desenharEquipa(equipa);
   ```

3. Guarda e recarrega. O que deves ver: os quatro cartões, pela ordem da lista: Faíscão, Gotinha, Brasinha e Rebento, cada um com o retrato, o tipo e o nível.

4. Experimenta a função com outra lista. A função recebe uma lista, e os parênteses retos de fora fazem uma lista nova, só com o `equipa[2]`, a Brasinha. Sem eles, a função recebia um objeto, e o `for...of` dava um erro, porque um objeto não é uma lista. Na consola, escreve `desenharEquipa([equipa[2]])` e carrega em Enter. O que deves ver: só o cartão da Brasinha. A função apagou os quatro cartões e desenhou a lista que recebeu, que só tinha um objeto. Recarrega a página, para voltares aos quatro.

### Paragem 4

A equipa toda aparece na página, desenhada a partir da lista.

O ficheiro `equipa.js` completo, como deve estar agora:

```js
// equipa.js: o comportamento da página da equipa de criaturas.
// Guarda a equipa numa lista de objetos e desenha um cartão por criatura.
// O campo de pesquisa filtra os cartões pelo nome, e o botão de cada cartão
// liberta a criatura dele.

// A equipa: uma lista de objetos, um por criatura.
const equipa = [
  { nome: "Faíscão", tipo: "elétrico", nivel: 5, imagem: "imagens/faiscao.svg" },
  { nome: "Gotinha", tipo: "água", nivel: 3, imagem: "imagens/gotinha.svg" },
  { nome: "Brasinha", tipo: "fogo", nivel: 4, imagem: "imagens/brasinha.svg" },
  { nome: "Rebento", tipo: "planta", nivel: 2, imagem: "imagens/rebento.svg" }
];

// Os elementos da página de que o script precisa.
const listaDaEquipa = document.querySelector("#equipa");

/**
 * Cria o cartão de uma criatura, com o retrato, o nome, o tipo e o nível.
 * Não põe o cartão na página: devolve-o.
 * @param {object} criatura um dos objetos da lista equipa
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(criatura) {
  const cartao = document.createElement("li");

  const retrato = document.createElement("img");
  retrato.src = criatura.imagem;
  retrato.alt = "";
  cartao.append(retrato);

  const nome = document.createElement("h2");
  nome.textContent = criatura.nome;
  cartao.append(nome);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${criatura.tipo}. Nível ${criatura.nivel}.`;
  cartao.append(dados);

  return cartao;
}

/**
 * Desenha na página um cartão por criatura da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * @param {object[]} lista as criaturas a mostrar
 */
function desenharEquipa(lista) {
  listaDaEquipa.textContent = "";

  for (const criatura of lista) {
    listaDaEquipa.append(criarCartao(criatura));
  }
}

// Quando a página abre, desenha-se a equipa toda.
desenharEquipa(equipa);
```

O ficheiro tem os dados no topo, as duas funções no meio e a chamada que desenha a equipa no fim. As funções só correm quando a última linha as chama, e o `criarCartao` corre uma vez por criatura.

Pensa antes de continuares: se acrescentares uma quinta criatura à lista, quantas linhas mudam no resto do ficheiro? A resposta: nenhuma. O `for...of` desenha os objetos que a lista tiver.

## Fase 5: O objeto do evento diz o que aconteceu

O campo de pesquisa passa a avisar o script sempre que o texto muda, e o script lê o texto no objeto do evento. Rever: [Um campo de texto tem sempre um rótulo](../07-listas-e-eventos.md#um-campo-de-texto-tem-sempre-um-rótulo) e [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

1. No `index.html`, procura o `label` e o `input` da pesquisa. O `for="pesquisa"` do `label` e o `id="pesquisa"` do campo têm o mesmo valor. No browser, carrega no texto "Procurar uma criatura pelo nome": o cursor vai para o campo.

2. Em `equipa.js`, a seguir à linha `const listaDaEquipa = document.querySelector("#equipa");`, acrescenta o campo:

   ```js
   const campoPesquisa = document.querySelector("#pesquisa");
   ```

3. A seguir à função `desenharEquipa`, e antes do comentário `// Quando a página abre, desenha-se a equipa toda.`, acrescenta uma função que mostra na consola o que o evento traz:

   ```js
   /**
    * Escreve na consola o campo e o texto dele, sempre que o texto muda.
    * @param {Event} evento o evento input; evento.target é o campo
    */
   function mostrarTexto(evento) {
     console.log(evento.target);
     console.log(evento.target.value);
   }

   ```

4. No fim do ficheiro, liga a função ao evento `input` do campo:

   ```js

   campoPesquisa.addEventListener("input", mostrarTexto);
   ```

5. Guarda, recarrega e escreve "Go" no campo. O que deves ver: por cada letra, duas linhas na consola. A primeira é o campo, `<input type="search" id="pesquisa">`, e a segunda é o texto: primeiro `G`, depois `Go`. Passa o rato por cima do campo na consola: o campo fica pintado na página.

6. Prevê: o que mostra a consola quando apagas o `o`? Carrega em Backspace. O que deves ver: o campo e `G`. Apagar também muda o texto, e o evento `input` acontece.

### Paragem 5

Cada mudança no campo chama a função, e o objeto do evento traz o campo e o texto dele.

Pensa antes de continuares: o `evento.target` é o mesmo elemento que o `campoPesquisa`? A resposta: sim. O `target` é o elemento onde o evento aconteceu, e o evento aconteceu no campo.

## Fase 6: Procurar um texto dentro de outro

A função da consola passa a filtrar a equipa: desenha só as criaturas cujo nome tem o texto do campo. Rever: [Procurar um texto dentro de outro](../07-listas-e-eventos.md#procurar-um-texto-dentro-de-outro).

1. Experimenta primeiro na consola. Escreve `"Gotinha".includes("got")` e depois `"Gotinha".toLowerCase().includes("got")`. O que deves ver: `false` e depois `true`. O `includes` distingue as maiúsculas, e por isso os dois textos passam primeiro a minúsculas.

2. Em `equipa.js`, substitui a função `mostrarTexto`, com o comentário de cima, por:

   ```js
   /**
    * Mostra só as criaturas cujo nome tem o texto escrito no campo de pesquisa,
    * sem distinguir as maiúsculas das minúsculas.
    * @param {Event} evento o evento input; evento.target é o campo de pesquisa
    */
   function filtrar(evento) {
     const texto = evento.target.value.toLowerCase();
     const encontradas = [];

     for (const criatura of equipa) {
       if (criatura.nome.toLowerCase().includes(texto)) {
         encontradas.push(criatura);
       }
     }

     desenharEquipa(encontradas);
   }
   ```

3. A função mudou de nome. Substitui a última linha do ficheiro por:

   ```js
   // O campo chama o filtrar sempre que o texto muda.
   campoPesquisa.addEventListener("input", filtrar);
   ```

4. Guarda e recarrega. Escreve "inha" no campo. O que deves ver: só os cartões da Gotinha e da Brasinha. Apaga tudo e escreve "GOT": só a Gotinha. Apaga o texto todo: os quatro cartões outra vez.

### Paragem 6

O campo filtra a equipa pelo nome, com maiúsculas ou sem elas, e com o campo vazio aparecem todas as criaturas.

Pensa antes de continuares: o filtro tira as criaturas da lista `equipa`? A resposta: não. Faz uma lista nova, `encontradas`, e desenha essa. A `equipa` continua com as quatro, e é por isso que, ao apagares o texto, elas voltam.

## Fase 7: A lista vazia tem uma mensagem

Quando o filtro não encontra nenhuma criatura, a página mostra uma mensagem, em vez de ficar em branco. Rever: [A lista vazia tem uma mensagem](../07-listas-e-eventos.md#a-lista-vazia-tem-uma-mensagem).

1. Escreve "xyz" no campo. O que deves ver: nenhum cartão, e nenhuma explicação. Quem usa a página não sabe se ela se estragou.

2. Em `equipa.js`, a seguir à linha `const listaDaEquipa = document.querySelector("#equipa");`, acrescenta a mensagem:

   ```js
   const equipaVazia = document.querySelector("#equipa-vazia");
   ```

3. Na função `desenharEquipa`, a seguir ao `for...of`, e antes da chaveta que fecha a função, acrescenta:

   ```js

     if (lista.length === 0) {
       equipaVazia.classList.remove("escondido");
     } else {
       equipaVazia.classList.add("escondido");
     }
   ```

   No comentário de cima da função, a seguir à linha `* Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.`, acrescenta a linha `* Se a lista vier vazia, mostra a mensagem.`.

4. Guarda, recarrega e escreve "xyz". O que deves ver: a frase "Não há nenhuma criatura para mostrar.". Apaga o texto: os quatro cartões voltam, e a frase desaparece.

### Paragem 7

A página mostra a mensagem quando o filtro não encontra nada, e esconde-a quando encontra.

Pensa antes de continuares: o que acontecia sem as linhas do `else`? A resposta: depois de um "xyz", a mensagem ficava à vista para sempre, também com os quatro cartões de volta.

## Fase 8: O botão de cada cartão sabe qual é o seu

Cada cartão ganha um botão "Libertar". Todos os botões chamam a mesma função, e cada um guarda o nome da sua criatura, para a função saber de qual se trata. Rever: [O botão de cada cartão sabe qual é o seu](../07-listas-e-eventos.md#o-botão-de-cada-cartão-sabe-qual-é-o-seu).

1. Na função `criarCartao`, a seguir à linha `cartao.append(dados);`, e antes do `return cartao;`, acrescenta o botão:

   ```js

     // O botão guarda o nome da criatura no atributo data-nome. No clique, a
     // função libertar lê-o, para saber de que criatura é o botão.
     const botao = document.createElement("button");
     botao.textContent = "Libertar";
     botao.dataset.nome = criatura.nome;
     botao.addEventListener("click", libertar);
     cartao.append(botao);
   ```

   No comentário de cima da função, troca as duas primeiras linhas, as que dizem o que a função cria, por estas:

   ```js
    * Cria o cartão de uma criatura, com o retrato, o nome, o tipo, o nível
    * e o botão "Libertar". Não põe o cartão na página: devolve-o.
   ```

2. A seguir à função `filtrar`, e antes do comentário `// Quando a página abre, desenha-se a equipa toda.`, acrescenta a primeira versão da função `libertar`. Por agora, só mostra o nome que o botão guarda:

   ```js
   /**
    * Escreve na consola o nome da criatura do botão carregado.
    * @param {Event} evento o clique; evento.target é o botão "Libertar" carregado
    */
   function libertar(evento) {
     console.log(evento.target.dataset.nome);
   }

   ```

3. Guarda e recarrega. Carrega no "Libertar" da Gotinha e depois no do Rebento. O que deves ver: `Gotinha` e `Rebento` na consola. No separador Elements, abre um `<li>`: o botão aparece como `<button data-nome="Gotinha">Libertar</button>`.

4. O cartão também pode guardar um dado. Na função `criarCartao`, a seguir à linha `const cartao = document.createElement("li");`, acrescenta:

   ```js
     // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor e o seu emblema.
     cartao.dataset.tipo = criatura.tipo;
   ```

   Guarda e recarrega. O que deves ver: cada cromo com o emblema do seu tipo e a janela do retrato na cor clara do tipo. A faixa passa a violeta no Faíscão, a vermelha na Brasinha e a verde no Rebento. A da Gotinha já era azul, e confirma-se pelo emblema da gota. No separador Elements, cada `<li>` aparece com o `data-tipo`. O script não pinta nada. O `estilos.css` de partida já tem uma regra para cada tipo, como a `.cartoes [data-tipo="água"]`, que só apanha os cartões com o atributo. Rever: [O seletor de atributo escolhe pelo valor de um atributo](../05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### Paragem 8

Cada botão guarda o nome da sua criatura, e a função `libertar` lê-o no clique. Cada cartão guarda o tipo, que lhe dá a cor e o emblema.

Pensa antes de continuares: porque é que o botão guarda o nome da criatura, e não a posição dela na lista? A resposta: a posição muda. Com um filtro escrito, o cartão da Gotinha pode ser o primeiro da página e o segundo da equipa. O nome é o mesmo nos dois sítios.

## Fase 9: Os dados mudam primeiro, e a página desenha-se a partir deles

O "Libertar" passa a mudar a equipa. A página desenha-se a partir dela e do texto do campo, depois de escrever e depois de libertar. Rever: [Os dados mudam primeiro, e a página desenha-se a partir deles](../07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles).

1. A função `libertar` passa a tirar mesmo a criatura: faz uma lista nova, sem ela, e põe-na no lugar da antiga. Substitui a função `libertar`, com o comentário de cima, por:

   ```js
   /**
    * Liberta a criatura do botão carregado: põe na equipa uma lista nova, sem
    * ela, e desenha a página outra vez a partir dos dados.
    * @param {Event} evento o clique; evento.target é o botão "Libertar" carregado
    */
   function libertar(evento) {
     const nomeALibertar = evento.target.dataset.nome;
     const novaEquipa = [];

     for (const criatura of equipa) {
       if (criatura.nome !== nomeALibertar) {
         novaEquipa.push(criatura);
       }
     }

     equipa = novaEquipa;
     desenharEquipa(equipa);
   }
   ```

2. Antes de carregares, prevê: o que acontece ao clicar em "Libertar", com a equipa num `const`? Guarda, recarrega e liberta a Gotinha. O que deves ver: o cartão continua na página, e a consola mostra `Uncaught TypeError: Assignment to constant variable.`. A resposta: a linha `equipa = novaEquipa;` põe outra lista no nome, e um `const` não pode receber outro valor.

3. No topo do ficheiro, substitui o comentário e a linha `const equipa = [` por:

   ```js
   // A equipa: uma lista de objetos, um por criatura. É let, e não const,
   // porque libertar uma criatura põe neste nome uma lista nova, sem ela.
   let equipa = [
   ```

   Guarda, recarrega e liberta a Gotinha. O que deves ver: o cartão dela desaparece, e ficam os outros três. Liberta os três: aparece a mensagem "Não há nenhuma criatura para mostrar.".

4. Recarrega a página e escreve "a" no campo. Aparecem o Faíscão, a Gotinha e a Brasinha, que têm um "a" no nome. Antes de carregares, prevê: o que fica na página se libertares a Gotinha? Liberta-a. O que deves ver: o Faíscão, a Brasinha e o Rebento. A resposta: o Rebento não tem "a" no nome, mas aparece, porque o `libertar` desenha a equipa toda, sem o filtro. A página deixou de concordar com o campo.

5. O filtro tem de ser o mesmo nos dois casos. Substitui a função `filtrar`, com o comentário de cima, por esta, que lê o texto do próprio campo, em vez do objeto do evento:

   ```js
   /**
    * Desenha só as criaturas da equipa cujo nome tem o texto do campo de
    * pesquisa, sem distinguir as maiúsculas das minúsculas. É chamada quando
    * se escreve no campo e depois de libertar uma criatura.
    */
   function atualizar() {
     const texto = campoPesquisa.value.toLowerCase();
     const encontradas = [];

     for (const criatura of equipa) {
       if (criatura.nome.toLowerCase().includes(texto)) {
         encontradas.push(criatura);
       }
     }

     desenharEquipa(encontradas);
   }
   ```

6. Na função `libertar`, troca a última linha, `desenharEquipa(equipa);`, por `atualizar();`. No fim do ficheiro, troca o comentário e a linha do `addEventListener` por:

   ```js
   // O campo chama o atualizar sempre que o texto muda.
   campoPesquisa.addEventListener("input", atualizar);
   ```

7. Guarda, recarrega, escreve "a" e liberta a Gotinha. O que deves ver: o Faíscão e a Brasinha, e o Rebento continua escondido pelo filtro. Apaga o texto do campo: aparecem o Faíscão, a Brasinha e o Rebento, sem a Gotinha, que já não está na equipa.

### Paragem 9

A página concorda sempre com os dados e com o campo: depois de escrever e depois de libertar.

O ficheiro `equipa.js` completo, para conferires o teu:

```js
// equipa.js: o comportamento da página da equipa de criaturas.
// Guarda a equipa numa lista de objetos e desenha um cartão por criatura.
// O campo de pesquisa filtra os cartões pelo nome, e o botão de cada cartão
// liberta a criatura dele.

// A equipa: uma lista de objetos, um por criatura. É let, e não const,
// porque libertar uma criatura põe neste nome uma lista nova, sem ela.
let equipa = [
  { nome: "Faíscão", tipo: "elétrico", nivel: 5, imagem: "imagens/faiscao.svg" },
  { nome: "Gotinha", tipo: "água", nivel: 3, imagem: "imagens/gotinha.svg" },
  { nome: "Brasinha", tipo: "fogo", nivel: 4, imagem: "imagens/brasinha.svg" },
  { nome: "Rebento", tipo: "planta", nivel: 2, imagem: "imagens/rebento.svg" }
];

// Os elementos da página de que o script precisa.
const listaDaEquipa = document.querySelector("#equipa");
const equipaVazia = document.querySelector("#equipa-vazia");
const campoPesquisa = document.querySelector("#pesquisa");

/**
 * Cria o cartão de uma criatura, com o retrato, o nome, o tipo, o nível
 * e o botão "Libertar". Não põe o cartão na página: devolve-o.
 * @param {object} criatura um dos objetos da lista equipa
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(criatura) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor e o seu emblema.
  cartao.dataset.tipo = criatura.tipo;

  const retrato = document.createElement("img");
  retrato.src = criatura.imagem;
  retrato.alt = "";
  cartao.append(retrato);

  const nome = document.createElement("h2");
  nome.textContent = criatura.nome;
  cartao.append(nome);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${criatura.tipo}. Nível ${criatura.nivel}.`;
  cartao.append(dados);

  // O botão guarda o nome da criatura no atributo data-nome. No clique, a
  // função libertar lê-o, para saber de que criatura é o botão.
  const botao = document.createElement("button");
  botao.textContent = "Libertar";
  botao.dataset.nome = criatura.nome;
  botao.addEventListener("click", libertar);
  cartao.append(botao);

  return cartao;
}

/**
 * Desenha na página um cartão por criatura da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem.
 * @param {object[]} lista as criaturas a mostrar
 */
function desenharEquipa(lista) {
  listaDaEquipa.textContent = "";

  for (const criatura of lista) {
    listaDaEquipa.append(criarCartao(criatura));
  }

  if (lista.length === 0) {
    equipaVazia.classList.remove("escondido");
  } else {
    equipaVazia.classList.add("escondido");
  }
}

/**
 * Desenha só as criaturas da equipa cujo nome tem o texto do campo de
 * pesquisa, sem distinguir as maiúsculas das minúsculas. É chamada quando
 * se escreve no campo e depois de libertar uma criatura.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontradas = [];

  for (const criatura of equipa) {
    if (criatura.nome.toLowerCase().includes(texto)) {
      encontradas.push(criatura);
    }
  }

  desenharEquipa(encontradas);
}

/**
 * Liberta a criatura do botão carregado: põe na equipa uma lista nova, sem
 * ela, e desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão "Libertar" carregado
 */
function libertar(evento) {
  const nomeALibertar = evento.target.dataset.nome;
  const novaEquipa = [];

  for (const criatura of equipa) {
    if (criatura.nome !== nomeALibertar) {
      novaEquipa.push(criatura);
    }
  }

  equipa = novaEquipa;
  atualizar();
}

// Quando a página abre, desenha-se a equipa toda.
desenharEquipa(equipa);

// O campo chama o atualizar sempre que o texto muda.
campoPesquisa.addEventListener("input", atualizar);
```

Os dados estão no topo, e as funções seguem o caminho de uma mudança. Cria-se um cartão, desenha-se a lista, escolhe-se o que se mostra e muda-se a equipa. Qualquer mudança acaba no `atualizar`, que desenha a página a partir da equipa e do campo.

Pensa antes de continuares: porque é que o `atualizar` lê o `campoPesquisa.value`, e não o `evento.target.value`, como o `filtrar` fazia? A resposta: o `atualizar` também é chamado pelo `libertar`, e aí o evento é o clique num botão. O `evento.target` era o botão, e não o campo.

## Fase 10: Cada cartão pode ser diferente

A coleção do teu site passa a sair de uma lista de objetos, com a pesquisa pelo nome. O destaque do laboratório 06 passa para dentro do `criarCartao` e decide cada cartão pelo valor dele. Rever: [Cada cartão pode ser diferente](../07-listas-e-eventos.md#cada-cartão-pode-ser-diferente).

1. Abre a pasta do teu site numa janela nova do VS Code. No `index.html`, procura a primeira lista da classe `cartoes`. Para cada cartão dessa lista, escolhe o nome, a descrição e um número de 1 a 10, como fizeste no destaque do laboratório 06.

2. No `site.js`, a seguir ao comentário do início, acrescenta a lista da coleção, com um objeto por cartão e os teus textos. No exemplo, a garagem de um jogo de corridas:

   ```js

   // A coleção do site: uma lista de objetos, um por item, com o nome,
   // a descrição e o valor de 1 a 10 que decide o destaque.
   const colecao = [
     { nome: "Relâmpago", descricao: "o carro mais rápido da garagem.", valor: 9 },
     { nome: "Tartaruga", descricao: "lento, mas nunca sai da pista.", valor: 3 },
     { nome: "Faísca", descricao: "o melhor nas curvas apertadas.", valor: 6 }
   ];
   ```

3. No `index.html`, dá à lista o `id` e apaga os cartões que ela tinha: fica `<ul id="colecao" class="cartoes"></ul>`. Por cima da lista, acrescenta o campo de pesquisa e, por baixo, a mensagem:

   ```html
   <p>
     <label for="pesquisa">Procurar pelo nome</label>
     <input type="search" id="pesquisa">
   </p>
   ```

   ```html
   <p id="sem-resultados" class="escondido">Nada tem esse texto no nome.</p>
   ```

4. No `site.js`, apaga a parte do destaque do laboratório 06: os dois comentários, a linha do `const valorDoPrimeiro`, a do `const primeiroCartao` e o `if`. O destaque vai passar para dentro de cada cartão.

5. No fim do `site.js`, acrescenta os elementos e as duas funções do desenho:

   ```js

   // Os elementos da coleção e da pesquisa.
   const listaDaColecao = document.querySelector("#colecao");
   const semResultados = document.querySelector("#sem-resultados");
   const campoPesquisa = document.querySelector("#pesquisa");

   /**
    * Cria o cartão de um item da coleção, com o nome e a descrição.
    * O cartão fica em destaque quando o valor do item chega a 5.
    * @param {object} item um dos objetos da lista colecao
    * @returns {HTMLElement} o li do cartão
    */
   function criarCartao(item) {
     const cartao = document.createElement("li");

     const nome = document.createElement("h3");
     nome.textContent = item.nome;
     cartao.append(nome);

     const descricao = document.createElement("p");
     descricao.textContent = item.descricao;
     cartao.append(descricao);

     // Cada cartão decide o seu destaque, pelo valor do seu item.
     if (item.valor >= 5) {
       cartao.classList.add("destaque");
     }

     return cartao;
   }

   /**
    * Desenha na página um cartão por item da lista recebida, depois de apagar
    * os que lá estavam. Se a lista vier vazia, mostra a mensagem.
    * @param {object[]} lista os itens a mostrar
    */
   function desenharColecao(lista) {
     listaDaColecao.textContent = "";

     for (const item of lista) {
       listaDaColecao.append(criarCartao(item));
     }

     if (lista.length === 0) {
       semResultados.classList.remove("escondido");
     } else {
       semResultados.classList.add("escondido");
     }
   }

   // Quando a página abre, desenha-se a coleção toda.
   desenharColecao(colecao);
   ```

   Se os teus cartões tinham uma ligação ou uma imagem, ficam sem ela neste laboratório. Podes voltar a pô-la depois, com uma propriedade no objeto e um `if` no `criarCartao`.

   Guarda os dois ficheiros e recarrega o site. O que deves ver: os teus cartões, desenhados pelo script, e em destaque os que têm o valor 5 ou mais. O botão da curiosidade continua a funcionar.

6. Agora a pesquisa. A seguir à função `desenharColecao`, e antes do comentário `// Quando a página abre, desenha-se a coleção toda.`, acrescenta o filtro:

   ```js
   /**
    * Mostra só os itens cujo nome tem o texto escrito no campo de pesquisa,
    * sem distinguir as maiúsculas das minúsculas.
    * @param {Event} evento o evento input; evento.target é o campo de pesquisa
    */
   function filtrar(evento) {
     const texto = evento.target.value.toLowerCase();
     const encontrados = [];

     for (const item of colecao) {
       if (item.nome.toLowerCase().includes(texto)) {
         encontrados.push(item);
       }
     }

     desenharColecao(encontrados);
   }
   ```

   No fim do ficheiro, liga-o ao campo:

   ```js

   campoPesquisa.addEventListener("input", filtrar);
   ```

7. Guarda, recarrega e testa a pesquisa com os três casos de uma lista. Escreve um texto que vários nomes têm, depois um que só um nome tem, e por fim um que nenhum tem, que mostra a mensagem.

### Paragem 10

A coleção do teu site sai de uma lista de objetos, com a pesquisa pelo nome e o destaque decidido em cada cartão. A consola não mostra erros.

Pensa antes de continuares: no laboratório 06, o destaque só podia ser no primeiro cartão. Porque é que agora pode ser em qualquer um? A resposta: o `if` está dentro do `criarCartao`, que corre uma vez por item, e cada item tem o seu valor.

## Se alguma coisa falhar

1. Guardaste o ficheiro, e recarregaste a página depois de guardar?
2. A consola mostra algum erro a vermelho? O nome do ficheiro, à direita da mensagem, leva-te à linha.
3. A linha do `script` no `index.html` tem o nome certo do ficheiro, o `defer` e o `</script>`?

### O cartão mostra undefined

O nome de uma propriedade está escrito de forma diferente no objeto e no `criarCartao`, como `nivel` num lado e `nível` no outro. Escreve `equipa[0]` na consola para veres os nomes das propriedades, e corrige o que estiver diferente.

### evento is not defined

A função usa o `evento`, mas falta-lhe o parâmetro: escreve `function filtrar(evento) {`, com o `evento` entre os parênteses.

### Os cartões aparecem repetidos a cada letra

Falta a linha `listaDaEquipa.textContent = "";` no início da função que desenha. Sem ela, cada desenho acrescenta os cartões novos aos antigos.

### SyntaxError, numa linha da lista

A consola mostra `Uncaught SyntaxError: Unexpected token '{'`, ou `Unexpected identifier`, seguido do nome de uma propriedade. Falta uma vírgula entre dois objetos da lista, ou entre duas propriedades de um objeto. A consola indica a linha onde o erro se notou: a vírgula falta mesmo antes do que a mensagem diz.

### Assignment to constant variable, ao libertar

A lista da equipa ainda é um `const`. Faz o passo 3 da fase 9, que a passa a `let`.

### O Libertar não tira a criatura certa

Se nenhuma criatura sai, o `data-nome` do botão não é igual ao nome da criatura no objeto: confirma-o no separador Elements. Se fica só a criatura do botão, a comparação no `libertar` usa o `===` em vez do `!==`. Assim, a lista nova guarda a criatura a libertar, em vez de guardar todas as outras.

## Desafios

1. Por cima da lista da equipa, mostra quantas criaturas estão à vista, como "A mostrar 2 de 4 criaturas.". O texto muda quando se escreve no campo e quando se liberta uma criatura.
2. Cada cartão ganha um botão "Treinar", que sobe um nível à criatura dele. O nível muda no objeto da equipa, e a página desenha-se a partir dos dados. Depois de libertar outras criaturas, os níveis treinados continuam certos.

## Antes de terminares

- [ ] A página da equipa desenha as quatro criaturas a partir da lista, cada uma com o nome, o tipo, o nível e o botão "Libertar".
- [ ] O campo filtra os cartões pelo nome, com maiúsculas ou sem elas, e com o campo vazio aparecem todas.
- [ ] A mensagem aparece quando não há criaturas para mostrar, e desaparece quando há.
- [ ] O "Libertar" tira a criatura certa, também com um texto escrito no campo, e a página continua a concordar com o campo.
- [ ] O teu site desenha a coleção a partir de uma lista, com a pesquisa e o destaque em cada cartão, testados com os três casos.
- [ ] Nem a página da equipa nem o site mostram erros na consola.

![Rodapé](../../imagens/rodape.png)
