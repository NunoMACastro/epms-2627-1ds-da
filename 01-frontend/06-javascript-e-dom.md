![Cabeçalho](../imagens/cabecalho.png)

# JavaScript e DOM

Neste guia, a tua página passa a reagir: um botão muda um texto, esconde uma parte da página ou deixa de se poder carregar. Aprendes a ligar um ficheiro de JavaScript à página, a encontrar elementos do DOM e a mudá-los, e a responder a um clique. O exemplo é a Estante Digital, que ganha o modo escuro e a vista compacta.

Usa o DOM do tema 01, os botões do tema 02 e as classes do CSS do tema 03. Do Python de Fundamentos de Programação, usa o `if` e as funções. Rever: [O browser constrói uma árvore, o DOM](01-web-e-planeamento.md#o-browser-constrói-uma-árvore-o-dom), [Mudar o DOM não muda o ficheiro](01-web-e-planeamento.md#mudar-o-dom-não-muda-o-ficheiro), [O seletor de classe](03-css-e-flexbox.md#o-seletor-de-classe) e [Ligação ou botão](02-html-e-semantica.md#ligação-ou-botão). Para praticar: [laboratório](laboratorios/06-javascript-e-dom-laboratorio.md) e [ficha de exercícios](exercicios/06-javascript-e-dom-exercicios.md).

## Neste guia

1. [Parte 1: O JavaScript entra na página](#parte-1-o-javascript-entra-na-página)
2. [Parte 2: A lógica do Python, com outra escrita](#parte-2-a-lógica-do-python-com-outra-escrita)
3. [Parte 3: Mudar a página](#parte-3-mudar-a-página)
4. [Parte 4: Responder a um clique](#parte-4-responder-a-um-clique)
5. [Exemplo guiado: a Estante Digital com modo escuro e vista compacta](#exemplo-guiado-a-estante-digital-com-modo-escuro-e-vista-compacta)

## Parte 1: O JavaScript entra na página

### O script liga-se no head, com defer

A Estante Digital tem o HTML e o CSS. Para um botão fazer alguma coisa, falta o JavaScript, e o browser tem de o encontrar e de o correr.

O JavaScript escreve-se num ficheiro à parte, com a extensão `.js`, como o CSS se escreve num `.css`. A esse ficheiro chama-se **script**. A página liga-se a ele com o elemento `script`, no `head`, a seguir à folha de estilos:

```html
<head>
  <meta charset="utf-8">
  <title>Início | Estante Digital</title>
  <link rel="stylesheet" href="estilos.css">
  <script src="estante.js" defer></script>
</head>
```

O `src` diz onde está o ficheiro, como no `img`. Ao contrário do `link` e do `img`, o `script` tem sempre a etiqueta de fecho, `</script>`, mesmo sem nada lá dentro.

O `defer` resolve um problema de ordem. O browser lê o HTML de cima para baixo. Sem o `defer`, corre o script mal chega a esta linha, quando o `body` ainda não foi lido. O script não encontra os botões, porque ainda não existem. Com o `defer`, o browser descarrega o script logo, mas só o corre depois de ler a página toda:

```mermaid
flowchart LR
    head["Lê o head e descarrega o estante.js"] --> body["Lê o body: os títulos, os botões, os cartões"]
    body --> corre["Corre o estante.js"]
    corre --> encontra["O script encontra os botões"]
```

O desenho mostra a ordem com o `defer`. O script descarrega-se quando o browser lê o `head`, mas só corre depois do `body`, e por isso encontra tudo o que está na página.

### A consola mostra as mensagens e os erros

Ligaste o script e abriste a página, mas o JavaScript não mostra nada no ecrã por si só. Falta saber se ele correu.

A **consola** é o separador Console das ferramentas do programador, que abres com F12, ou Cmd+Option+I no Mac. O script escreve lá com o `console.log`, como o `print` do Python escrevia no terminal:

```js
console.log("O estante.js está a correr.");
console.log(2 + 3);
```

Na consola aparecem duas linhas: `O estante.js está a correr.` e `5`. Ao lado de cada uma, à direita, aparece o ficheiro e a linha que a escreveu, como `estante.js:1`.

A consola mostra também os erros, a vermelho. Um erro diz o que correu mal e, à direita, o ficheiro e a linha onde aconteceu. Carregar nesse nome leva-te à linha. Quando a página não faz o que esperavas, a consola é o primeiro sítio onde vais ver.

Também podes escrever JavaScript diretamente na consola, no fim da lista, e carregar em Enter, como na consola do Python. Serve para experimentar uma linha antes de a pores no ficheiro.

## Parte 2: A lógica do Python, com outra escrita

### O `const` não muda, o `let` muda

Em Python, qualquer variável pode receber outro valor. Em JavaScript, decides isso quando crias o nome, com uma de duas palavras:

- `const`, para um nome que fica sempre com o mesmo valor, como um botão da página;
- `let`, para um nome que vai receber outro valor, como um contador.

```js
const nomeDoSite = "Estante Digital";
let visitas = 0;
visitas = visitas + 1;
console.log(visitas);
```

A consola mostra `1`. O `let` só se escreve uma vez, quando se cria o nome; depois, o nome recebe outro valor sem o `let`. Cada linha acaba com um ponto e vírgula, que marca o fim de uma instrução.

Usa o `const` sempre que podes e o `let` só quando o valor muda. Se um `const` receber outro valor, o script para com um erro:

```js
const nomeDoSite = "Estante Digital";
nomeDoSite = "Outra Estante";
```

```text
Uncaught TypeError: Assignment to constant variable.
```

A mensagem quer dizer "atribuição a uma variável constante". Se vires este erro, o nome devia ter sido criado com `let`, ou a linha está a mudar um nome que não devia mudar.

Os nomes do JavaScript não levam hífen, porque o `-` é o sinal de menos, e `botao-modo` seria uma conta. Um nome com várias palavras junta-as, e cada palavra a partir da segunda começa por maiúscula, como `botaoModo`. No HTML, um `id` pode ter hífen, como `id="botao-modo"`.

### O JavaScript usa chavetas e ponto e vírgula

Já sabes decidir com um `if` em Python. Em JavaScript, a lógica é a mesma, e muda a forma de a escrever. Vê a mesma decisão nas duas linguagens:

```python
pontos = 12
if pontos >= 10:
    print("Passaste de nível")
else:
    print("Continua a jogar")
```

```js
const pontos = 12;
if (pontos >= 10) {
  console.log("Passaste de nível");
} else {
  console.log("Continua a jogar");
}
```

As duas escrevem `Passaste de nível`. Em JavaScript, a condição vai entre parênteses, e o bloco vai entre chavetas, `{` e `}`, em vez dos dois pontos e da indentação. A indentação continua a fazer-se, para o código se ler bem, mas são as chavetas que marcam o bloco. As instruções que fazem uma ação acabam com ponto e vírgula. As linhas que abrem ou fecham um bloco, como a do `if` e as chavetas, não levam.

O resto muda pouco:

| Em Python | Em JavaScript |
| --- | --- |
| `# um comentário` | `// um comentário` |
| `print("Olá")` | `console.log("Olá");` |
| `True` e `False` | `true` e `false` |
| `and`, `or` e `not` | `&&`, `\|\|` e `!` |
| `==` e `!=` | `===` e `!==` |
| `elif` | `else if` |
| `def mostrar():` | `function mostrar() { }` |

Em JavaScript, compara-se sempre com três sinais de igual. O `===` compara o valor e o tipo: `"5" === 5` dá `false`, porque um é um texto e o outro um número.

<details>
<summary>Para ires mais longe: o == com dois sinais</summary>

O JavaScript também tem o `==`, com dois sinais, que antes de comparar tenta converter os dois valores para o mesmo tipo. Por isso, `"5" == 5` dá `true`. Essas conversões têm regras difíceis de prever, e o código das aulas usa sempre o `===`.

</details>

### Os textos juntam-se com o acento grave

Em Python, escrevias `print("Visitas:", visitas)`, e o `print` juntava o texto e o número. Para mudar o texto de um elemento, o JavaScript precisa de um só texto, já junto.

Uma forma é o `+`, que junta dois textos: `"Visitas: " + visitas` dá `"Visitas: 1"`. A outra é escrever o texto entre dois acentos graves, `` ` ``, no lugar das aspas, e pôr o valor dentro de `${` e `}`:

```js
let visitas = 3;
console.log(`Visitas: ${visitas}`);
```

A consola mostra `Visitas: 3`. Com o acento grave, o texto lê-se como vai aparecer, com os valores no sítio onde entram. É a forma que o código das aulas usa.

No teclado português do Windows, o acento grave está na tecla do acento agudo, ao lado do `+`, com Shift. Se não aparecer logo, carrega a seguir na barra de espaços. Com o acento agudo, `´`, no lugar do grave, a consola mostra `SyntaxError: Invalid or unexpected token`.

Cuidado com o `+` quando um dos valores é um texto. `"3" + 4` não dá `7`. Dá `"34"`, porque o JavaScript transforma o 4 em texto e junta os dois.

### Uma função com nome guarda um bloco de código

Um botão pode ser carregado muitas vezes, e o código tem de correr de cada vez. Em Python, um bloco que se repete fica numa função, com `def`. Em JavaScript, a função escreve-se com `function`, o nome, os parâmetros entre parênteses e o bloco entre chavetas:

```js
/**
 * Escreve na consola uma saudação para a pessoa indicada.
 * @param {string} nome o nome da pessoa
 */
function saudar(nome) {
  console.log(`Olá, ${nome}.`);
}

saudar("Rita");
saudar("Tiago");
```

A consola mostra `Olá, Rita.` e depois `Olá, Tiago.`. A função só corre quando é chamada, com o nome e os parênteses, como em Python. O comentário de cima, entre `/**` e `*/`, faz o papel da docstring: diz para que serve a função e o que é cada parâmetro. O `return` existe e funciona como em Python, mas as funções deste tema mudam a página e não precisam de devolver nada.

<details>
<summary>Para ires mais longe: as funções seta</summary>

Vais encontrar na Internet funções escritas com uma seta, como `const saudar = (nome) => { console.log(nome); };`. Fazem quase o mesmo e são mais curtas. Nas aulas usamos primeiro as funções com nome, porque o nome diz o que a função faz e aparece nas mensagens de erro.

</details>

## Parte 3: Mudar a página

### O `querySelector` encontra um elemento

Para mudar o título da página, o script tem primeiro de o encontrar no DOM, a árvore que o browser construiu.

O DOM da página chama-se `document` no JavaScript, e o `document.querySelector` procura nele um elemento com um seletor. Os seletores são os do CSS: `h1` escolhe pelo elemento, `.grupos` pela classe, e `#botao-modo` pelo `id`. O `id` é o atributo do tema 02 que dá um nome único a um elemento da página. O cardinal, `#`, diz que é um `id`:

```html
<button id="botao-modo">Modo escuro</button>
```

```js
const titulo = document.querySelector("h1");
const grupos = document.querySelector(".grupos");
const botaoModo = document.querySelector("#botao-modo");
```

O `querySelector` devolve o primeiro elemento que corresponde ao seletor, e guarda-se num `const`, porque esse nome aponta sempre para o mesmo elemento. Se nenhum elemento corresponder, devolve `null`, que quer dizer "nada". Experimenta na consola da Estante: `document.querySelector("h1")` mostra o título, e se passares o rato por cima da resposta, o título fica pintado na página. Com um seletor que não existe, como `document.querySelector("#botao-azul")`, a resposta é `null`.

Rever: [Atributos](02-html-e-semantica.md#atributos).

### O `textContent` muda o texto

Encontraste o título. Agora queres que ele diga outra coisa.

O `textContent` é uma **propriedade** do elemento: um valor que o elemento guarda, escrito a seguir ao nome dele e a um ponto, como `titulo.textContent`. É o texto que está lá dentro, e lê-se e muda-se com um sinal de igual:

```js
const titulo = document.querySelector("h1");
console.log(titulo.textContent);
titulo.textContent = "A Estante da turma";
```

A consola mostra o texto antigo, `Recomendados pela turma`, e a página passa a mostrar o novo. O ficheiro `index.html` não mudou: mudou o DOM. Quando recarregas a página, o título volta ao que está no ficheiro.

Antes de leres a resposta, prevê: o que aparece no título com `titulo.textContent = "<b>Olá</b>";`? Aparece `<b>Olá</b>`, com os sinais `<` e `>`, e não a palavra a negrito. O `textContent` põe o texto na página tal como está, sem o ler como HTML.

### O `classList` muda o aspeto, com as regras do CSS

Queres que um cartão da Estante fique em destaque, com outra cor. O aspeto é trabalho do CSS, e o JavaScript não precisa de saber cores. Basta-lhe pôr no elemento uma classe que já tem uma regra no CSS:

```css
/* Um cartão em destaque: borda dourada e fundo amarelo-claro. */
.cartoes .destaque {
  border-color: #b8860b;
  background-color: #fff6d6;
}
```

```js
const primeiroCartao = document.querySelector(".cartoes li");
primeiroCartao.classList.add("destaque");
```

O primeiro cartão fica com a borda dourada e o fundo amarelo-claro. Uma regra só com `.destaque` não chegava. A regra `.cartoes li` dá a borda e o fundo a todos os cartões, é mais específica e ganhava. Rever: [A especificidade: o seletor mais preciso ganha](03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

O `classList` é a lista das classes de um elemento. Neste tema usamos quatro das suas operações:

| Operação | O que faz |
| --- | --- |
| `classList.add("destaque")` | Põe a classe, se ainda não estiver lá |
| `classList.remove("destaque")` | Tira a classe, se estiver lá |
| `classList.toggle("destaque")` | Põe a classe, se não estiver, ou tira-a, se estiver |
| `classList.contains("destaque")` | Não muda nada: dá `true` se a classe está lá, e `false` se não está |

```mermaid
flowchart LR
    js["O JavaScript põe a classe destaque"] --> classe["O cartão tem a classe destaque"]
    css["A regra .cartoes .destaque do CSS"] --> classe
    classe --> aspeto["O browser desenha o cartão dourado"]
```

O desenho mostra a divisão do trabalho. O JavaScript decide quando o cartão tem a classe, e o CSS decide como fica um cartão com essa classe. Para mudar a cor do destaque, mexes só no CSS. O nome da classe tem de ser igual nos dois sítios, com as mesmas maiúsculas e minúsculas.

## Parte 4: Responder a um clique

### O `addEventListener` liga um clique a uma função

Até aqui, o script mudava a página uma vez, quando ela abria. Num botão, o código tem de correr quando a pessoa carrega, e de cada vez que carrega.

Um clique é um **evento**: uma coisa que acontece na página e a que o script pode responder, como carregar num botão ou numa tecla. O `addEventListener` diz ao botão que função chamar quando o evento acontece. Lembras-te do botão "Gostar", do tema 01? Fica assim, com uma função com nome:

```html
<button id="botao-gostar">Gostar</button>
<p id="contador">Gostos: 0</p>
```

```js
const botaoGostar = document.querySelector("#botao-gostar");
const contador = document.querySelector("#contador");
let gostos = 0;

/**
 * Conta mais um gosto e mostra o total no parágrafo do contador.
 */
function gostar() {
  gostos = gostos + 1;
  contador.textContent = `Gostos: ${gostos}`;
}

// A função passa-se pelo nome, sem parênteses: o botão é que a chama, em cada clique.
botaoGostar.addEventListener("click", gostar);
```

O `"click"` é o nome do evento, e o `gostar` é a função. Quando a página abre, o script corre de cima a baixo, encontra os elementos e liga o botão, mas a função `gostar` ainda não correu. Só corre quando alguém carrega. Seguindo três cliques:

| Clique | `gostos` antes | `gostos` depois | O parágrafo mostra |
| --- | --- | --- | --- |
| A página abre | não existe | 0 | `Gostos: 0` |
| 1.º clique | 0 | 1 | `Gostos: 1` |
| 2.º clique | 1 | 2 | `Gostos: 2` |
| 3.º clique | 2 | 3 | `Gostos: 3` |

```mermaid
flowchart LR
    clique["O clique no botão"] --> funcao["A função gostar"]
    funcao --> dados["O gostos sobe um"]
    dados --> dom["O textContent do parágrafo muda"]
    dom --> ecra["O browser desenha o número novo"]
```

É este o caminho de qualquer clique. O evento chama a função, a função muda os dados e o DOM, e o browser desenha o que mudou. Um `button` também responde a Enter e à barra de espaços, e quem usa só o teclado consegue carregar nele. Uma caixa genérica, como um `div`, não responderia.

### Mostrar e esconder é pôr e tirar uma classe

Numa página de perguntas, a resposta de cada pergunta está escondida até a pessoa carregar em "Mostrar a resposta". Depois, o mesmo botão volta a escondê-la, e o texto dele muda para dizer o que vai fazer.

Esconder é uma regra do CSS, numa classe. Mostrar e esconder é pôr e tirar essa classe, com o `toggle`:

```html
<p>Que linguagem dá o comportamento a uma página?</p>
<p id="resposta" class="escondido">O JavaScript.</p>
<button id="botao-resposta">Mostrar a resposta</button>
```

```css
/* Um elemento com esta classe não aparece na página. */
.escondido {
  display: none;
}
```

```js
const resposta = document.querySelector("#resposta");
const botaoResposta = document.querySelector("#botao-resposta");

/**
 * Mostra a resposta, se estiver escondida, ou esconde-a, se estiver à vista.
 * Muda também o texto do botão, para dizer o que faz o clique seguinte.
 */
function mostrarOuEsconder() {
  resposta.classList.toggle("escondido");

  if (resposta.classList.contains("escondido")) {
    botaoResposta.textContent = "Mostrar a resposta";
  } else {
    botaoResposta.textContent = "Esconder a resposta";
  }
}

botaoResposta.addEventListener("click", mostrarOuEsconder);
```

O parágrafo da resposta começa com a classe `escondido`, e por isso não aparece. No primeiro clique, o `toggle` tira a classe, a resposta aparece e o botão passa a dizer "Esconder a resposta". No segundo, o `toggle` volta a pôr a classe, e tudo volta ao início. O `if` pergunta ao `contains` em que estado ficou o parágrafo, depois do `toggle`, e escolhe o texto do botão.

<details>
<summary>Para ires mais longe: o details mostra e esconde sem JavaScript</summary>

Para uma resposta que se mostra e se esconde, o HTML tem o elemento `details`, com o `summary` lá dentro. Faz o mesmo sem uma linha de JavaScript. São os blocos "Para ires mais longe" destes guias. O JavaScript faz falta quando o que se mostra está noutro sítio da página, ou quando o mesmo clique muda mais do que uma coisa.

</details>

### Um botão desligado não responde

Num site, o botão "Gostar" só deve contar um gosto por pessoa. Depois do primeiro clique, o botão tem de deixar de responder.

Um botão desligado não responde a cliques, não recebe o foco do teclado e, no browser, aparece mais claro. No HTML, desliga-se com o atributo `disabled`. No JavaScript, o botão tem a propriedade `disabled`, que se muda com `true` ou `false`:

```js
const botaoGostar = document.querySelector("#botao-gostar");
const contador = document.querySelector("#contador");

/**
 * Regista o gosto e desliga o botão, para não se poder gostar duas vezes.
 */
function gostarUmaVez() {
  contador.textContent = "Gostaste desta página.";
  botaoGostar.textContent = "Gostaste";
  botaoGostar.disabled = true;
}

botaoGostar.addEventListener("click", gostarUmaVez);
```

Depois do primeiro clique, o parágrafo diz `Gostaste desta página.`, e o botão passa a dizer "Gostaste" e fica desligado. Os cliques seguintes não fazem nada. Para voltar a ligar um botão, escreve-se `botao.disabled = false;`. Um botão que começa desligado leva o atributo no HTML, como `<button id="botao-gostar" disabled>Gostar</button>`, e o script liga-o quando chegar a altura.

### Uma condição decide se a página muda

Na Estante, um recurso com 10 votos da turma ou mais merece destaque. Quando a página abre, o script olha para os votos e decide se o cartão fica em destaque.

Juntas três coisas que já sabes: os dados, a condição e a mudança no DOM.

```js
// Os dados: quantos votos da turma teve o primeiro livro.
const votosDoLivro = 14;
const primeiroCartao = document.querySelector(".cartoes li");

// A condição decide se o DOM muda. Com menos de 10 votos, o cartão fica como estava.
if (votosDoLivro >= 10) {
  primeiroCartao.classList.add("destaque");
}
```

Com 14 votos, a condição dá `true`, e o cartão fica com a classe `destaque`. Com 7, dava `false`, e o cartão ficava como estava. Com 10, o caso da fronteira, dava `true`, por causa do `>=`. Para testar uma condição destas, experimenta um valor de cada lado da fronteira e a própria fronteira, como fazias em Python.

### O ponto de paragem para o código a meio

Às vezes, o script corre sem erros na consola, mas a página faz outra coisa. Para perceber porquê, era preciso ver o código a correr, linha a linha, com os valores de cada nome.

Um **ponto de paragem** é uma marca numa linha do script que faz o browser parar antes de a correr. Com o código parado, vês o valor de cada nome e avanças uma linha de cada vez.

Os pontos de paragem estão no separador Sources das ferramentas do programador. Abres lá o teu ficheiro `.js` e carregas no número da linha onde queres parar, que fica marcado a azul. No clique seguinte do botão, o código para nessa linha, e a página mostra por cima `Paused in debugger`, que quer dizer "parado no depurador". Passar o rato por cima de um nome mostra o valor que ele tem nesse momento. Por exemplo, parado na linha `gostos = gostos + 1;`, o `gostos` ainda tem o valor de antes do clique.

Com o código parado, usas dois botões:

| Botão | Tecla | O que faz |
| --- | --- | --- |
| Step over, uma seta curva por cima de um ponto | F10, ou Cmd+' no Mac | Corre só a linha pintada e para na seguinte |
| Resume, um triângulo | F8, ou Cmd+\ no Mac | Continua até ao fim, ou até ao próximo ponto de paragem |

Para tirar o ponto de paragem, carrega outra vez no número da linha. Esquecer um ponto de paragem ligado é comum: a página parece presa, e o código está só à espera do Resume.

## Exemplo guiado: a Estante Digital com modo escuro e vista compacta

A página inicial da Estante Digital ganha dois botões. "Modo escuro" muda as cores da página e passa a dizer "Modo claro". "Vista compacta" esconde as descrições dos seis recursos, para se verem todos de uma vez, e passa a dizer "Vista completa". Os ficheiros completos estão na pasta [estante-digital-com-javascript](../exemplos/frontend/estante-digital-com-javascript/README.md) dos exemplos, que parte da [Estante Digital acessível](../exemplos/frontend/estante-digital-acessivel/README.md).

### Passo 1: O que muda em cada botão

Antes do código, decide-se o que cada clique muda. Nos dois botões, o clique põe ou tira uma classe e muda o texto do próprio botão:

| Botão | A classe | Onde fica a classe | O que o CSS faz com ela |
| --- | --- | --- | --- |
| Modo escuro | `escuro` | No `body` | Troca as cores do site |
| Vista compacta | `compacta` | Na caixa dos grupos, `.grupos` | Esconde as descrições lá dentro |

A classe `compacta` fica na caixa de fora, e não em cada cartão. Assim, uma só classe muda os seis cartões de uma vez, e o CSS, com o seletor descendente, encontra as descrições lá dentro. Rever: [O seletor descendente](03-css-e-flexbox.md#o-seletor-descendente).

### Passo 2: Os botões e as descrições no HTML

Em `index.html`, por baixo do parágrafo do início, entram os dois botões. Ficam numa caixa, para o CSS os pôr lado a lado. São `button`, porque fazem uma ação na página e não levam a outro sítio. O `id` de cada um é o nome por onde o script o vai encontrar:

```html
<div class="opcoes">
  <button id="botao-modo">Modo escuro</button>
  <button id="botao-vista">Vista compacta</button>
</div>
```

Para o CSS poder esconder as descrições sem esconder os nomes, cada descrição passa para dentro de um `span` com a classe `descricao`. O `span` é uma caixa em linha, que não muda nada no aspeto:

```html
<li>
  Pequeno dicionário de HTML<span class="descricao">: as etiquetas mais usadas, com exemplos.</span>
</li>
```

### Passo 3: As regras do CSS

O aspeto de cada estado escreve-se primeiro no CSS. No `estilos.css`, antes da media query, entram as regras do modo escuro e da vista compacta:

```css
/* O modo escuro: o estante.js põe a classe "escuro" no body.
   As cores do site estão em variáveis, e por isso basta dar-lhes outros
   valores: todas as regras que as usam mudam de uma vez. */
.escuro {
  --cor-texto: #e8e8e8;
  --cor-fundo: #161a20;
  --cor-cartao: #222833;
  --cor-borda: #3b4655;
  --cor-linha-ficha: #ff7a7a;
  --cor-ficha-livro: #3a3522;
  --cor-ficha-video: #1f2c42;
  --cor-ficha-sitio: #203526;
}

/* No modo escuro, no conteúdo principal, a cor principal passa a um
   azul-claro, porque o azul escuro quase não se via no fundo escuro.
   O cabeçalho fica fora do main e guarda o azul escuro, onde o texto
   branco já se lê bem. */
.escuro main {
  --cor-principal: #9cc3ff;
}

/* As ligações do conteúdo principal na cor principal. Sem esta regra,
   ficavam com o azul do browser, que no fundo escuro quase não se lê. */
.escuro main a {
  color: var(--cor-principal);
}

/* A vista compacta: o estante.js põe a classe "compacta" na caixa dos
   grupos, e esta regra esconde todas as descrições que estão lá dentro.
   Com uma só classe na caixa de fora, mudam os seis cartões de uma vez. */
.compacta .descricao {
  display: none;
}
```

No `.escuro`, as fichas passam a amarelo, azul e verde escuros, e a linha vermelha a um vermelho mais claro. O de antes via-se pouco nas fichas escuras, com 2,8 a 3,2 de contraste, e o novo tem 4,9 a 5,6.

O ficheiro completo tem também a regra da caixa `.opcoes`, que põe os botões lado a lado, e a dos próprios botões. A moldura do foco dos botões é igual à das ligações.

As regras ainda não fazem nada, porque nenhum elemento tem estas classes. Para as experimentar antes do JavaScript, abre a página e o separador Elements. Carrega com o botão direito no `<body>`, escolhe Add attribute e escreve `class="escuro"`. A página fica escura: o CSS está certo. Recarrega, e volta tudo ao que estava. Rever: [As variáveis de CSS](03-css-e-flexbox.md#as-variáveis-de-css).

O contraste confirma-se como no tema 05, com o `background-image` desligado, porque o fundo tem a folha quadriculada. O texto claro tem 14,3 no fundo e pelo menos 10 nas fichas. O azul-claro dos títulos e das ligações tem 9,7 no fundo e pelo menos 6,8 nas fichas. Passam todos os 4,5 pedidos.

### Passo 4: O script ligado

No `head` do `index.html`, a seguir ao `link` da folha de estilos, entra a ligação ao script:

```html
<script src="estante.js" defer></script>
```

Cria-se o `estante.js` ao lado do `index.html`, com uma primeira versão que só confirma que o script corre:

```js
// estante.js: o comportamento da página inicial da Estante Digital.
console.log("O estante.js está a correr.");
```

Abre-se a página e a consola: aparece `O estante.js está a correr.`, com `estante.js:2` à direita. O script está ligado. Só a página inicial se liga ao `estante.js`, porque só ela tem os botões.

### Passo 5: Encontrar os elementos

A linha do `console.log` sai, e o comentário do início passa a dizer o papel do ficheiro. Por baixo dele entra o que o script precisa de encontrar: o `body`, a caixa dos grupos e os dois botões.

```js
// estante.js: o comportamento da página inicial da Estante Digital.
// Liga os dois botões da página a duas funções: o modo escuro e a vista
// compacta. Só a página inicial se liga a este ficheiro, com
// <script src="estante.js" defer>, porque só ela tem os botões.

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
// Ficam em const porque cada nome aponta sempre para o mesmo elemento.
const corpo = document.querySelector("body");
const grupos = document.querySelector(".grupos");
const botaoModo = document.querySelector("#botao-modo");
const botaoVista = document.querySelector("#botao-vista");
```

Na consola, escrever `botaoModo` e carregar em Enter mostra o botão. Se a resposta for `null`, o seletor e o `id` do HTML não são iguais.

### Passo 6: O modo escuro

A seguir aos `const`, entra a função do modo escuro e a linha que a liga ao botão. O `toggle` põe ou tira a classe, e o `if` escolhe o texto do botão pelo estado em que a página ficou:

```js
/**
 * Troca entre o modo claro e o modo escuro da página.
 * Põe a classe "escuro" no body, se ela não estiver lá, ou tira-a, se estiver;
 * o CSS muda as cores. Muda também o texto do botão, para dizer o que
 * acontece no clique seguinte. Não devolve nada.
 */
function trocarModo() {
  corpo.classList.toggle("escuro");

  // Depois do toggle, a classe diz em que modo a página ficou.
  if (corpo.classList.contains("escuro")) {
    botaoModo.textContent = "Modo claro";
  } else {
    botaoModo.textContent = "Modo escuro";
  }
}

// Cada clique num botão chama a sua função, que se passa pelo nome, sem parênteses.
botaoModo.addEventListener("click", trocarModo);
```

Recarrega-se a página e carrega-se em "Modo escuro". O fundo fica escuro, o texto claro, os títulos azul-claros, e o botão diz "Modo claro". Outro clique volta tudo ao início.

### Passo 7: A vista compacta

A vista compacta segue o mesmo caminho, com a classe noutro elemento. A seguir à função `trocarModo`, entra a função `trocarVista`, e no fim do ficheiro, a linha que a liga ao segundo botão:

```js
/**
 * Troca entre a vista completa e a vista compacta dos recursos.
 * Põe ou tira a classe "compacta" na caixa dos grupos, e o CSS esconde
 * ou mostra as descrições dos seis cartões de uma vez. Muda também o
 * texto do botão. Não devolve nada.
 */
function trocarVista() {
  grupos.classList.toggle("compacta");

  if (grupos.classList.contains("compacta")) {
    botaoVista.textContent = "Vista completa";
  } else {
    botaoVista.textContent = "Vista compacta";
  }
}
```

```js
botaoVista.addEventListener("click", trocarVista);
```

O ficheiro fica com três partes, por esta ordem: os elementos, as duas funções, e as duas linhas que ligam cada botão à sua função. Lê-se de cima para baixo pela mesma ordem em que o browser o corre quando a página abre.

### Passo 8: Verificar

Com a página aberta, confirma-se:

1. "Vista compacta" deixa os seis cartões só com o nome, e o botão passa a dizer "Vista completa". Outro clique mostra as descrições outra vez.
2. Os dois botões funcionam juntos: no modo escuro, a vista compacta continua a funcionar.
3. Com a tecla Tab, o foco passa pelos dois botões, com a moldura à vista, e Enter carrega neles.
4. A consola não mostra erros.
5. Ao recarregar a página, ela volta clara e completa. O modo escuro e a vista compacta mudam o DOM, e não o ficheiro, e por isso só duram enquanto a página está aberta.

## Erros frequentes

### Cannot read properties of null, ou Cannot set properties of null

O que se vê: a consola mostra, a vermelho, `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, ou `Cannot set properties of null (setting 'textContent')`, e o botão não faz nada.

Porque acontece: o `querySelector` devolveu `null`, porque não encontrou o elemento, e o script tentou usar esse "nada". Há três causas comuns. O seletor não é igual ao `id` ou à classe do HTML, como `"#botao-modos"` em vez de `"#botao-modo"`. Ou falta o cardinal. Ou falta o `defer`, e o script correu antes de o `body` existir.

Como se corrige: carrega no nome do ficheiro, à direita da mensagem, para ver a linha. Compara o seletor com o HTML, letra a letra, e confirma o `defer` no `script`.

### … is not defined

O que se vê: `Uncaught ReferenceError: documnet is not defined`, ou outro nome no lugar do `documnet`.

Porque acontece: um nome mal escrito, que o JavaScript não conhece. Pode ser um nome da linguagem, como `documnet` em vez de `document`, ou um nome teu escrito de duas maneiras, como `botaoModo` e `botaomodo`.

Como se corrige: vai à linha que a mensagem indica e escreve o nome como foi criado, com as mesmas maiúsculas.

### A função corre logo ao abrir a página, e o clique não faz nada

O que se vê: a página abre já no modo escuro, e os cliques no botão não mudam nada.

Porque acontece: o `addEventListener` recebeu a função com parênteses, `addEventListener("click", trocarModo())`. Com os parênteses, a função corre logo, quando o script chega a essa linha, e o botão fica sem função para chamar.

Como se corrige: tira os parênteses: `addEventListener("click", trocarModo)`.

### Nada acontece, e a consola não mostra erros

O que se vê: o clique não muda nada, e a consola está limpa.

Porque acontece: o JavaScript fez o que lhe pediste, mas o pedido não era o que querias. Os casos mais comuns são três. O nome da classe é diferente no JavaScript e no CSS, como `"Escuro"` e `.escuro`. Ou um nome de propriedade está mal escrito, como `textContnet`, e o JavaScript cria uma propriedade nova em vez de dar erro. Ou o ficheiro não está ligado à página.

Como se corrige: põe um `console.log` no início da função, para ver se ela corre. Se a mensagem não aparecer, o problema está na ligação do script ou do botão. Se aparecer, segue a função com um ponto de paragem e confirma no separador Elements se a classe chegou ao elemento.

### A página fica em branco

O que se vê: a página não mostra nada, nem o título, e a consola não tem erros.

Porque acontece: falta a etiqueta de fecho, `</script>`. Sem ela, o browser julga que tudo o que vem a seguir no ficheiro faz parte do script, também o `body`, e não desenha nada.

Como se corrige: escreve `<script src="estante.js" defer></script>`, com o fecho.

## Palavras novas deste guia

- Script: um ficheiro de JavaScript que a página corre, ligado a ela com o elemento `script`.
- Consola: o separador Console das ferramentas do programador, onde o script escreve mensagens e onde aparecem os erros.
- Evento: uma coisa que acontece na página e a que o script pode responder, como um clique num botão.
- Propriedade: um valor que um elemento guarda, escrito a seguir ao nome dele e a um ponto, como `titulo.textContent`.
- Ponto de paragem: uma marca numa linha do script que faz o browser parar antes de a correr, para veres os valores.

O que se escreve no código, e o que faz:

- `<script src="estante.js" defer></script>`: liga o script à página e só o corre depois de o browser ler a página toda.
- `console.log(valor)`: escreve o valor na consola.
- `const` e `let`: criam um nome que fica sempre com o mesmo valor, ou um nome que pode receber outro valor.
- `` `Texto ${valor}` ``: um texto com um valor lá dentro, escrito entre acentos graves.
- `function nome() { }`: uma função com nome.
- `document.querySelector("seletor")`: devolve o primeiro elemento da página que corresponde ao seletor, ou `null`.
- `textContent`: o texto dentro de um elemento, que se lê e se muda.
- `classList.add`, `remove`, `toggle` e `contains`: põem, tiram, trocam ou confirmam uma classe num elemento.
- `disabled`: desliga um botão, com `true`, ou volta a ligá-lo, com `false`.
- `addEventListener("click", funcao)`: diz ao elemento que função chamar em cada clique.

## O que vem a seguir

No tema 07, o teu site guarda os seus itens numa lista, desenha um cartão por item e responde ao que escreves num campo.

## Para saber mais

- MDN, [Document: querySelector() method](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector), em inglês: o que o `querySelector` devolve, com exemplos de seletores.
- MDN, [Element: classList property](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList), em inglês: as operações do `classList`, com exemplos.
- MDN, [EventTarget: addEventListener() method](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), em inglês: o `addEventListener` e os nomes dos eventos.
- Chrome for Developers, [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript), em inglês: os pontos de paragem e os botões do separador Sources, passo a passo, com imagens.

![Rodapé](../imagens/rodape.png)
