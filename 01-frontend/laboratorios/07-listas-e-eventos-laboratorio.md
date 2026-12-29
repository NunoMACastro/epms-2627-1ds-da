![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Listas e eventos

## O que vais construir

No laboratório 06, a cama estava a votos sozinha. Agora constróis a tier list completa, do S, o melhor, ao D, o pior. As coisas vivem numa lista, no script, e a página desenha um cartão por coisa. Um campo filtra os cartões pelo nome, e o botão de cada cartão tira-o do quadro. No fim, a coleção do teu site também passa a sair de uma lista.

No fim da fase 9, o quadro fica assim:

![A tier list completa, com sete cartões nas linhas do S ao D, cada um com o botão Tirar, e o campo de pesquisa por cima.](../../imagens/tier-list-completa.png)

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

- O VS Code, e um browser, o Chrome ou o Edge.
- A pasta com o [código de partida](07-listas-e-eventos-laboratorio/README.md).
- Na fase 10, a pasta do teu site, com o `site.js` da fase 9 do [laboratório 06](06-javascript-e-dom-laboratorio.md#fase-9-uma-condição-decide-se-a-página-muda). Se não a tiveres, faz primeiro essa fase.

## Preparar o projeto

1. Copia a pasta do código de partida para o lado da pasta do teu site, com o nome `tier-list-completa`, e abre-a no VS Code.

2. No browser, abre o `index.html` da `tier-list-completa`. O que deves ver: o campo "Procurar uma coisa pelo nome" e cinco linhas, do S ao D, todas vazias. No HTML, cada linha tem uma lista com um `id`: `tier-S`, `tier-A` e assim por diante.

3. Abre a consola e deixa-a aberta até ao fim do laboratório.

## Fase 1: Um objeto junta os dados de uma coisa

Crias o script da página e guardas nele os dados da cama, num objeto. Rever: [Um objeto junta os dados de uma coisa](../07-listas-e-eventos.md#um-objeto-junta-os-dados-de-uma-coisa).

1. No `index.html`, a seguir à linha do `link` da folha de estilos, acrescenta `<script src="quadro.js" defer></script>`.

2. Cria o ficheiro `quadro.js`, ao lado do `index.html`, com esta primeira versão:

   ```js
   // quadro.js: o comportamento da tier list completa.
   // Guarda as coisas numa lista de objetos e desenha um cartão por coisa, na
   // linha do tier dela. O campo de pesquisa filtra os cartões pelo nome, e o
   // botão de cada cartão tira a coisa dele.

   const cama = { nome: "Cama", tipo: "bloco", tier: "S", votos: 9 };
   console.log(cama);
   console.log(cama.nome);
   console.log(`${cama.nome}: tier ${cama.tier}, com ${cama.votos} votos.`);
   ```

3. Guarda os dois ficheiros e recarrega a página. O que deves ver na consola: primeiro o objeto, com as quatro propriedades; depois `Cama`; e por fim `Cama: tier S, com 9 votos.`. Os quatro dados andam juntos num só valor, e com um só nome chegas a todos.

4. Antes de experimentares, prevê: o que mostra `cama.cor`, se o objeto não tem essa propriedade? Escreve `cama.cor` na consola e carrega em Enter. O que deves ver: `undefined`. Uma propriedade que não existe não dá erro, mas dá "não definido".

### Paragem 1

O `quadro.js` está ligado à página, e a consola mostra o objeto da cama e as propriedades dele.

## Fase 2: Uma lista guarda vários objetos

O quadro começa com seis coisas, que passam a viver numa lista de objetos. Rever: [Uma lista guarda vários objetos](../07-listas-e-eventos.md#uma-lista-guarda-vários-objetos).

1. Em `quadro.js`, substitui a linha do `const cama` e as três linhas do `console.log` por:

   ```js
   // As coisas do quadro: uma lista de objetos, um por coisa.
   const coisas = [
     { nome: "Cama", tipo: "bloco", tier: "S", votos: 9, imagem: "imagens/cama.svg" },
     { nome: "Tocha", tipo: "bloco", tier: "S", votos: 8, imagem: "imagens/tocha.svg" },
     { nome: "Picareta", tipo: "ferramenta", tier: "A", votos: 7, imagem: "imagens/picareta.svg" },
     { nome: "Pão", tipo: "comida", tier: "B", votos: 6, imagem: "imagens/pao.svg" },
     { nome: "Espada", tipo: "combate", tier: "C", votos: 4, imagem: "imagens/espada.svg" },
     { nome: "Barco", tipo: "ferramenta", tier: "D", votos: 1, imagem: "imagens/barco.svg" }
   ];

   console.log(coisas.length);
   console.log(coisas[1].nome);
   ```

   Cada objeto guarda também a `imagem`, o caminho do desenho, na pasta `imagens`. O tier foi escolhido à mão, e não sai dos votos.

2. Guarda e recarrega. O que deves ver: `6` e depois `Tocha`. O índice 1 é o segundo objeto da lista, porque o índice começa em 0, como em Python.

3. Prevê: o que mostram `coisas[coisas.length - 1].nome` e `coisas[6]`? Escreve-os na consola, um de cada vez. O que deves ver: `Barco` e `undefined`. O `length` é 6, e os índices vão do 0 ao 5.

### Paragem 2

As seis coisas estão numa lista, e a consola mostra o tamanho dela e o nome da segunda.

## Fase 3: O `createElement` cria um elemento novo

Desenhas o primeiro cartão, o da cama, na linha do S. Rever: [O createElement cria um elemento novo](../07-listas-e-eventos.md#o-createelement-cria-um-elemento-novo).

1. Em `quadro.js`, apaga as duas linhas do `console.log`. No fim do ficheiro, acrescenta:

   ```js
   // Um cartão, para a primeira coisa da lista.
   const primeira = coisas[0];
   const cartao = document.createElement("li");

   const nome = document.createElement("h3");
   nome.textContent = primeira.nome;
   cartao.append(nome);

   const desenho = document.createElement("img");
   desenho.src = primeira.imagem;
   desenho.alt = "";
   cartao.append(desenho);
   ```

   Guarda e recarrega. O que deves ver: nada mudou na página, e a consola não mostra erros. O cartão já existe, mas ainda ninguém o pôs na página.

2. No fim do ficheiro, acrescenta as duas linhas que o põem na linha do S:

   ```js

   const linha = document.querySelector("#tier-S");
   linha.append(cartao);
   ```

   Guarda e recarrega. O que deves ver: na linha do S, um cartão com o nome "Cama", numa faixa cinzenta, e o desenho por baixo. No separador Elements, dentro do `<ul id="tier-S">`, aparece um `<li>`. No VS Code, o `index.html` continua com a lista vazia: o cartão existe só no DOM.

3. O cartão fica com o tipo e os votos. Antes da linha `const linha = document.querySelector("#tier-S");`, acrescenta:

   ```js
   const dados = document.createElement("p");
   dados.textContent = `Tipo: ${primeira.tipo}. Votos: ${primeira.votos}.`;
   cartao.append(dados);
   ```

   Guarda e recarrega. O que deves ver: por baixo do desenho, "Tipo: bloco. Votos: 9.".

### Paragem 3

A página tem um cartão, criado pelo script a partir do primeiro objeto da lista.

## Fase 4: Uma função desenha a lista toda

Duas funções passam a desenhar o quadro inteiro. Uma cria o cartão de uma coisa, e a outra percorre a lista com o `for...of`. Rever: [O for...of percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista) e [Uma função desenha a lista toda](../07-listas-e-eventos.md#uma-função-desenha-a-lista-toda).

1. Experimenta primeiro o ciclo, na consola. Escreve esta linha e carrega em Enter:

   ```js
   for (const coisa of coisas) { console.log(`#tier-${coisa.tier}`); }
   ```

   O que deves ver: `#tier-S`, `#tier-A`, `#tier-B`, `#tier-C` e `#tier-D`. O `#tier-S` sai duas vezes, e a consola pode juntá-las numa linha, com um 2 ao lado. São os seletores das linhas do quadro, um por coisa, tirados dos dados. No fim, a consola pode escrever também `undefined`: é a resposta dela a uma instrução que não devolve nada, e não um erro.

2. Em `quadro.js`, apaga todo o bloco do primeiro cartão, desde o comentário `// Um cartão, para a primeira coisa da lista.` até à linha `linha.append(cartao);`. No lugar dele, escreve a lista dos tiers e a função que cria um cartão. É o código da fase 3, com `coisa` no lugar de `primeira`:

   ```js
   // Os tiers, do melhor para o pior. Cada um tem uma lista na página, com o id
   // "tier-S", "tier-A" e assim por diante.
   const tiers = ["S", "A", "B", "C", "D"];

   /**
    * Cria o cartão de uma coisa, com o nome, o desenho, o tipo e os votos.
    * Não põe o cartão na página: devolve-o.
    * @param {object} coisa um dos objetos da lista coisas
    * @returns {HTMLElement} o li do cartão
    */
   function criarCartao(coisa) {
     const cartao = document.createElement("li");

     const nome = document.createElement("h3");
     nome.textContent = coisa.nome;
     cartao.append(nome);

     const desenho = document.createElement("img");
     desenho.src = coisa.imagem;
     desenho.alt = "";
     cartao.append(desenho);

     const dados = document.createElement("p");
     dados.textContent = `Tipo: ${coisa.tipo}. Votos: ${coisa.votos}.`;
     cartao.append(dados);

     return cartao;
   }
   ```

3. No fim do ficheiro, acrescenta a função que desenha o quadro e a linha que a chama:

   ```js
   /**
    * Desenha no quadro um cartão por coisa da lista recebida, na linha do tier
    * dela. Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
    * @param {object[]} lista as coisas a mostrar
    */
   function desenharQuadro(lista) {
     for (const tier of tiers) {
       document.querySelector(`#tier-${tier}`).textContent = "";
     }

     for (const coisa of lista) {
       const linha = document.querySelector(`#tier-${coisa.tier}`);
       linha.append(criarCartao(coisa));
     }
   }

   // Quando a página abre, desenha-se o quadro todo.
   desenharQuadro(coisas);
   ```

   O primeiro ciclo apaga as cinco linhas. O segundo põe cada cartão na linha do tier da coisa. Com `tier: "A"`, o seletor é `#tier-A`.

4. Guarda e recarrega. O que deves ver: os seis cartões, cada um na sua linha. A Cama e a Tocha estão no S, e o Barco está no D.

5. Acrescenta uma sétima coisa. Na lista `coisas`, põe uma vírgula a seguir ao objeto do Barco e, por baixo, este objeto:

   ```js
     { nome: "Escudo", tipo: "combate", tier: "B", votos: 5, imagem: "imagens/escudo.svg" }
   ```

   Guarda e recarrega. O que deves ver: o Escudo na linha do B, ao lado do Pão. Só mudaste os dados: o ciclo desenha os objetos que a lista tiver.

6. Experimenta a função com outra lista. Na consola, escreve `desenharQuadro([coisas[2]])` e carrega em Enter. O que deves ver: só a Picareta, no A. A função apagou os sete cartões e desenhou a lista que recebeu. Os parênteses retos de fora fazem essa lista, com um só objeto lá dentro. Recarrega a página, para voltares aos sete.

### Paragem 4

O quadro inteiro aparece na página, desenhado a partir da lista. O ficheiro `quadro.js` completo, como deve estar agora:

```js
// quadro.js: o comportamento da tier list completa.
// Guarda as coisas numa lista de objetos e desenha um cartão por coisa, na
// linha do tier dela. O campo de pesquisa filtra os cartões pelo nome, e o
// botão de cada cartão tira a coisa dele.

// As coisas do quadro: uma lista de objetos, um por coisa.
const coisas = [
  { nome: "Cama", tipo: "bloco", tier: "S", votos: 9, imagem: "imagens/cama.svg" },
  { nome: "Tocha", tipo: "bloco", tier: "S", votos: 8, imagem: "imagens/tocha.svg" },
  { nome: "Picareta", tipo: "ferramenta", tier: "A", votos: 7, imagem: "imagens/picareta.svg" },
  { nome: "Pão", tipo: "comida", tier: "B", votos: 6, imagem: "imagens/pao.svg" },
  { nome: "Espada", tipo: "combate", tier: "C", votos: 4, imagem: "imagens/espada.svg" },
  { nome: "Barco", tipo: "ferramenta", tier: "D", votos: 1, imagem: "imagens/barco.svg" },
  { nome: "Escudo", tipo: "combate", tier: "B", votos: 5, imagem: "imagens/escudo.svg" }
];

// Os tiers, do melhor para o pior. Cada um tem uma lista na página, com o id
// "tier-S", "tier-A" e assim por diante.
const tiers = ["S", "A", "B", "C", "D"];

/**
 * Cria o cartão de uma coisa, com o nome, o desenho, o tipo e os votos.
 * Não põe o cartão na página: devolve-o.
 * @param {object} coisa um dos objetos da lista coisas
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(coisa) {
  const cartao = document.createElement("li");

  const nome = document.createElement("h3");
  nome.textContent = coisa.nome;
  cartao.append(nome);

  const desenho = document.createElement("img");
  desenho.src = coisa.imagem;
  desenho.alt = "";
  cartao.append(desenho);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${coisa.tipo}. Votos: ${coisa.votos}.`;
  cartao.append(dados);

  return cartao;
}

/**
 * Desenha no quadro um cartão por coisa da lista recebida, na linha do tier
 * dela. Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * @param {object[]} lista as coisas a mostrar
 */
function desenharQuadro(lista) {
  for (const tier of tiers) {
    document.querySelector(`#tier-${tier}`).textContent = "";
  }

  for (const coisa of lista) {
    const linha = document.querySelector(`#tier-${coisa.tier}`);
    linha.append(criarCartao(coisa));
  }
}

// Quando a página abre, desenha-se o quadro todo.
desenharQuadro(coisas);
```

O ficheiro tem os dados no topo, as duas funções no meio e a chamada que desenha o quadro no fim. As funções só correm quando a última linha as chama, e o `criarCartao` corre uma vez por coisa.

## Fase 5: O objeto do evento diz o que aconteceu

O campo de pesquisa passa a avisar o script sempre que o texto muda, e o script lê o texto no objeto do evento. Rever: [Um campo de texto tem sempre um rótulo](../07-listas-e-eventos.md#um-campo-de-texto-tem-sempre-um-rótulo) e [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

1. No `index.html`, procura o `label` e o `input` da pesquisa. O `for="pesquisa"` do `label` e o `id="pesquisa"` do campo têm o mesmo valor. No browser, carrega no texto "Procurar uma coisa pelo nome": o cursor vai para o campo.

2. Em `quadro.js`, a seguir à linha do `const tiers`, acrescenta o campo:

   ```js

   // Os elementos da página de que o script precisa.
   const campoPesquisa = document.querySelector("#pesquisa");
   ```

3. A seguir à função `desenharQuadro`, e antes do comentário `// Quando a página abre, desenha-se o quadro todo.`, acrescenta uma função que mostra na consola o que o evento traz:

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

5. Guarda, recarrega e escreve "ca" no campo. O que deves ver: por cada letra, duas linhas na consola. A primeira é o campo, `<input type="search" id="pesquisa">`, porque foi nele que o evento aconteceu. A segunda é o texto: primeiro `c`, depois `ca`.

6. Prevê: o que mostra a consola quando apagas o `a`? Carrega em Backspace. O que deves ver: o campo e `c`. Apagar também muda o texto, e o evento `input` acontece.

### Paragem 5

Cada mudança no campo chama a função, e o objeto do evento traz o campo e o texto dele.

## Fase 6: Procurar um texto dentro de outro

A função da consola passa a filtrar o quadro: desenha só as coisas cujo nome tem o texto do campo. Rever: [Procurar um texto dentro de outro](../07-listas-e-eventos.md#procurar-um-texto-dentro-de-outro).

1. Experimenta primeiro na consola. Escreve `"Cama".includes("ca")` e depois `"Cama".toLowerCase().includes("ca")`. O que deves ver: `false` e depois `true`. O `includes` distingue as maiúsculas, e por isso os dois textos passam primeiro a minúsculas.

2. Em `quadro.js`, substitui a função `mostrarTexto`, com o comentário de cima, por:

   ```js
   /**
    * Mostra só as coisas cujo nome tem o texto escrito no campo de pesquisa,
    * sem distinguir as maiúsculas das minúsculas.
    * @param {Event} evento o evento input; evento.target é o campo de pesquisa
    */
   function filtrar(evento) {
     const texto = evento.target.value.toLowerCase();
     const encontradas = [];

     for (const coisa of coisas) {
       if (coisa.nome.toLowerCase().includes(texto)) {
         encontradas.push(coisa);
       }
     }

     desenharQuadro(encontradas);
   }
   ```

3. A função mudou de nome. Substitui a última linha do ficheiro por:

   ```js
   // O campo chama o filtrar sempre que o texto muda.
   campoPesquisa.addEventListener("input", filtrar);
   ```

4. Guarda e recarrega. Escreve "ca" no campo. O que deves ver: só a Cama e a Picareta, cada uma na sua linha. Apaga tudo e escreve "TOC": só a Tocha. As maiúsculas não contam, mas os acentos contam: "pao" não encontra o Pão.

5. Com o "TOC" ainda no campo, prevê: quantas coisas tem a lista `coisas`? Escreve `coisas.length` na consola. O que deves ver: `7`. O filtro não tira nada: faz uma lista nova, `encontradas`, e desenha essa. Apaga o texto todo, e os sete cartões voltam.

### Paragem 6

O campo filtra o quadro pelo nome, com maiúsculas ou sem elas, e com o campo vazio aparecem todas as coisas.

## Fase 7: A lista vazia tem uma mensagem

Quando o filtro não encontra nada, a página mostra uma mensagem, em vez de um quadro em branco. Rever: [A lista vazia tem uma mensagem](../07-listas-e-eventos.md#a-lista-vazia-tem-uma-mensagem).

1. Escreve "xyz" no campo. O que deves ver: cinco linhas vazias, e nenhuma explicação. Quem usa a página não sabe se ela se estragou.

2. Em `quadro.js`, a seguir à linha do `const campoPesquisa`, acrescenta a mensagem:

   ```js
   const quadroVazio = document.querySelector("#quadro-vazio");
   ```

3. Na função `desenharQuadro`, a seguir ao segundo ciclo, e antes da chaveta que fecha a função, acrescenta:

   ```js

     if (lista.length === 0) {
       quadroVazio.classList.remove("escondido");
     }
   ```

4. Guarda, recarrega e escreve "xyz". O que deves ver: a frase "Nada para mostrar. Vais de mãos a abanar.". Antes de apagares o texto, prevê: o que acontece à frase? Apaga-o. O que deves ver: os sete cartões voltam, e a frase continua lá. O `if` mostra-a, e nenhuma linha a volta a esconder.

5. Falta o outro caminho. Troca o `if` por este, com o `else`:

   ```js

     if (lista.length === 0) {
       quadroVazio.classList.remove("escondido");
     } else {
       quadroVazio.classList.add("escondido");
     }
   ```

   No comentário de cima da função, a seguir à linha que acaba em `para não ficarem repetidos.`, acrescenta a linha ` * Se a lista vier vazia, mostra a mensagem.`.

6. Guarda, recarrega e repete: escreve "xyz" e apaga. O que deves ver: a frase aparece e desaparece.

### Paragem 7

A página mostra a mensagem quando o filtro não encontra nada, e esconde-a quando encontra.

## Fase 8: O botão de cada cartão sabe qual é o seu

Cada cartão ganha um botão "Tirar". Todos os botões chamam a mesma função, e cada um guarda o nome da sua coisa, para a função saber de qual se trata. Rever: [O botão de cada cartão sabe qual é o seu](../07-listas-e-eventos.md#o-botão-de-cada-cartão-sabe-qual-é-o-seu).

1. Na função `criarCartao`, a seguir à linha `cartao.append(dados);`, e antes do `return cartao;`, acrescenta o botão:

   ```js

     // O botão guarda o nome da coisa no atributo data-nome. No clique, a função
     // tirar lê-o, para saber de que coisa é o botão.
     const botao = document.createElement("button");
     botao.textContent = "Tirar";
     botao.dataset.nome = coisa.nome;
     botao.addEventListener("click", tirar);
     cartao.append(botao);
   ```

   O botão guarda o nome, e não a posição na lista. Com uma pesquisa escrita, o primeiro cartão da página pode ser a quinta coisa da lista, mas o nome é o mesmo nos dois sítios.

   No comentário de cima da função, troca a linha que começa por `* Cria` e a que começa por `* Não põe` por estas:

   ```js
    * Cria o cartão de uma coisa, com o nome, o desenho, o tipo, os votos e o
    * botão "Tirar". Não põe o cartão na página: devolve-o.
   ```

2. A seguir à função `filtrar`, e antes do comentário `// Quando a página abre, desenha-se o quadro todo.`, acrescenta a primeira versão da função `tirar`. Por agora, só mostra o nome que o botão guarda:

   ```js
   /**
    * Escreve na consola o nome da coisa do botão carregado.
    * @param {Event} evento o clique; evento.target é o botão "Tirar" carregado
    */
   function tirar(evento) {
     console.log(evento.target.dataset.nome);
   }
   ```

3. Guarda e recarrega. Carrega no "Tirar" da Tocha e depois no do Barco. O que deves ver: `Tocha` e `Barco` na consola. No separador Elements, abre um `<li>`: o botão aparece como `<button data-nome="Tocha">Tirar</button>`.

4. O cartão também pode guardar um dado. Na função `criarCartao`, a seguir à linha `const cartao = document.createElement("li");`, acrescenta:

   ```js
     // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor.
     cartao.dataset.tipo = coisa.tipo;
   ```

   Guarda e recarrega. O que deves ver: a faixa do nome com a cor do tipo. É castanha nos blocos, azul nas ferramentas, verde na comida e vermelha no combate. O script não pinta nada. O `estilos.css` de partida já tem uma regra para cada tipo, como a `.linha [data-tipo="bloco"] h3`, que só apanha os cartões com o atributo. Rever: [O seletor de atributo escolhe pelo valor de um atributo](../05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### Paragem 8

Cada botão guarda o nome da sua coisa, e a função `tirar` lê-o no clique. Cada cartão guarda o tipo, que lhe dá a cor da faixa.

## Fase 9: Os dados mudam primeiro, e a página desenha-se a partir deles

O "Tirar" passa a mudar a lista. A página desenha-se a partir dela e do texto do campo, depois de escrever e depois de tirar. Rever: [Os dados mudam primeiro, e a página desenha-se a partir deles](../07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles).

1. A função `tirar` passa a tirar mesmo a coisa: faz uma lista nova, sem ela, e põe-na no lugar da antiga. Substitui a função `tirar`, com o comentário de cima, por:

   ```js
   /**
    * Tira a coisa do botão carregado: põe em coisas uma lista nova, sem ela, e
    * desenha a página outra vez a partir dos dados.
    * @param {Event} evento o clique; evento.target é o botão "Tirar" carregado
    */
   function tirar(evento) {
     const nomeATirar = evento.target.dataset.nome;
     const novasCoisas = [];

     for (const coisa of coisas) {
       if (coisa.nome !== nomeATirar) {
         novasCoisas.push(coisa);
       }
     }

     coisas = novasCoisas;
     desenharQuadro(coisas);
   }
   ```

2. Antes de carregares, prevê: o que acontece ao clicar em "Tirar", com a lista num `const`? Guarda, recarrega e tira a Tocha. O que deves ver: o cartão continua na página, e a consola mostra `Uncaught TypeError: Assignment to constant variable.`. A linha `coisas = novasCoisas;` põe outra lista no nome, e um `const` não pode receber outro valor.

3. No topo do ficheiro, substitui o comentário e a linha `const coisas = [` por:

   ```js
   // As coisas do quadro: uma lista de objetos, um por coisa. É let, e não const,
   // porque tirar uma coisa põe neste nome uma lista nova, sem ela.
   let coisas = [
   ```

   Guarda, recarrega e tira a Tocha. O que deves ver: o cartão dela desaparece, e ficam os outros seis.

4. Recarrega a página e escreve "ca" no campo. Aparecem a Cama e a Picareta. Antes de carregares, prevê: o que fica na página se tirares a Cama? Tira-a. O que deves ver: a Picareta, mas também a Tocha, o Pão, a Espada, o Barco e o Escudo, que não têm "ca" no nome. A função `tirar` desenha a lista toda, sem o filtro, e a página deixou de concordar com o campo.

5. O filtro tem de ser o mesmo nos dois casos. Substitui a função `filtrar`, com o comentário de cima, por esta. Lê o texto do próprio campo, e não do `evento.target`, porque num clique em "Tirar" o `evento.target` é o botão:

   ```js
   /**
    * Desenha só as coisas cujo nome tem o texto do campo de pesquisa, sem
    * distinguir as maiúsculas das minúsculas. É chamada quando se escreve no
    * campo e depois de tirar uma coisa.
    */
   function atualizar() {
     const texto = campoPesquisa.value.toLowerCase();
     const encontradas = [];

     for (const coisa of coisas) {
       if (coisa.nome.toLowerCase().includes(texto)) {
         encontradas.push(coisa);
       }
     }

     desenharQuadro(encontradas);
   }
   ```

6. Na função `tirar`, troca a última linha, `desenharQuadro(coisas);`, por `atualizar();`. No fim do ficheiro, troca o comentário e a linha do `addEventListener` por:

   ```js
   // O campo chama o atualizar sempre que o texto muda.
   campoPesquisa.addEventListener("input", atualizar);
   ```

7. Guarda, recarrega, escreve "ca" e tira a Cama. O que deves ver: só a Picareta. Tira-a também: aparece a mensagem, porque já nenhuma coisa tem "ca" no nome. Apaga o texto do campo: aparecem as outras cinco, e as duas que tiraste não voltam.

### Paragem 9

A página concorda sempre com os dados e com o campo: depois de escrever e depois de tirar. O ficheiro `quadro.js` completo, para conferires o teu:

```js
// quadro.js: o comportamento da tier list completa.
// Guarda as coisas numa lista de objetos e desenha um cartão por coisa, na
// linha do tier dela. O campo de pesquisa filtra os cartões pelo nome, e o
// botão de cada cartão tira a coisa dele.

// As coisas do quadro: uma lista de objetos, um por coisa. É let, e não const,
// porque tirar uma coisa põe neste nome uma lista nova, sem ela.
let coisas = [
  { nome: "Cama", tipo: "bloco", tier: "S", votos: 9, imagem: "imagens/cama.svg" },
  { nome: "Tocha", tipo: "bloco", tier: "S", votos: 8, imagem: "imagens/tocha.svg" },
  { nome: "Picareta", tipo: "ferramenta", tier: "A", votos: 7, imagem: "imagens/picareta.svg" },
  { nome: "Pão", tipo: "comida", tier: "B", votos: 6, imagem: "imagens/pao.svg" },
  { nome: "Espada", tipo: "combate", tier: "C", votos: 4, imagem: "imagens/espada.svg" },
  { nome: "Barco", tipo: "ferramenta", tier: "D", votos: 1, imagem: "imagens/barco.svg" },
  { nome: "Escudo", tipo: "combate", tier: "B", votos: 5, imagem: "imagens/escudo.svg" }
];

// Os tiers, do melhor para o pior. Cada um tem uma lista na página, com o id
// "tier-S", "tier-A" e assim por diante.
const tiers = ["S", "A", "B", "C", "D"];

// Os elementos da página de que o script precisa.
const campoPesquisa = document.querySelector("#pesquisa");
const quadroVazio = document.querySelector("#quadro-vazio");

/**
 * Cria o cartão de uma coisa, com o nome, o desenho, o tipo, os votos e o
 * botão "Tirar". Não põe o cartão na página: devolve-o.
 * @param {object} coisa um dos objetos da lista coisas
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(coisa) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor.
  cartao.dataset.tipo = coisa.tipo;

  const nome = document.createElement("h3");
  nome.textContent = coisa.nome;
  cartao.append(nome);

  const desenho = document.createElement("img");
  desenho.src = coisa.imagem;
  desenho.alt = "";
  cartao.append(desenho);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${coisa.tipo}. Votos: ${coisa.votos}.`;
  cartao.append(dados);

  // O botão guarda o nome da coisa no atributo data-nome. No clique, a função
  // tirar lê-o, para saber de que coisa é o botão.
  const botao = document.createElement("button");
  botao.textContent = "Tirar";
  botao.dataset.nome = coisa.nome;
  botao.addEventListener("click", tirar);
  cartao.append(botao);

  return cartao;
}

/**
 * Desenha no quadro um cartão por coisa da lista recebida, na linha do tier
 * dela. Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem.
 * @param {object[]} lista as coisas a mostrar
 */
function desenharQuadro(lista) {
  for (const tier of tiers) {
    document.querySelector(`#tier-${tier}`).textContent = "";
  }

  for (const coisa of lista) {
    const linha = document.querySelector(`#tier-${coisa.tier}`);
    linha.append(criarCartao(coisa));
  }

  if (lista.length === 0) {
    quadroVazio.classList.remove("escondido");
  } else {
    quadroVazio.classList.add("escondido");
  }
}

/**
 * Desenha só as coisas cujo nome tem o texto do campo de pesquisa, sem
 * distinguir as maiúsculas das minúsculas. É chamada quando se escreve no
 * campo e depois de tirar uma coisa.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontradas = [];

  for (const coisa of coisas) {
    if (coisa.nome.toLowerCase().includes(texto)) {
      encontradas.push(coisa);
    }
  }

  desenharQuadro(encontradas);
}

/**
 * Tira a coisa do botão carregado: põe em coisas uma lista nova, sem ela, e
 * desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão "Tirar" carregado
 */
function tirar(evento) {
  const nomeATirar = evento.target.dataset.nome;
  const novasCoisas = [];

  for (const coisa of coisas) {
    if (coisa.nome !== nomeATirar) {
      novasCoisas.push(coisa);
    }
  }

  coisas = novasCoisas;
  atualizar();
}

// Quando a página abre, desenha-se o quadro todo.
desenharQuadro(coisas);

// O campo chama o atualizar sempre que o texto muda.
campoPesquisa.addEventListener("input", atualizar);
```

Os dados estão no topo, e as funções seguem o caminho de uma mudança. Cria-se um cartão, desenha-se o quadro, escolhe-se o que se mostra e muda-se a lista. Qualquer mudança acaba no `atualizar`, que desenha a página a partir das coisas e do campo.

## Fase 10: Cada cartão pode ser diferente

A coleção do teu site passa a sair de uma lista de objetos, com a pesquisa pelo nome. Qualquer cartão pode ficar em destaque, e não só o primeiro. Rever: [Cada cartão pode ser diferente](../07-listas-e-eventos.md#cada-cartão-pode-ser-diferente).

1. No VS Code, passa para a pasta do teu site. No `index.html`, procura a primeira lista da classe `cartoes`. Para cada cartão dessa lista, escolhe um número de 1 a 10, como fizeste no destaque do laboratório 06.

2. No `site.js`, a seguir ao comentário do início, acrescenta a lista da coleção, com um objeto por cartão e os teus textos. No exemplo, três cartões do site da tier list, dos laboratórios anteriores:

   ```js

   // A coleção do site: uma lista de objetos, um por item, com o nome, a
   // descrição, a imagem e o valor de 1 a 10 que decide o destaque.
   const colecao = [
     { nome: "Cama", descricao: "Dormes, e a noite passa.", imagem: "imagens/cama.svg", valor: 9 },
     { nome: "Tocha", descricao: "Onde há luz, não nascem mobs hostis.", imagem: "imagens/tocha.svg", valor: 8 },
     { nome: "Espada", descricao: "Para quando já não dá para fugir.", imagem: "imagens/espada.svg", valor: 4 }
   ];
   ```

   Se os teus cartões não têm imagem, deixa de fora a propriedade `imagem` e, no passo 5, as seis linhas que a desenham. Se têm uma ligação, junta ao objeto uma propriedade para ela antes de apagares os cartões, e vê o `href` na [Parte 2 do guia](../07-listas-e-eventos.md#o-createelement-cria-um-elemento-novo).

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

4. No `site.js`, apaga a parte do destaque do laboratório 06: os dois comentários, a linha do `const valorDoPrimeiro`, a do `const primeiroCartao` e o `if`. O `if` vai passar para dentro do `criarCartao`, que corre uma vez por item, e cada cartão decide o seu destaque.

   Há dois comentários que falavam do primeiro cartão. No topo do `site.js`, a segunda linha passa a `// Desenha a coleção, com pesquisa e destaque, e mostra e esconde a curiosidade.`. No `estilos.css`, o comentário da regra do destaque também fala do primeiro cartão. A primeira frase dele passa a `O cartão em destaque: o site.js põe esta classe nos cartões com o valor 5 ou mais.`.

5. No fim do `site.js`, acrescenta os elementos e as duas funções do desenho:

   ```js

   // Os elementos da coleção e da pesquisa.
   const listaDaColecao = document.querySelector("#colecao");
   const semResultados = document.querySelector("#sem-resultados");
   const campoPesquisa = document.querySelector("#pesquisa");

   /**
    * Cria o cartão de um item da coleção, com a imagem, o nome e a descrição.
    * O cartão fica em destaque quando o valor do item chega a 5.
    * @param {object} item um dos objetos da lista colecao
    * @returns {HTMLElement} o li do cartão
    */
   function criarCartao(item) {
     const cartao = document.createElement("li");

     const imagem = document.createElement("img");
     imagem.src = item.imagem;
     imagem.alt = "";
     imagem.width = 64;
     imagem.height = 64;
     cartao.append(imagem);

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

   No `imagem.width` e no `imagem.height`, usa os números que as imagens tinham no HTML. No título, usa o nível que os teus cartões tinham, se não era o `h3`.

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

## Se alguma coisa falhar

1. Guardaste o ficheiro, e recarregaste a página depois de guardar?
2. A consola mostra algum erro a vermelho? O nome do ficheiro, à direita da mensagem, leva-te à linha.
3. A linha do `script` no `index.html` tem o nome certo do ficheiro, o `defer` e o `</script>`?
4. Falta-te um gesto, como abrir uma pasta ou criar um ficheiro no VS Code? O [laboratório 01](01-web-e-planeamento-laboratorio.md#preparar-o-projeto) mostra-os.

### O cartão mostra undefined

O nome de uma propriedade está escrito de forma diferente no objeto e no `criarCartao`, como `votos` num lado e `voto` no outro. Escreve `coisas[0]` na consola para veres os nomes das propriedades, e corrige o que estiver diferente.

### Cannot read properties of null (reading 'append')

O tier de uma coisa não tem linha na página. O `tier` do objeto tem de ser "S", "A", "B", "C" ou "D", com maiúscula, para o seletor encontrar a lista. O `tier-s` com minúscula, que também está no HTML, é a classe da cor da linha.

### evento is not defined

A função usa o `evento`, mas falta-lhe o parâmetro: escreve `function filtrar(evento) {`, com o `evento` entre os parênteses.

### Os cartões aparecem repetidos a cada letra

Falta o primeiro ciclo do `desenharQuadro`, o que apaga as cinco linhas. Sem ele, cada desenho acrescenta os cartões novos aos antigos.

### SyntaxError, numa linha da lista

A consola mostra `Uncaught SyntaxError: Unexpected token '{'`, ou `Unexpected identifier`, seguido do nome de uma propriedade. Falta uma vírgula entre dois objetos da lista, ou entre duas propriedades de um objeto. A consola indica a linha onde o erro se notou: a vírgula falta mesmo antes do que a mensagem diz.

### Assignment to constant variable, ao tirar

A lista das coisas ainda é um `const`. Faz o passo 3 da fase 9, que a passa a `let`.

### O Tirar não tira a coisa certa

Se nada sai, o `data-nome` do botão não é igual ao nome no objeto: confirma-o no separador Elements. Se fica só a coisa do botão, a comparação no `tirar` usa o `===` em vez do `!==`. Assim, a lista nova guarda a coisa a tirar, em vez de guardar todas as outras.

## Desafios

1. Por cima do quadro, mostra quantas coisas estão à vista, como "À vista: 2 de 7.". O texto muda quando se escreve no campo e quando se tira uma coisa.
2. Cada cartão ganha um botão "Votar", que soma um voto à coisa dele. Os votos mudam no objeto, e a página desenha-se a partir dos dados. Quando uma coisa chega aos 10 votos, passa para a linha do S.

## Antes de terminares

- [ ] O quadro desenha as sete coisas a partir da lista, cada uma na linha do seu tier.
- [ ] Cada cartão tem o nome, o tipo, os votos e o botão "Tirar".
- [ ] O campo filtra os cartões pelo nome, com maiúsculas ou sem elas, e com o campo vazio aparecem todos.
- [ ] A mensagem aparece quando não há nada para mostrar, e desaparece quando há.
- [ ] O "Tirar" tira a coisa certa, também com um texto escrito no campo, e a página continua a concordar com o campo.
- [ ] O teu site desenha a coleção a partir de uma lista, com a pesquisa e o destaque em cada cartão, testados com os três casos.
- [ ] Nem a página do quadro nem o site mostram erros na consola.

![Rodapé](../../imagens/rodape.png)
