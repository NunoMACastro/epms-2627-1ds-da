![Cabeçalho](../imagens/cabecalho.png)

# Listas e eventos

Neste guia, os itens da página deixam de estar escritos no HTML e passam a viver no script, numa lista. O script desenha um cartão por item, filtra os cartões pelo que escreves num campo e tira um item quando carregas no botão dele. O exemplo é a Estante Digital, que ganha um campo de pesquisa.

Usa o JavaScript do tema 06, sobretudo o `querySelector`, o `addEventListener` e o `classList`. Do Python de Fundamentos de Programação, usa as listas e o `for`. Rever: [O querySelector encontra um elemento](06-javascript-e-dom.md#o-queryselector-encontra-um-elemento), [O addEventListener liga um clique a uma função](06-javascript-e-dom.md#o-addeventlistener-liga-um-clique-a-uma-função) e [Mostrar e esconder é pôr e tirar uma classe](06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe). Para praticar: [laboratório](laboratorios/07-listas-e-eventos-laboratorio.md) e [ficha de exercícios](exercicios/07-listas-e-eventos-exercicios.md).

## Neste guia

1. [Parte 1: Os dados no script](#parte-1-os-dados-no-script)
2. [Parte 2: Desenhar os dados na página](#parte-2-desenhar-os-dados-na-página)
3. [Parte 3: Responder ao que se escreve](#parte-3-responder-ao-que-se-escreve)
4. [Parte 4: Mudar os dados](#parte-4-mudar-os-dados)
5. [Exemplo guiado: a Estante Digital com pesquisa](#exemplo-guiado-a-estante-digital-com-pesquisa)

## Parte 1: Os dados no script

### Um objeto junta os dados de uma coisa

Um recurso da Estante tem um nome, um tipo e uma descrição. Com o que já sabes, eram três nomes soltos: `nomeDoRecurso`, `tipoDoRecurso` e `descricaoDoRecurso`. Com seis recursos, eram dezoito nomes, e nada dizia quais andavam juntos.

Um **objeto** junta, num só valor, os dados da mesma coisa. Escreve-se entre chavetas, com pares de nome e valor separados por vírgulas:

```js
const livro = {
  nome: "Pequeno dicionário de HTML",
  tipo: "livro",
  descricao: "consulta rápida das etiquetas mais usadas."
};

console.log(livro.nome);
console.log(`${livro.nome} é um ${livro.tipo}.`);
```

A consola mostra `Pequeno dicionário de HTML` e depois `Pequeno dicionário de HTML é um livro.`. Cada par é uma propriedade do objeto, como o `textContent` era uma propriedade de um elemento. Lê-se com o nome do objeto, um ponto e o nome da propriedade: `livro.tipo` vale `"livro"`. O valor de uma propriedade pode ser um texto, um número ou outro valor qualquer.

Se pedires uma propriedade que o objeto não tem, como `livro.autor`, o JavaScript não dá erro. Dá `undefined`, que quer dizer "não definido".

### Uma lista guarda vários objetos

Em Python, várias coisas parecidas ficavam numa lista, como `jogos = ["Xadrez", "Damas"]`. Em JavaScript, a lista escreve-se da mesma forma, entre parênteses retos. Em inglês chama-se *array*, e é esse o nome que vais encontrar na documentação.

Uma lista de objetos guarda os dados de várias coisas do mesmo tipo, um objeto por coisa:

```js
const recursos = [
  { nome: "Primeiros passos na Web", tipo: "livro" },
  { nome: "Pequeno dicionário de HTML", tipo: "livro" },
  { nome: "Laboratório de Etiquetas", tipo: "sítio" }
];

console.log(recursos.length);
console.log(recursos[1].nome);
console.log(recursos[3]);
```

A consola mostra `3`, depois `Pequeno dicionário de HTML` e depois `undefined`. O resto já conheces do Python, com outra escrita:

| Em Python | Em JavaScript |
| --- | --- |
| `len(recursos)` | `recursos.length` |
| `recursos[0]` | `recursos[0]` |
| `recursos.append(novo)` | `recursos.push(novo)` |

O índice começa em 0, como em Python. `recursos[1]` é o segundo objeto, e `recursos[1].nome` é o nome dele. A lista tem os índices 0, 1 e 2, e por isso `recursos[3]` não existe e dá `undefined`.

### O `for...of` percorre a lista

Para fazer o mesmo com cada valor de uma lista, o Python tinha o `for`. Em JavaScript, é o `for...of`:

```python
jogos = ["Xadrez", "Damas"]
for jogo in jogos:
    print(jogo)
```

```js
const jogos = ["Xadrez", "Damas"];
for (const jogo of jogos) {
  console.log(jogo);
}
```

As duas escrevem `Xadrez` e depois `Damas`. Em JavaScript, a palavra é `of`, e não `in`. Em cada volta nasce um `jogo` novo, com o valor seguinte da lista, e por isso pode ser um `const`. O bloco vai entre chavetas, como no `if`.

Numa lista de objetos, cada volta guarda um objeto inteiro, e lê-se a propriedade de que se precisa:

```js
for (const recurso of recursos) {
  console.log(recurso.nome);
}
```

Com a lista de três recursos de cima, a consola mostra os três nomes, pela ordem da lista:

| Volta | `recurso` | A consola mostra |
| --- | --- | --- |
| 1.ª | o objeto do índice 0 | `Primeiros passos na Web` |
| 2.ª | o objeto do índice 1 | `Pequeno dicionário de HTML` |
| 3.ª | o objeto do índice 2 | `Laboratório de Etiquetas` |

## Parte 2: Desenhar os dados na página

### O `createElement` cria um elemento novo

Os recursos estão no script, e a página ainda não os mostra. É preciso criar um cartão para cada um.

O `document.createElement` cria um elemento novo, que ainda não está na página. Depois de lhe dares o texto, o `append` põe-no dentro de outro elemento, no fim:

```html
<ul id="recursos" class="cartoes"></ul>
```

```js
const listaDeRecursos = document.querySelector("#recursos");

const cartao = document.createElement("li");
cartao.textContent = "Pequeno dicionário de HTML";
listaDeRecursos.append(cartao);
```

A lista da página, que estava vazia, passa a ter um cartão com o nome do livro. No separador Elements, aparece o `<li>` dentro do `<ul>`, mas o ficheiro HTML continua com a lista vazia: o script mudou o DOM.

Um cartão com mais do que um texto constrói-se por partes. Cria-se cada elemento, dá-se-lhe o texto e põe-se dentro do cartão, pela ordem em que deve aparecer. O `append` também aceita um texto simples, que fica dentro do elemento sem precisar de um elemento à volta. Uma ligação ganha o destino na propriedade `href`, a mesma do atributo do HTML:

```js
const cartao = document.createElement("li");

const ligacao = document.createElement("a");
ligacao.href = "primeiros-passos-na-web.html";
ligacao.textContent = "Primeiros passos na Web";
cartao.append(ligacao);

cartao.append(" (livro)");
listaDeRecursos.append(cartao);
```

O cartão mostra "Primeiros passos na Web" como ligação, seguido de "(livro)". Como no tema 06, o texto entra sempre pelo `textContent` ou pelo `append`, que o mostram tal como está, sem o ler como HTML.

### Uma função desenha a lista toda

Para seis recursos, o código do cartão repetia-se seis vezes. O que se repete fica numa função, e o `for...of` chama-a para cada recurso.

Desenhar uma lista faz-se com duas funções. A primeira cria o cartão de um recurso e devolve-o com o `return`, como as funções do Python. A segunda apaga os cartões que a página tinha e põe lá um cartão novo por recurso:

```js
/**
 * Cria o cartão de um recurso, sem o pôr na página.
 * @param {object} recurso um objeto com o nome e o tipo
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(recurso) {
  const cartao = document.createElement("li");
  cartao.textContent = `${recurso.nome} (${recurso.tipo})`;
  return cartao;
}

/**
 * Desenha na página um cartão por recurso da lista recebida.
 * @param {object[]} lista os recursos a mostrar
 */
function desenharRecursos(lista) {
  // Apaga os cartões que lá estavam, para não ficarem repetidos.
  listaDeRecursos.textContent = "";

  for (const recurso of lista) {
    listaDeRecursos.append(criarCartao(recurso));
  }
}

desenharRecursos(recursos);
```

A página mostra os três cartões, pela ordem da lista. O `textContent = ""` apaga tudo o que o elemento tinha lá dentro, também os outros elementos. Assim, a função pode ser chamada outra vez, com outra lista, e a página fica só com os cartões novos.

```mermaid
flowchart LR
    dados["A lista de objetos, no script"] --> desenhar["desenharRecursos(lista)"]
    desenhar --> apagar["Apaga os cartões antigos"]
    apagar --> ciclo["Um criarCartao por objeto"]
    ciclo --> pagina["Os cartões na página"]
```

O desenho mostra o caminho dos dados até à página. A lista é a fonte, e a página mostra o que a lista tem. Para mudar a página, desenha-se outra vez a partir da lista.

### Cada cartão pode ser diferente

Na Estante, só o "Primeiros passos na Web" tem uma página própria, e só esse cartão deve ter uma ligação. Os outros mostram o nome como texto.

O `criarCartao` corre uma vez por recurso, e por isso pode decidir, com um `if`, o que cada cartão leva. A decisão vem dos dados: o objeto do recurso diz se ele tem página própria.

```js
// Os objetos da lista têm a propriedade pagina: o ficheiro da página
// própria, ou um texto vazio, "", quando o recurso não a tem.
if (recurso.pagina !== "") {
  const ligacao = document.createElement("a");
  ligacao.href = recurso.pagina;
  ligacao.textContent = recurso.nome;
  cartao.append(ligacao);
} else {
  cartao.append(recurso.nome);
}
```

Para o livro com página, a condição dá `true`, e o nome fica numa ligação. Para os outros recursos da Estante, a página é `""`, a condição dá `false`, e o nome entra como texto. A mesma função faz cartões diferentes, conforme os dados de cada objeto.

## Parte 3: Responder ao que se escreve

### Um campo de texto tem sempre um rótulo

A pesquisa precisa de um sítio onde se escreve. No HTML, um campo de texto é o elemento `input`, e o tipo `search` diz que é para pesquisar. Um campo nunca anda sozinho: o elemento `label` diz o que se escreve nele.

```html
<label for="pesquisa">Procurar um recurso pelo nome</label>
<input type="search" id="pesquisa">
```

O **rótulo** é o texto do `label`. O `for` do `label` tem o mesmo valor que o `id` do campo, e é isso que os liga. Carregar no rótulo põe o cursor no campo, e o leitor de ecrã diz o rótulo quando o foco chega ao campo. Sem o `label`, quem ouve a página só sabe que há um campo, e não para que serve.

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

Ao escrever "web" no campo, a consola mostra três linhas: `w`, `we` e `web`. O evento acontece a cada letra, e o `value` tem sempre o texto todo. Apagar uma letra também é uma mudança, e a consola mostra `we`.

O evento escolhe-se pelo elemento:

| Evento | Acontece quando | O que a função lê |
| --- | --- | --- |
| `click` | Se carrega num botão, com o rato ou com o teclado | Com vários botões iguais, o `evento.target`, para saber qual foi |
| `input` | O texto de um campo muda, letra a letra | `evento.target.value`, o texto do campo |
| `change` | Se marca ou desmarca uma caixa de seleção, `<input type="checkbox">` | `evento.target.checked`, que dá `true` se a caixa ficou marcada |

Uma caixa de seleção também tem um rótulo. Com o `change`, a função lê se ela ficou marcada:

```html
<input type="checkbox" id="so-livros">
<label for="so-livros">Mostrar só os livros</label>
```

```js
const caixaSoLivros = document.querySelector("#so-livros");

/**
 * Escreve na consola se a caixa ficou marcada, sempre que ela muda.
 * @param {Event} evento o evento change; evento.target é a caixa
 */
function mostrarEstado(evento) {
  console.log(evento.target.checked);
}

caixaSoLivros.addEventListener("change", mostrarEstado);
```

Ao marcar a caixa, a consola mostra `true`; ao desmarcar, `false`. A barra de espaços também a marca e desmarca, com o foco nela.

### Procurar um texto dentro de outro

Com o texto do campo, a pesquisa tem de escolher os recursos cujo nome o contém. Quem escreve "web" quer ver "Primeiros passos na Web", com maiúscula no nome.

Duas operações dos textos resolvem isto. O `toLowerCase()` devolve o mesmo texto com todas as letras em minúscula. O `includes()` diz se um texto contém outro, com `true` ou `false`:

```js
const nome = "Primeiros passos na Web";
console.log(nome.includes("web"));
console.log(nome.toLowerCase().includes("web"));
```

A consola mostra `false` e depois `true`. O `includes` distingue as maiúsculas das minúsculas, e "Web" não é "web". Passando os dois textos para minúsculas, a comparação deixa de depender delas.

Para filtrar, faz-se uma lista nova com os recursos que passam na condição, como fazias em Python com uma lista vazia e o `append`:

```js
const texto = "web";
const encontrados = [];

for (const recurso of recursos) {
  if (recurso.nome.toLowerCase().includes(texto)) {
    encontrados.push(recurso);
  }
}

console.log(encontrados.length);
```

Com a lista de três recursos da Parte 1, a consola mostra `1`: só o "Primeiros passos na Web" tem "web" no nome. A lista `recursos` não muda. O filtro faz outra lista, com uma parte dos objetos, e é essa que se desenha.

A lista `encontrados` foi criada com `const`, e mesmo assim o `push` acrescenta-lhe valores. O `const` impede que o nome passe a apontar para outra lista, mas não impede que a lista ganhe valores. É a mesma lista, com mais coisas lá dentro.

Um texto vazio está contido em qualquer texto. Por isso, com o campo vazio, todos os recursos passam no filtro, e a página mostra-os todos outra vez.

### A lista vazia tem uma mensagem

Se a pesquisa não encontrar nada, a lista da página fica vazia. Quem escreveu não sabe se a página se estragou ou se não há resultados.

No fim, a função que desenha confirma com o `length` se a lista que recebeu estava vazia. Depois mostra ou esconde uma mensagem, como o tema 06 fazia a um parágrafo:

```html
<p id="sem-resultados" class="escondido">Nenhum recurso tem esse texto no nome.</p>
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

Com uma lista vazia, a mensagem aparece. Com um ou mais recursos, fica escondida. As duas linhas do `else` fazem falta. Depois de uma pesquisa sem resultados, a seguinte pode encontrar recursos, e a mensagem tem de voltar a esconder-se.

Uma lista testa-se sempre com três casos: com vários itens, com um só e vazia.

## Parte 4: Mudar os dados

### O botão de cada cartão sabe qual é o seu

Numa página com uma equipa de criaturas, cada criatura tem um cartão com um botão "Libertar". São vários botões iguais, e todos chamam a mesma função. No clique, a função tem de saber em que botão se carregou.

O `evento.target` responde a metade da pergunta: é o botão carregado. A outra metade guarda-se no próprio botão, quando o `criarCartao(criatura)` o cria, num **atributo de dados**. É um atributo do HTML que começa por `data-`, que o browser não usa e que existe para o script guardar informação:

```js
const botao = document.createElement("button");
botao.textContent = "Libertar";
// Fica no HTML como data-nome="Gotinha".
botao.dataset.nome = criatura.nome;
botao.addEventListener("click", libertar);
cartao.append(botao);
```

```js
/**
 * Escreve na consola o nome da criatura do botão carregado.
 * @param {Event} evento o clique; evento.target é o botão carregado
 */
function libertar(evento) {
  console.log(evento.target.dataset.nome);
}
```

No separador Elements, cada botão aparece com o seu `data-nome`. Ao carregar no botão do cartão da Gotinha, a consola mostra `Gotinha`. O `dataset` é a propriedade com os atributos de dados do elemento: o `data-nome` do HTML lê-se como `dataset.nome` no JavaScript.

Guarda-se o nome, e não a posição na lista, porque a posição muda. Com uma pesquisa escrita, o cartão da Gotinha pode ser o primeiro da página e o segundo da lista da equipa. O nome é sempre o mesmo, nos dois sítios, desde que não haja duas criaturas com o mesmo nome.

### Os dados mudam primeiro, e a página desenha-se a partir deles

Para libertar a Gotinha, apetece apagar o cartão dela da página. Mas o cartão é só o desenho. A Gotinha continuava na lista e voltava a aparecer na pesquisa seguinte, quando a página se desenhasse outra vez.

A regra é mudar primeiro os dados e depois desenhar a página a partir deles. Para tirar uma criatura, faz-se uma lista nova sem ela, como no filtro, e põe-se a lista nova no lugar da antiga. Por isso, a lista é um `let`, e não um `const`:

```js
let equipa = [
  { nome: "Faíscão", tipo: "elétrico", nivel: 5 },
  { nome: "Gotinha", tipo: "água", nivel: 3 }
];

/**
 * Liberta a criatura do botão carregado: põe na equipa uma lista nova, sem
 * ela, e desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão carregado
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
```

```mermaid
flowchart LR
    clique["O clique em Libertar"] --> funcao["A função libertar"]
    funcao --> dados["A equipa passa a uma lista nova, sem a criatura"]
    dados --> desenho["A página desenha-se outra vez a partir da equipa"]
```

É o caminho de qualquer mudança: o evento chama a função, a função muda os dados, e a página desenha-se a partir dos dados novos.

Há dois caminhos que mudam a página da equipa, e os dois acabam na mesma função, a `atualizar`. Ela lê o texto do campo e desenha as criaturas que o têm no nome. Para isso usa a `desenharEquipa`, que faz para a equipa o que o `desenharRecursos` faz para os recursos:

```mermaid
flowchart LR
    escrever["Escrever no campo"] --> atualizar["atualizar()"]
    libertarClique["Carregar em Libertar"] --> libertar["libertar: a equipa muda"]
    libertar --> atualizar
    atualizar --> desenhar["desenharEquipa: os cartões que o campo pede"]
```

O desenho mostra as duas entradas. Como a `atualizar` lê o texto do próprio campo, `campoPesquisa.value`, serve para os dois caminhos:

```js
/**
 * Desenha só as criaturas da equipa cujo nome tem o texto do campo de pesquisa.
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

Se a função `libertar` desenhasse a equipa toda, sem o filtro, a página mostrava criaturas que o campo de pesquisa não pede. A página deixava de concordar com o campo.

## Exemplo guiado: a Estante Digital com pesquisa

A página inicial da Estante Digital passa a ter os recursos numa lista de objetos, no script, e desenha um cartão por recurso. Um campo de pesquisa filtra os cartões pelo nome, enquanto se escreve, e uma mensagem avisa quando não há resultados. O modo escuro e a vista compacta continuam. Os ficheiros completos estão na pasta [estante-digital-com-pesquisa](../exemplos/frontend/estante-digital-com-pesquisa/README.md) dos exemplos, que parte da [Estante Digital com JavaScript](../exemplos/frontend/estante-digital-com-javascript/README.md).

### Passo 1: Os dados de cada recurso

Antes do código, decide-se o que cada objeto guarda. Os cartões mostram o nome, o tipo e a descrição, e um deles tem uma ligação para a página do livro. Cada objeto fica com quatro propriedades:

| Propriedade | O que guarda | Exemplo |
| --- | --- | --- |
| `nome` | O nome do recurso | `"Laboratório de Etiquetas"` |
| `tipo` | Livro, vídeo, sítio ou aplicação | `"sítio"` |
| `descricao` | A descrição curta | `"escreves HTML e vês logo o resultado."` |
| `pagina` | O ficheiro da página própria, ou `""` quando não há | `""` |

Os três grupos da página, um por tipo, passam a uma só lista de cartões, com o tipo escrito em cada um. Assim, a pesquisa procura em todos os recursos de uma vez.

### Passo 2: O HTML

No `index.html`, a caixa dos três grupos sai toda, com os seis cartões. No lugar dela, por baixo dos botões, entram o campo de pesquisa, a lista vazia e a mensagem:

```html
<p class="pesquisa">
  <label for="pesquisa">Procurar um recurso pelo nome</label>
  <input type="search" id="pesquisa">
</p>

<ul id="recursos" class="cartoes"></ul>

<p id="sem-resultados" class="escondido">Nenhum recurso tem esse texto no nome.</p>
```

No `estilos.css`, as regras dos grupos e a media query saem, porque já não há grupos. As das cores das fichas, como a `.livros li`, deixam de apanhar alguma coisa, porque as secções saíram, e o passo 4 troca-as. A grelha da classe `cartoes` continua a adaptar-se à largura do ecrã. Entram as regras do campo de pesquisa e a classe `escondido`, do tema 06:

```css
.pesquisa label {
  display: block;
  font-weight: bold;
}

.pesquisa input {
  width: 100%;
  max-width: 24rem;
  padding: 0.5rem;
  border: 2px solid var(--cor-principal);
  border-radius: 0.5rem;
  font: inherit;
  color: var(--cor-texto);
  background-color: var(--cor-cartao);
}

.escondido {
  display: none;
}
```

O rótulo fica por cima do campo, e o campo nunca passa de 24rem. O `font: inherit` dá ao campo a letra da página: sem ele, o browser usava a sua, mais pequena. A moldura do foco, que era das ligações e dos botões, passa a valer também para o campo:

```css
a:focus-visible,
button:focus-visible,
input:focus-visible {
  outline: 3px solid var(--cor-principal);
  outline-offset: 2px;
}
```

### Passo 3: A lista dos recursos

No topo do `estante.js`, antes dos elementos, entra a lista dos seis recursos, com o texto que os cartões tinham no HTML. Mostram-se aqui os dois primeiros, e os outros quatro seguem a mesma forma:

```js
const recursos = [
  {
    nome: "Primeiros passos na Web",
    tipo: "livro",
    descricao: "para quem nunca fez uma página.",
    pagina: "primeiros-passos-na-web.html"
  },
  {
    nome: "Pequeno dicionário de HTML",
    tipo: "livro",
    descricao: "as etiquetas mais usadas, com exemplos.",
    pagina: ""
  },
```

Cada objeto ocupa várias linhas, uma por propriedade, para se ler bem. Os objetos separam-se por vírgulas, e a lista fecha com `];` depois do último.

Aos elementos que o script já encontrava juntam-se três: a lista dos cartões, a mensagem e o campo.

```js
const corpo = document.querySelector("body");
const listaDeRecursos = document.querySelector("#recursos");
const semResultados = document.querySelector("#sem-resultados");
const campoPesquisa = document.querySelector("#pesquisa");
const botaoModo = document.querySelector("#botao-modo");
const botaoVista = document.querySelector("#botao-vista");
```

### Passo 4: O cartão de um recurso

A função `criarCartao` junta o que a Parte 2 mostrou. Tem o nome, com ou sem ligação, o tipo entre parênteses e a descrição num `span`, que a vista compacta esconde.

```js
/**
 * Cria o cartão de um recurso, sem o pôr na página.
 * @param {object} recurso um dos objetos da lista recursos
 * @returns {HTMLElement} o li do cartão, pronto a acrescentar à lista da página
 */
function criarCartao(recurso) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor de ficha.
  cartao.dataset.tipo = recurso.tipo;

  // O nome é uma ligação quando o recurso tem página própria, e texto quando não tem.
  if (recurso.pagina !== "") {
    const ligacao = document.createElement("a");
    ligacao.href = recurso.pagina;
    ligacao.textContent = recurso.nome;
    cartao.append(ligacao);
  } else {
    cartao.append(recurso.nome);
  }

  cartao.append(` (${recurso.tipo})`);

  // A descrição fica num span com a classe "descricao", para a vista compacta a esconder.
  const descricao = document.createElement("span");
  descricao.classList.add("descricao");
  descricao.textContent = `: ${recurso.descricao}`;
  cartao.append(descricao);

  return cartao;
}
```

A linha do `cartao.dataset.tipo` guarda o tipo do recurso num atributo de dados, o `data-tipo`, como o nome nos botões das Criaturas. Sozinho, o atributo não muda nada na página. Mas o CSS pode escolher os elementos pelo valor dele, como fez com o `aria-current` no tema 05. Assim, o tipo fica tal como está nos dados, sem ser preciso inventar uma classe para cada um. Rever: [O botão de cada cartão sabe qual é o seu](#o-botão-de-cada-cartão-sabe-qual-é-o-seu).

No `estilos.css`, as três regras das cores passam a escolher as fichas por esse atributo, com o seletor de atributo do tema 05:

```css
.cartoes [data-tipo="livro"] {
  background-color: var(--cor-ficha-livro);
}

.cartoes [data-tipo="vídeo"] {
  background-color: var(--cor-ficha-video);
}

.cartoes [data-tipo="sítio"],
.cartoes [data-tipo="aplicação"] {
  background-color: var(--cor-ficha-sitio);
}
```

O espaço entre o `.cartoes` e o atributo é o do seletor descendente. A regra escolhe os elementos com esse atributo dentro da lista de cartões. Um seletor de atributo conta como uma classe. Sozinho, o `[data-tipo="livro"]` perdia para a `.cartoes li`, que tem uma classe e um elemento e dá o fundo branco. Com o `.cartoes` à frente, fica com duas classes e ganha. Rever: [A especificidade: o seletor mais preciso ganha](03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha) e [O seletor de atributo escolhe pelo valor de um atributo](05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### Passo 5: Desenhar a lista

A função `desenharRecursos` apaga os cartões antigos, desenha os novos e decide a mensagem. No fim do ficheiro, antes das linhas que ligam os botões, uma chamada desenha os seis recursos quando a página abre.

```js
/**
 * Desenha na página um cartão por recurso da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem de que não há resultados.
 * @param {object[]} lista os recursos a mostrar
 */
function desenharRecursos(lista) {
  listaDeRecursos.textContent = "";

  for (const recurso of lista) {
    listaDeRecursos.append(criarCartao(recurso));
  }

  if (lista.length === 0) {
    semResultados.classList.remove("escondido");
  } else {
    semResultados.classList.add("escondido");
  }
}
```

```js
// Quando a página abre, desenham-se todos os recursos.
desenharRecursos(recursos);
```

Abre-se a página: aparecem os seis cartões, como no HTML de antes, mas agora vêm da lista.

### Passo 6: A pesquisa

A função `filtrar` recebe o objeto do evento, lê o texto do campo e desenha só os recursos que o têm no nome. No fim do ficheiro, uma linha liga-a ao evento `input` do campo.

```js
/**
 * Mostra só os recursos cujo nome tem o texto escrito no campo de pesquisa,
 * sem distinguir as maiúsculas das minúsculas.
 * @param {Event} evento o evento input; evento.target é o campo de pesquisa
 */
function filtrar(evento) {
  const texto = evento.target.value.toLowerCase();
  const encontrados = [];

  for (const recurso of recursos) {
    if (recurso.nome.toLowerCase().includes(texto)) {
      encontrados.push(recurso);
    }
  }

  desenharRecursos(encontrados);
}
```

```js
// O campo chama o filtrar sempre que o texto muda; cada botão chama a sua função.
campoPesquisa.addEventListener("input", filtrar);
```

A Estante não tira recursos da lista, e por isso a pesquisa pode ler o texto do `evento.target`. Só o campo chama o `filtrar`, e por isso o `evento.target` é sempre o campo.

### Passo 7: A vista compacta

Na versão do tema 06, a classe `compacta` ficava na caixa dos grupos, que já não existe. Passa para a lista dos recursos, na função `trocarVista`:

```js
listaDeRecursos.classList.toggle("compacta");

if (listaDeRecursos.classList.contains("compacta")) {
```

A classe fica na lista, e não nos cartões. Quando a pesquisa desenha os cartões outra vez, os cartões novos ficam dentro da mesma lista, e a vista compacta continua.

### Passo 8: Verificar

Com a página aberta, confirma-se:

1. Os seis cartões aparecem, e o nome do primeiro leva à página do livro.
2. "web" deixa dois cartões: "Primeiros passos na Web" e "Cartões de estudo da Web". "WEB" deixa os mesmos dois.
3. Um texto que nenhum nome tem, como "zzz", deixa a lista vazia e mostra a mensagem. Apagar o texto mostra os seis cartões outra vez, sem a mensagem.
4. Com a vista compacta ligada, uma pesquisa mostra os cartões sem as descrições.
5. Carregar no rótulo "Procurar um recurso pelo nome" põe o cursor no campo, e o Tab chega ao campo e aos dois botões.
6. A consola não mostra erros.

## Erros frequentes

### O cartão mostra undefined

O que se vê: o cartão diz `undefined` no sítio do nome, do tipo ou da descrição.

Porque acontece: o script lê uma propriedade que o objeto não tem. Ou o nome está mal escrito no script, como `recurso.nom`, ou é diferente no objeto, como `descrição` com cedilha num lado e `descricao` no outro.

Como se corrige: compara, letra a letra, o nome da propriedade no `criarCartao` com o nome nos objetos da lista. Na consola, `recursos[0]` mostra o primeiro objeto, com os nomes das propriedades.

### evento is not defined

O que se vê: ao escrever no campo, a consola mostra `Uncaught ReferenceError: evento is not defined`.

Porque acontece: a função usa o `evento`, mas não o recebe. Falta o parâmetro: está escrito `function filtrar() {` em vez de `function filtrar(evento) {`.

Como se corrige: acrescenta o parâmetro `evento` entre os parênteses da função.

### A pesquisa não encontra o que tem maiúsculas

O que se vê: "web" e "Web" não dão os mesmos cartões, ou nenhum dos dois encontra o "Primeiros passos na Web".

Porque acontece: o `toLowerCase()` está só num dos lados da comparação. O texto do campo passou a minúsculas, e o nome do recurso não, ou o contrário.

Como se corrige: o `toLowerCase()` vai nos dois textos: `recurso.nome.toLowerCase().includes(texto)`, com o `texto` já em minúsculas.

### Cannot read properties of undefined

O que se vê: `Uncaught TypeError: Cannot read properties of undefined (reading 'nome')`.

Porque acontece: o script leu um índice que a lista não tem, como `recursos[6]` numa lista de seis. Depois tentou ler o `nome` desse "não definido". O último índice é sempre o tamanho menos um.

Como se corrige: confirma o índice. Para percorrer a lista toda, usa o `for...of`, que nunca passa do fim.

## Palavras novas deste guia

- Objeto: um valor que junta os dados da mesma coisa, em pares de nome e valor, escritos entre chavetas.
- Lista (*array*): um valor que guarda vários valores, por ordem, entre parênteses retos, como as listas do Python.
- Rótulo: o texto do `label`, que diz o que se escreve num campo.
- Objeto do evento: o valor que o browser dá à função de um evento, com o que aconteceu, como o elemento onde aconteceu.
- Atributo de dados: um atributo do HTML que começa por `data-` e que existe para o script guardar informação num elemento.

O código novo deste guia:

- `{ nome: "Gotinha", nivel: 3 }` e `criatura.nome`: um objeto, e a leitura de uma propriedade dele.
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
