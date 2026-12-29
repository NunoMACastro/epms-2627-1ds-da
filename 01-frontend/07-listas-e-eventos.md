![Cabeçalho](../imagens/cabecalho.png)

# Listas e eventos

Neste guia, os itens da página deixam de estar escritos no HTML e passam a viver no script, numa lista. O script desenha um cartão por item, filtra os cartões pelo que escreves num campo e tira um item quando carregas no botão dele. O exemplo é o Sobrevive à Noite, que ganha um campo para procurar um mob.

Usa o JavaScript do tema 06, sobretudo o `querySelector`, o `addEventListener` e o `classList`. Do Python de Fundamentos de Programação, usa as listas, o `for` e os dicionários. Rever: [O querySelector encontra um elemento](06-javascript-e-dom.md#o-queryselector-encontra-um-elemento), [O addEventListener liga um clique a uma função](06-javascript-e-dom.md#o-addeventlistener-liga-um-clique-a-uma-função) e [Mostrar e esconder é pôr e tirar uma classe](06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe). Para praticar: [laboratório](laboratorios/07-listas-e-eventos-laboratorio.md) e [ficha de exercícios](exercicios/07-listas-e-eventos-exercicios.md).

## Neste guia

1. [Parte 1: Os dados no script](#parte-1-os-dados-no-script)
2. [Parte 2: Desenhar os dados na página](#parte-2-desenhar-os-dados-na-página)
3. [Parte 3: Responder ao que se escreve](#parte-3-responder-ao-que-se-escreve)
4. [Parte 4: Mudar os dados](#parte-4-mudar-os-dados)
5. [Exemplo guiado: o Sobrevive à Noite com pesquisa](#exemplo-guiado-o-sobrevive-à-noite-com-pesquisa)

## Parte 1: Os dados no script

### Um objeto junta os dados de uma coisa

Um mob tem um nome, um tipo e um número de corações. Em nomes soltos, eram três: `nomeDoMob`, `tipoDoMob` e `coracoesDoMob`. Com sete mobs, eram vinte e um, e nada dizia quais andavam juntos.

Em Python, um dicionário juntava-os. Em JavaScript, quem os junta é um **objeto**, também entre chavetas, com pares separados por vírgulas:

```python
mob = {"nome": "Creeper", "tipo": "hostil", "coracoes": 10}
print(mob["nome"])
```

```js
const mob = { nome: "Creeper", tipo: "hostil", coracoes: 10 };
console.log(mob.nome);
console.log(`${mob.nome}: mob ${mob.tipo}, com ${mob.coracoes} corações.`);
```

As duas primeiras escrevem `Creeper`, e a última escreve `Creeper: mob hostil, com 10 corações.`. No objeto, o nome de cada par vai sem aspas e chama-se propriedade, como o `textContent` era uma propriedade de um elemento. Lê-se com o nome do objeto, um ponto e o nome da propriedade. E muda-se como o `textContent`: `mob.coracoes = 9;` põe lá outro valor, mesmo com o objeto num `const`.

Há outra diferença. Em Python, `mob["idade"]` parava o programa com um `KeyError`. Em JavaScript, `mob.idade` não dá erro: dá `undefined`, que quer dizer "não definido". Um nome mal escrito passa assim despercebido, e só se nota quando a página mostra `undefined`.

### Uma lista guarda vários objetos

Em Python, os dados de várias coisas iam para uma lista de dicionários. Em JavaScript, vão para uma lista de objetos, um por coisa. Escreve-se da mesma forma, entre parênteses retos. Em inglês chama-se *array*, e é esse o nome que vais encontrar na documentação.

```js
const mobs = [
  { nome: "Creeper", tipo: "hostil", coracoes: 10 },
  { nome: "Enderman", tipo: "neutro", coracoes: 20 },
  { nome: "Warden", tipo: "hostil", coracoes: 250 }
];

console.log(mobs.length);
console.log(mobs[1].nome);
console.log(mobs[3]);
```

A consola mostra `3`, depois `Enderman` e depois `undefined`. O resto já conheces, com outra escrita:

| Em Python | Em JavaScript |
| --- | --- |
| `len(mobs)` | `mobs.length` |
| `mobs[0]` | `mobs[0]` |
| `mobs.append(novo)` | `mobs.push(novo)` |

O índice começa em 0 nas duas linguagens, e `mobs[1].nome` é o nome do segundo mob. A lista tem os índices 0, 1 e 2. Um índice que não existe, como o 3, parava o programa em Python e aqui dá `undefined`.

### O `for...of` percorre a lista

O `for` do Python tem um igual em JavaScript, o `for...of`:

```python
for mob in mobs:
    print(mob["nome"])
```

```js
for (const mob of mobs) {
  console.log(mob.nome);
}
```

As duas escrevem os três nomes, pela ordem da lista. A palavra é `of`, e não `in`. Em cada volta nasce um `mob` novo, com o objeto seguinte, e por isso pode ser um `const`:

| Volta | `mob` | A consola mostra |
| --- | --- | --- |
| 1.ª | o objeto do índice 0 | `Creeper` |
| 2.ª | o objeto do índice 1 | `Enderman` |
| 3.ª | o objeto do índice 2 | `Warden` |

O erro típico é escrever `in`, como em Python. O JavaScript também tem um `for...in`, que não dá erro, mas dá as posições, `"0"`, `"1"` e `"2"`, em vez dos objetos. Um `mob.nome` passa então a ser `undefined`.

## Parte 2: Desenhar os dados na página

### O `createElement` cria um elemento novo

Os mobs estão no script, e a página ainda não os mostra. É preciso criar um cartão para cada um.

O `document.createElement` cria um elemento novo, que ainda não está na página. Depois de lhe dares o texto, o `append` põe-no dentro de outro elemento, no fim:

```html
<ul id="mobs" class="cartoes"></ul>
```

```js
const listaDeMobs = document.querySelector("#mobs");

const cartao = document.createElement("li");
cartao.textContent = "Creeper";
listaDeMobs.append(cartao);
```

Linha a linha, o elemento existe antes de se ver:

| Depois da linha | O `cartao` | A lista na página |
| --- | --- | --- |
| `createElement("li")` | `<li></li>` | vazia |
| `cartao.textContent = "Creeper"` | `<li>Creeper</li>` | vazia |
| `listaDeMobs.append(cartao)` | `<li>Creeper</li>` | com um cartão |

Quem começa esquece muitas vezes a última linha. O cartão fica criado e ninguém o vê, e a consola não diz nada. No separador Elements, um elemento só aparece depois do `append`. O ficheiro HTML continua com a lista vazia, porque o script só muda o DOM.

Um cartão com mais do que um texto constrói-se por partes. Cria-se cada elemento, preenche-se e põe-se dentro do cartão, pela ordem em que deve aparecer:

```js
const cartao = document.createElement("li");

const desenho = document.createElement("img");
desenho.src = "imagens/la.svg";
desenho.alt = "";
cartao.append(desenho);

const nome = document.createElement("h2");
nome.textContent = "Ovelha";
cartao.append(nome);

const ligacao = document.createElement("a");
ligacao.href = "primeira-noite.html";
ligacao.textContent = "Como se faz a cama";
cartao.append(ligacao);

listaDeMobs.append(cartao);
```

O cartão mostra o desenho da lã, o nome e uma ligação. O `src`, o `alt` e o `href` são os atributos que já conheces do HTML. Num elemento criado pelo script, escrevem-se como propriedades, com o mesmo nome.

O `append` também aceita um texto simples: `cartao.append("Ovelha")` põe-no no cartão, sem um elemento à volta. Como no tema 06, o texto entra sempre pelo `textContent` ou pelo `append`, que o mostram tal como está, sem o ler como HTML.

### Uma função desenha a lista toda

Para sete mobs, o código do cartão repetia-se sete vezes. O que se repete fica numa função, e o `for...of` chama-a para cada mob.

Desenhar uma lista faz-se com duas funções. A primeira cria o cartão de um mob e devolve-o com o `return`. A segunda apaga os cartões que a página tinha e põe lá um cartão novo por mob:

```js
/**
 * Cria o cartão de um mob, sem o pôr na página.
 * @param {object} mob um objeto com o nome e os corações
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(mob) {
  const cartao = document.createElement("li");
  cartao.textContent = `${mob.nome}, ${mob.coracoes} corações`;
  return cartao;
}

/**
 * Desenha na página um cartão por mob da lista recebida.
 * @param {object[]} lista os mobs a mostrar
 */
function desenharMobs(lista) {
  // Apaga os cartões que lá estavam, para não ficarem repetidos.
  listaDeMobs.textContent = "";

  for (const mob of lista) {
    listaDeMobs.append(criarCartao(mob));
  }
}

desenharMobs(mobs);
```

A página mostra os três cartões da Parte 1, pela ordem da lista. Em cada volta, a segunda função chama a primeira:

| Passo | O `mob` | Os cartões na página |
| --- | --- | --- |
| `textContent = ""` | ainda não existe | nenhum |
| 1.ª volta | Creeper | Creeper |
| 2.ª volta | Enderman | Creeper e Enderman |
| 3.ª volta | Warden | Creeper, Enderman e Warden |

```mermaid
flowchart LR
    dados["A lista de objetos, no script"] --> desenhar["desenharMobs(lista)"]
    desenhar --> apagar["Apaga os cartões antigos"]
    apagar --> ciclo["Um criarCartao por objeto"]
    ciclo --> pagina["Os cartões na página"]
```

O esquema mostra o caminho dos dados até à página. A lista é a fonte, e a página mostra o que a lista tem. Para mudar a página, desenha-se outra vez a partir da lista.

É por isso que a função começa por apagar. O `textContent = ""` tira tudo o que o elemento tinha lá dentro, também os outros elementos. Sem essa linha, a primeira vez corre bem, e a segunda já não:

| Chamada | Com o `textContent = ""` | Sem ele |
| --- | --- | --- |
| `desenharMobs(mobs)` | 3 cartões | 3 cartões |
| `desenharMobs(mobs)` outra vez | 3 cartões | 6 cartões |
| `desenharMobs([])`, com uma lista vazia | nenhum cartão | 6 cartões |

### Cada cartão pode ser diferente

A maioria dos mobs larga alguma coisa quando morre. O Lobo não larga nada, e o cartão dele deve dizê-lo.

O `criarCartao` corre uma vez por mob, e por isso pode decidir, com um `if`, o que cada cartão leva. A decisão vem dos dados. Cada objeto tem a propriedade `larga`, que é um texto vazio, `""`, quando o mob não larga nada:

```js
const dados = document.createElement("p");
if (mob.larga === "") {
  dados.textContent = "Não larga nada.";
} else {
  dados.textContent = `Larga ${mob.larga}.`;
}
cartao.append(dados);
```

| Mob | `mob.larga` | A condição | O cartão diz |
| --- | --- | --- | --- |
| Creeper | `"pólvora"` | `false` | Larga pólvora. |
| Lobo | `""` | `true` | Não larga nada. |

A mesma função faz cartões diferentes, conforme os dados de cada objeto. O `if` tem de estar dentro do `criarCartao`. Fora dele, ainda não há um `mob` a quem perguntar.

## Parte 3: Responder ao que se escreve

### Um campo de texto tem sempre um rótulo

A pesquisa precisa de um sítio onde se escreve. No HTML, um campo de texto é o elemento `input`, e o tipo `search` diz que é para pesquisar. Um campo nunca anda sozinho: o elemento `label` diz o que se escreve nele.

```html
<label for="pesquisa">Procurar um mob pelo nome</label>
<input type="search" id="pesquisa">
```

O **rótulo** é o texto do `label`. O `for` do `label` tem o mesmo valor que o `id` do campo, e é isso que os liga. Carregar no rótulo põe o cursor no campo, e o leitor de ecrã diz o rótulo quando o foco chega ao campo. Sem o `label`, quem ouve a página só sabe que há um campo, e não para que serve.

O erro típico é o `for` e o `id` ficarem diferentes. A página parece igual, e a consola não avisa. Para confirmares, carrega no rótulo: se o cursor não for para o campo, não estão ligados.

### O objeto do evento diz o que aconteceu

O `addEventListener` do tema 06 chamava uma função num clique. Num campo, o evento `input` chama a função sempre que o texto muda, letra a letra. Mas a função precisa de saber o que foi escrito.

Quando o browser chama a função de um evento, dá-lhe um valor com o que aconteceu: o **objeto do evento**. A função recebe-o se tiver um parâmetro, que nas aulas se chama `evento`. A propriedade `evento.target` é o elemento onde o evento aconteceu. Num campo, o `value` desse elemento é o texto que lá está:

```js
const campoPesquisa = document.querySelector("#pesquisa");

/**
 * Escreve na consola o texto do campo, sempre que ele muda.
 * @param {Event} evento o evento input; evento.target é o campo
 */
function mostrarTexto(evento) {
  console.log(evento.target.value);
}

campoPesquisa.addEventListener("input", mostrarTexto);
```

Cada tecla que muda o texto é um evento, e o `value` tem sempre o texto todo:

| O que fazes | O campo | A consola mostra |
| --- | --- | --- |
| Escreves `e` | e | `e` |
| Escreves `n` | en | `en` |
| Escreves `d` | end | `end` |
| Apagas o `d` | en | `en` |

O caminho é o do clique, com uma peça a mais, o objeto que o browser entrega:

```mermaid
flowchart LR
    tecla["Escreves uma letra no campo"] --> browser["O browser cria o objeto do evento"]
    browser --> funcao["mostrarTexto(evento)"]
    funcao --> target["evento.target: o campo"]
    target --> valor["evento.target.value: o texto"]
```

Não és tu que chamas a função, e por isso não és tu que lhe dás o valor. Se a função usar o `evento` sem o ter entre os parênteses, a consola diz `evento is not defined`.

O evento escolhe-se pelo elemento:

| Evento | Acontece quando | O que a função lê |
| --- | --- | --- |
| `click` | Se carrega num botão, com o rato ou com o teclado | Com vários botões iguais, o `evento.target`, para saber qual foi |
| `input` | O texto de um campo muda, letra a letra | `evento.target.value`, o texto do campo |
| `change` | Se marca ou desmarca uma caixa de seleção, `<input type="checkbox">` | `evento.target.checked`, que dá `true` se a caixa ficou marcada |

Numa caixa, lê-se sempre o `checked`. O `value` dela é o texto `"on"`, esteja marcada ou não.

Uma caixa de seleção também tem um rótulo. Com o `change`, a função lê se ela ficou marcada:

```html
<input type="checkbox" id="so-hostis">
<label for="so-hostis">Mostrar só os hostis</label>
```

```js
const caixaSoHostis = document.querySelector("#so-hostis");

/**
 * Escreve na consola se a caixa ficou marcada, sempre que ela muda.
 * @param {Event} evento o evento change; evento.target é a caixa
 */
function mostrarEstado(evento) {
  console.log(evento.target.checked);
}

caixaSoHostis.addEventListener("change", mostrarEstado);
```

Ao marcar a caixa, a consola mostra `true`; ao desmarcar, `false`. A barra de espaços também a marca e desmarca, com o foco nela.

### Procurar um texto dentro de outro

Com o texto do campo, a pesquisa tem de escolher os mobs cujo nome o contém. Quem escreve "en" quer ver o Enderman, com maiúscula no nome.

Duas operações dos textos resolvem isto. O `toLowerCase()` devolve o mesmo texto com todas as letras em minúscula, como o `lower()` do Python. O `includes()` diz se um texto contém outro, com `true` ou `false`, como o `in`:

```js
const nome = "Enderman";
console.log(nome.includes("en"));
console.log(nome.toLowerCase().includes("en"));
```

A consola mostra `false` e depois `true`. O `includes` distingue as maiúsculas das minúsculas, e "En" não é "en". Passando os dois textos para minúsculas, a comparação deixa de depender delas. Os acentos continuam a contar: "pao" não está em "pão".

Para filtrar, faz-se uma lista nova com os mobs que passam na condição, como em Python, com uma lista vazia e o `append`:

```js
const texto = "en";
const encontrados = [];

for (const mob of mobs) {
  if (mob.nome.toLowerCase().includes(texto)) {
    encontrados.push(mob);
  }
}

console.log(encontrados.length);
```

Com os três mobs da Parte 1, a consola mostra `2`:

| Volta | O nome, em minúsculas | Tem "en"? | `encontrados` fica com |
| --- | --- | --- | --- |
| 1.ª | `creeper` | `false` | nada |
| 2.ª | `enderman` | `true` | Enderman |
| 3.ª | `warden` | `true` | Enderman e Warden |

A lista `mobs` não muda. O filtro faz outra lista, com uma parte dos objetos, e é essa que se desenha.

Há três casos em que vale a pena pensar:

| O texto procurado | Os mobs que passam | Porquê |
| --- | --- | --- |
| `"en"` | Enderman e Warden | O texto pode estar no início, no meio ou no fim do nome |
| `""`, com o campo vazio | Todos | Um texto vazio está contido em qualquer texto |
| `"zzz"` | Nenhum | A lista `encontrados` fica vazia, com `length` 0 |

A lista `encontrados` foi criada com `const`, e mesmo assim o `push` acrescenta-lhe valores. O `const` impede que o nome passe a apontar para outra lista, mas não impede que a lista ganhe valores. É a mesma lista, com mais coisas lá dentro.

### A lista vazia tem uma mensagem

Se a pesquisa não encontrar nada, a lista da página fica vazia. Quem escreveu não sabe se a página se estragou ou se não há resultados.

No fim, a função que desenha confirma com o `length` se a lista que recebeu estava vazia. Depois mostra ou esconde uma mensagem, como o tema 06 fazia a um parágrafo:

```html
<p id="sem-resultados" class="escondido">Nenhum mob tem esse texto no nome.</p>
```

```js
const semResultados = document.querySelector("#sem-resultados");

// No fim da função que desenha:
if (lista.length === 0) {
  semResultados.classList.remove("escondido");
} else {
  semResultados.classList.add("escondido");
}
```

O erro típico é deixar o `else` de fora. Só se nota na segunda pesquisa:

| O que se procura | `lista.length` | A mensagem | Sem o `else` |
| --- | --- | --- | --- |
| `"zzz"` | 0 | À vista | À vista |
| Depois, `"en"` | 2 | Escondida | Continua à vista, por cima de dois cartões |

Uma lista testa-se sempre com três casos: com vários itens, com um só e vazia.

## Parte 4: Mudar os dados

### O botão de cada cartão sabe qual é o seu

Imagina uma página com o teu inventário do jogo, as coisas que levas contigo. Cada coisa tem um cartão com um botão "Largar". São vários botões iguais, e todos chamam a mesma função. No clique, a função tem de saber em que botão se carregou.

O `evento.target` responde a metade da pergunta: é o botão carregado. A outra metade guarda-se no próprio botão, quando o `criarCartao(coisa)` o cria, num **atributo de dados**. É um atributo do HTML que começa por `data-`, que o browser não usa e que existe para o script guardar informação:

```js
const botao = document.createElement("button");
botao.textContent = "Largar";
// Fica no HTML como data-nome="Tocha".
botao.dataset.nome = coisa.nome;
botao.addEventListener("click", largar);
cartao.append(botao);
```

```js
/**
 * Escreve na consola o nome da coisa do botão carregado.
 * @param {Event} evento o clique; evento.target é o botão carregado
 */
function largar(evento) {
  console.log(evento.target.dataset.nome);
}
```

O `dataset` é a propriedade com os atributos de dados do elemento: o `data-nome` do HTML lê-se como `dataset.nome` no JavaScript. Com um inventário de três coisas, os botões têm o mesmo texto e um atributo diferente:

| O botão, no separador Elements | Ao carregar, a consola mostra |
| --- | --- |
| `<button data-nome="Pão">Largar</button>` | `Pão` |
| `<button data-nome="Tocha">Largar</button>` | `Tocha` |
| `<button data-nome="Terra">Largar</button>` | `Terra` |

Apetece guardar a posição na lista, como em Python. O problema é que a posição muda. Com "to" escrito numa pesquisa, a Tocha é o primeiro cartão da página e continua a ser a segunda coisa do inventário. O nome é o mesmo nos dois sítios, desde que não haja duas coisas com o mesmo nome.

### Os dados mudam primeiro, e a página desenha-se a partir deles

Para largar a Tocha, parece que basta apagar o cartão dela da página. Mas o cartão é só o que se vê. A Tocha continuava na lista e voltava a aparecer na pesquisa seguinte, quando a página se desenhasse outra vez:

| O que se faz | A página, logo a seguir | A lista | Na pesquisa seguinte |
| --- | --- | --- | --- |
| Apagar só o cartão | Sem a Tocha | Ainda tem a Tocha | A Tocha volta |
| Mudar a lista e desenhar | Sem a Tocha | Sem a Tocha | Continua sem ela |

A regra é mudar primeiro os dados e depois desenhar a página a partir deles. Para tirar uma coisa, faz-se uma lista nova sem ela, como no filtro, e põe-se a lista nova no lugar da antiga. Por isso, a lista é um `let`, e não um `const`:

```js
let inventario = [
  { nome: "Pão", quantidade: 5 },
  { nome: "Tocha", quantidade: 32 },
  { nome: "Terra", quantidade: 64 }
];

/**
 * Larga a coisa do botão carregado: põe no inventário uma lista nova, sem
 * ela, e desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão carregado
 */
function largar(evento) {
  const nomeALargar = evento.target.dataset.nome;
  const novoInventario = [];

  for (const coisa of inventario) {
    if (coisa.nome !== nomeALargar) {
      novoInventario.push(coisa);
    }
  }

  inventario = novoInventario;
  atualizar();
}
```

Com um clique no "Largar" da Tocha, ficam as coisas que não são a Tocha:

| Volta | `coisa.nome` | É diferente de `"Tocha"`? | `novoInventario` fica com |
| --- | --- | --- | --- |
| 1.ª | `"Pão"` | `true` | Pão |
| 2.ª | `"Tocha"` | `false` | Pão |
| 3.ª | `"Terra"` | `true` | Pão e Terra |

A função `atualizar` desenha a página. Lê o texto do campo e desenha só as coisas que o têm no nome. Usa a `desenharInventario`, que faz para o inventário o que a `desenharMobs` faz para os mobs. No laboratório, constróis uma página assim, do princípio ao fim:

```js
/**
 * Desenha só as coisas do inventário cujo nome tem o texto do campo de pesquisa.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontradas = [];

  for (const coisa of inventario) {
    if (coisa.nome.toLowerCase().includes(texto)) {
      encontradas.push(coisa);
    }
  }

  desenharInventario(encontradas);
}
```

Há dois caminhos que mudam a página, e os dois acabam na mesma função:

```mermaid
flowchart LR
    escrever["Escrever no campo"] --> atualizar["atualizar()"]
    clique["Carregar em Largar"] --> largar["largar: o inventário muda"]
    largar --> atualizar
    atualizar --> desenhar["desenharInventario: os cartões que o campo pede"]
```

Se a `largar` desenhasse o inventário todo, sem o filtro, a página mostrava coisas que o campo não pede. Deixava de concordar com ele.

A `atualizar` lê o `campoPesquisa.value`, e não o `evento.target.value`. Quando é a `largar` que a chama, o evento é o clique, e o `evento.target` é o botão.

É o caminho de qualquer mudança: o evento chama a função, a função muda os dados, e a página desenha-se a partir dos dados novos.

## Exemplo guiado: o Sobrevive à Noite com pesquisa

A página inicial do Sobrevive à Noite passa a ter os mobs numa lista de objetos, no script, e desenha um cartão por mob. Um campo de pesquisa filtra os cartões pelo nome, enquanto se escreve, e uma mensagem avisa quando não há resultados. Os botões da noite e das dicas continuam. Os ficheiros completos estão na pasta [sobrevive-a-noite-com-pesquisa](../exemplos/frontend/sobrevive-a-noite-com-pesquisa/README.md) dos exemplos, que parte da versão [com JavaScript](../exemplos/frontend/sobrevive-a-noite-com-javascript/README.md).

### Passo 1: Os dados de cada mob

Antes do código, decide-se o que cada objeto guarda. É tudo o que muda de um cartão para outro:

| Propriedade | O que guarda | Exemplo |
| --- | --- | --- |
| `nome` | O nome do mob | `"Lobo"` |
| `tipo` | Hostil, neutro ou pacífico | `"neutro"` |
| `coracoes` | A vida, em número | `4` |
| `larga` | O que larga, ou `""` quando não larga nada | `""` |
| `desenho` | O caminho do desenho do que o mob larga | `"imagens/nada.svg"` |
| `dica` | A dica do cartão | `"Dá-lhe ossos até ele ficar contigo."` |

### Passo 2: O HTML e o CSS

No `index.html`, os seis cartões saem todos. No lugar deles entram o campo de pesquisa, a lista vazia e a mensagem:

```html
<p class="pesquisa">
  <label for="pesquisa">Procurar um mob pelo nome</label>
  <input type="search" id="pesquisa">
</p>

<ul id="mobs" class="cartoes"></ul>

<p id="sem-resultados" class="sem-resultados escondido">Nenhum mob tem esse texto no nome. Podes dormir descansado.</p>
```

O `estilos.css` ganha as regras do painel da pesquisa, da mensagem e da classe `escondido`, do tema 06. A moldura do foco, que era das ligações e dos botões, passa a valer também para o `input:focus-visible`. A grelha dos cartões fica igual, porque a lista tem a mesma classe. Se quiseres seguir os passos numa cópia da versão com JavaScript, traz primeiro da pasta com pesquisa o `estilos.css` e o desenho `imagens/carne.svg`.

### Passo 3: A lista dos mobs

No topo do `noite.js`, antes dos elementos, entra a lista, com o texto que os cartões tinham no HTML. Mostram-se aqui os dois primeiros, e os outros seguem a mesma forma:

```js
const mobs = [
  {
    nome: "Creeper",
    tipo: "hostil",
    coracoes: 10,
    larga: "pólvora",
    desenho: "imagens/polvora.svg",
    dica: "Quando o ouves silvar, já é tarde. Corre."
  },
  {
    nome: "Esqueleto",
    tipo: "hostil",
    coracoes: 10,
    larga: "ossos e flechas",
    desenho: "imagens/osso.svg",
    dica: "Acerta-te de longe. Põe um bloco à tua frente."
  },
```

Cada objeto ocupa várias linhas, uma por propriedade, para se ler bem. Os objetos separam-se por vírgulas, e a lista fecha com `];` depois do último.

Aos elementos que o script já encontrava juntam-se dois, o campo e a mensagem. A lista dos cartões passa a encontrar-se pelo `id` e a chamar-se `listaDeMobs`:

```js
const corpo = document.querySelector("body");
const aviso = document.querySelector("#aviso");
const campoPesquisa = document.querySelector("#pesquisa");
const listaDeMobs = document.querySelector("#mobs");
const semResultados = document.querySelector("#sem-resultados");
const botaoNoite = document.querySelector("#botao-noite");
const botaoDicas = document.querySelector("#botao-dicas");
```

### Passo 4: O cartão de um mob

A função `criarCartao` junta o que a Parte 2 mostrou. Cria o cartão que estava no HTML, por esta ordem: o desenho, o nome, os dados, os corações e a dica. A classe `casa` dá ao desenho o quadrado cinzento do canto. A frase dos dados passa a começar por "Mob", porque o tipo está em minúsculas nos dados.

```js
/**
 * Cria o cartão de um mob, sem o pôr na página.
 * @param {object} mob um dos objetos da lista mobs
 * @returns {HTMLElement} o li do cartão, pronto a acrescentar à lista da página
 */
function criarCartao(mob) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo. De noite, o CSS usa-o para marcar os hostis.
  cartao.dataset.tipo = mob.tipo;

  // O alt é vazio porque o texto do cartão diz o que o desenho mostra.
  const desenho = document.createElement("img");
  desenho.src = mob.desenho;
  desenho.alt = "";
  desenho.classList.add("casa");
  cartao.append(desenho);

  const nome = document.createElement("h2");
  nome.textContent = mob.nome;
  cartao.append(nome);

  // A frase muda conforme o mob larga alguma coisa ou não.
  const dados = document.createElement("p");
  if (mob.larga === "") {
    dados.textContent = `Mob ${mob.tipo}, ${mob.coracoes} corações. Não larga nada.`;
  } else {
    dados.textContent = `Mob ${mob.tipo}, ${mob.coracoes} corações. Larga ${mob.larga}.`;
  }
  cartao.append(dados);

  // Há um desenho dos corações para cada número: coracoes-4.svg, coracoes-10.svg...
  const vida = document.createElement("img");
  vida.src = `imagens/coracoes-${mob.coracoes}.svg`;
  vida.alt = "";
  cartao.append(vida);

  // A classe "dica" é a que o botão das dicas esconde.
  const dica = document.createElement("p");
  dica.textContent = mob.dica;
  dica.classList.add("dica");
  cartao.append(dica);

  return cartao;
}
```

O caminho do desenho dos corações é um texto como os outros, e por isso pode levar um valor lá dentro. Com 4 corações, fica `imagens/coracoes-4.svg`.

O `cartao.dataset.tipo` guarda o tipo num atributo de dados, como o nome nos botões do inventário. O CSS escolhe os cartões por ele, com o seletor de atributo do tema 05, e de noite os hostis ficam com a borda vermelha:

```css
.noite .cartoes [data-tipo="hostil"] {
  border-color: #ff3b3b;
}
```

O script não pinta nada: escreve o tipo, e o CSS decide o aspeto. Rever: [O seletor de atributo escolhe pelo valor de um atributo](05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### Passo 5: Desenhar a lista

A função `desenharMobs` apaga os cartões antigos, desenha os novos e decide a mensagem. No fim do ficheiro, antes das linhas que ligam os botões, uma chamada desenha os mobs todos quando a página abre.

```js
/**
 * Desenha na página um cartão por mob da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem de que não há resultados.
 * @param {object[]} lista os mobs a mostrar
 */
function desenharMobs(lista) {
  listaDeMobs.textContent = "";

  for (const mob of lista) {
    listaDeMobs.append(criarCartao(mob));
  }

  if (lista.length === 0) {
    semResultados.classList.remove("escondido");
  } else {
    semResultados.classList.add("escondido");
  }
}
```

```js
// Quando a página abre, desenham-se todos os mobs.
desenharMobs(mobs);
```

Abre-se a página: aparecem os seis cartões de antes, que agora vêm da lista. Faltava o Zombie. Para o acrescentar, basta um objeto novo, a seguir ao do Esqueleto:

```js
  {
    nome: "Zombie",
    tipo: "hostil",
    coracoes: 10,
    larga: "carne podre",
    desenho: "imagens/carne.svg",
    dica: "Arde ao sol. Aguenta até de manhã."
  },
```

A página passa a ter sete cartões, sem mudar mais nenhuma linha, nem no HTML nem nas funções.

### Passo 6: A pesquisa

A função `filtrar` recebe o objeto do evento, lê o texto do campo e desenha só os mobs que o têm no nome. No fim do ficheiro, uma linha liga-a ao evento `input` do campo.

```js
/**
 * Mostra só os mobs cujo nome tem o texto escrito no campo de pesquisa,
 * sem distinguir as maiúsculas das minúsculas.
 * @param {Event} evento o evento input; evento.target é o campo de pesquisa
 */
function filtrar(evento) {
  const texto = evento.target.value.toLowerCase();
  const encontrados = [];

  for (const mob of mobs) {
    if (mob.nome.toLowerCase().includes(texto)) {
      encontrados.push(mob);
    }
  }

  desenharMobs(encontrados);
}
```

```js
// O campo chama o filtrar sempre que o texto muda; cada botão chama a sua função.
campoPesquisa.addEventListener("input", filtrar);
```

Aqui, só o campo chama a `filtrar`, e por isso o `evento.target` é sempre o campo.

### Passo 7: A noite e as dicas

A função `trocarNoite` fica igual à do tema 06. Na `trocarDicas`, só muda o nome da lista, de `cartoes` para `listaDeMobs`. As duas continuam a funcionar com cartões desenhados pelo script, porque as classes estão fora deles. A `noite` está no `body`, e a `sem-dicas` está na lista. Quando a pesquisa desenha cartões novos, eles nascem dentro da mesma lista, já com as dicas escondidas.

Se a classe estivesse em cada cartão, perdia-se na primeira letra escrita, com os cartões antigos.

### Passo 8: Verificar

Com a página aberta, confirma-se:

1. Os sete cartões aparecem, e o do Lobo diz "Não larga nada.".
2. "en" deixa dois cartões, o Enderman e o Warden. "EN" deixa os mesmos dois.
3. "lobo" deixa um cartão. Um texto que nenhum nome tem, como "zzz", deixa a lista vazia e mostra a mensagem. Apagar o texto mostra os sete cartões outra vez, sem a mensagem.
4. Com as dicas escondidas, uma pesquisa mostra os cartões sem dicas. De noite, os hostis têm a borda vermelha.
5. Carregar no rótulo põe o cursor no campo, e o Tab chega aos dois botões e ao campo.
6. A consola não mostra erros.

## Erros frequentes

### O cartão mostra undefined

O que se vê: o cartão diz `undefined` no sítio do nome, do tipo ou da dica.

Porque acontece: o script lê uma propriedade que o objeto não tem. Ou o nome está mal escrito no script, como `mob.nom`, ou é diferente no objeto, como `corações` com til num lado e `coracoes` no outro. Se todos os cartões dizem `undefined` em todo o lado, vê se o ciclo tem `in` em vez de `of`.

Como se corrige: compara, letra a letra, o nome da propriedade no `criarCartao` com o nome nos objetos da lista. Na consola, `mobs[0]` mostra o primeiro objeto, com os nomes das propriedades.

### evento is not defined

O que se vê: ao escrever no campo, a consola mostra `Uncaught ReferenceError: evento is not defined`.

Porque acontece: a função usa o `evento`, mas não o recebe. Falta o parâmetro: está escrito `function filtrar() {` em vez de `function filtrar(evento) {`.

Como se corrige: acrescenta o parâmetro `evento` entre os parênteses da função.

### A pesquisa não encontra o que tem maiúsculas

O que se vê: "en" e "EN" não dão os mesmos cartões, ou nenhum dos dois encontra o Enderman.

Porque acontece: o `toLowerCase()` está só num dos lados da comparação. O texto do campo passou a minúsculas, e o nome do mob não, ou o contrário.

Como se corrige: o `toLowerCase()` vai nos dois textos: `mob.nome.toLowerCase().includes(texto)`, com o `texto` já em minúsculas.

### Cannot read properties of undefined

O que se vê: `Uncaught TypeError: Cannot read properties of undefined (reading 'nome')`.

Porque acontece: o script leu um índice que a lista não tem, como `mobs[7]` numa lista de sete. Depois tentou ler o `nome` desse "não definido". O último índice é sempre o tamanho menos um.

Como se corrige: confirma o índice. Para percorrer a lista toda, usa o `for...of`, que nunca passa do fim.

## Palavras novas deste guia

- Objeto: um valor que junta os dados da mesma coisa, em pares de nome e valor, escritos entre chavetas.
- Lista (*array*): um valor que guarda vários valores, por ordem, entre parênteses retos, como as listas do Python.
- Rótulo: o texto do `label`, que diz o que se escreve num campo.
- Objeto do evento: o valor que o browser dá à função de um evento, com o que aconteceu, como o elemento onde aconteceu.
- Atributo de dados: um atributo do HTML que começa por `data-` e que existe para o script guardar informação num elemento.

O código novo deste guia:

- `{ nome: "Lobo", coracoes: 4 }` e `mob.nome`: um objeto, e a leitura de uma propriedade dele.
- `[a, b, c]`, `lista.length`, `lista[0]` e `lista.push(valor)`: uma lista, o tamanho, o primeiro valor e acrescentar um valor no fim.
- `for (const item of lista) { }`: corre o bloco uma vez por valor da lista.
- `document.createElement("li")` e `elemento.append(filho)`: criam um elemento novo e põem-no, ou um texto, dentro de outro, no fim.
- `elemento.textContent = ""`: apaga tudo o que o elemento tinha lá dentro.
- `<label for="pesquisa">` e `<input type="search" id="pesquisa">`: o rótulo e o campo de pesquisa, ligados pelo `id`.
- `function f(evento) { }`, `evento.target` e `evento.target.value`: a função recebe o objeto do evento, o elemento onde ele aconteceu e o texto do campo.
- `"input"` e `"change"`: os eventos de um campo de texto que muda e de uma caixa de seleção que se marca, com o `checked`.
- `texto.toLowerCase()` e `texto.includes(outro)`: o texto em minúsculas, e se contém outro texto.
- `botao.dataset.nome`: o atributo `data-nome` do botão, lido ou escrito no JavaScript.

## O que vem a seguir

No tema 08, o teu site ganha um formulário para acrescentar itens à lista. O que se escreve é validado, com mensagens junto de cada campo.

## Para saber mais

- MDN, [Working with objects](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects), em inglês: os objetos, as propriedades e como se leem e mudam.
- MDN, [Document: createElement() method](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement), em inglês: o `createElement`, com um exemplo de um elemento acrescentado à página.
- MDN, [Element: input event](https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event), em inglês: quando acontece o evento `input`, e a diferença para o `change`.
- MDN, [HTMLElement: dataset property](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset), em inglês: os atributos de dados e como se leem no JavaScript.

![Rodapé](../imagens/rodape.png)
