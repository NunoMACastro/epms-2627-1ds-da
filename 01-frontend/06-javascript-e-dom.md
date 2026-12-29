![Cabeçalho](../imagens/cabecalho.png)

# JavaScript e DOM

Neste guia, a tua página passa a reagir: um clique num botão muda um texto, esconde uma parte da página ou desativa o próprio botão. Aprendes a ligar um ficheiro de JavaScript à página, a encontrar elementos do DOM e a mudá-los, e a responder a um clique. O exemplo é o Sobrevive à Noite, um site sobre os mobs, as criaturas do Minecraft, onde um botão faz cair a noite.

Usa o DOM do tema 01, os botões do tema 02 e as classes do CSS do tema 03. Do Python de Fundamentos de Programação, usa o `if`, as funções e as f-strings. Rever: [O browser constrói uma árvore, o DOM](01-web-e-planeamento.md#o-browser-constrói-uma-árvore-o-dom), [Mudar o DOM não muda o ficheiro](01-web-e-planeamento.md#mudar-o-dom-não-muda-o-ficheiro), [O seletor de classe](03-css-e-flexbox.md#o-seletor-de-classe) e [Ligação ou botão](02-html-e-semantica.md#ligação-ou-botão). Para praticar: [laboratório](laboratorios/06-javascript-e-dom-laboratorio.md) e [ficha de exercícios](exercicios/06-javascript-e-dom-exercicios.md).

## Neste guia

1. [Parte 1: O JavaScript entra na página](#parte-1-o-javascript-entra-na-página)
2. [Parte 2: A lógica do Python, com outra escrita](#parte-2-a-lógica-do-python-com-outra-escrita)
3. [Parte 3: Mudar a página](#parte-3-mudar-a-página)
4. [Parte 4: Responder a um clique](#parte-4-responder-a-um-clique)
5. [Exemplo guiado: a noite cai no Sobrevive à Noite](#exemplo-guiado-a-noite-cai-no-sobrevive-à-noite)

## Parte 1: O JavaScript entra na página

### O script liga-se no head, com defer

O Sobrevive à Noite tem um cartão por mob. O cartão diz se ele é hostil, e te ataca mal te vê, neutro, e só ataca se o provocares, ou pacífico. Diz também quantos corações tem, que são a vida dele, e o que larga quando morre. A página tem o HTML e o CSS. Para um botão fazer alguma coisa, falta o JavaScript, e o browser tem de o encontrar e de o correr.

O JavaScript escreve-se num ficheiro à parte, com a extensão `.js`, como o CSS se escreve num `.css`. A esse ficheiro chama-se **script**. A página liga-se a ele com o elemento `script`, no `head`, a seguir à folha de estilos:

```html
<head>
  <meta charset="utf-8">
  <title>Mobs | Sobrevive à Noite</title>
  <link rel="stylesheet" href="estilos.css">
  <script src="noite.js" defer></script>
</head>
```

O `src` diz onde está o ficheiro, como no `img`. Ao contrário do `link` e do `img`, o `script` tem sempre a etiqueta de fecho, `</script>`, mesmo sem nada lá dentro.

O `defer` resolve um problema de ordem. O browser lê o HTML de cima para baixo. Sem o `defer`, corre o script mal chega a esta linha, quando o `body` ainda não foi lido. O script não encontra os botões, porque ainda não existem. Com o `defer`, o browser descarrega o script logo, mas só o corre depois de ler a página toda:

```mermaid
flowchart LR
    head["Lê o head e descarrega o noite.js"] --> body["Lê o body: os títulos, os botões, os cartões"]
    body --> corre["Corre o noite.js"]
    corre --> encontra["O script encontra os botões"]
```

O desenho mostra a ordem com o `defer`. O script descarrega-se quando o browser lê o `head`, mas só corre depois do `body`, e por isso encontra tudo o que está na página.

### A consola mostra as mensagens e os erros

Ligaste o script e abriste a página, mas o JavaScript não mostra nada no ecrã por si só. Falta saber se ele correu.

A **consola** é o separador Console das ferramentas do programador. O script escreve lá com o `console.log`, como o `print` do Python escrevia no terminal:

```js
console.log("O noite.js está a correr.");
console.log(2 + 3);
```

Na consola aparecem duas linhas: `O noite.js está a correr.` e `5`. Ao lado de cada uma, à direita, aparece o ficheiro e a linha que a escreveu, como `noite.js:1`.

A consola mostra também os erros, a vermelho. Um erro diz o que correu mal e, à direita, o ficheiro e a linha onde aconteceu. Carregar nesse nome leva-te à linha. O script fica por aí, e as linhas de baixo já não correm. Quando a página não faz o que esperavas, a consola é o primeiro sítio onde vais ver.

Também podes escrever JavaScript diretamente na consola, no fim da lista, e carregar em Enter, como na consola do Python. Serve para experimentar uma linha antes de a pores no ficheiro.

## Parte 2: A lógica do Python, com outra escrita

O que sabes de Python continua a valer: as variáveis, o `if`, as comparações e as funções fazem o mesmo trabalho. Esta parte mostra só o que muda.

### O `const` não muda, o `let` muda

Em Python, qualquer variável pode receber outro valor. Em JavaScript, decides isso quando crias o nome, com uma de duas palavras:

- `const`, para um nome que fica sempre com o mesmo valor, como um botão da página;
- `let`, para um nome que vai receber outro valor, como um contador.

```js
const nomeDoSite = "Sobrevive à Noite";
let coracoes = 10;
coracoes = coracoes - 3;
console.log(coracoes);
```

A consola mostra `7`. O `let` só se escreve uma vez, quando se cria o nome; depois, o nome recebe outro valor sem o `let`. Cada instrução acaba com um ponto e vírgula.

A um nome criado com `const` chama-se constante. Em Python, escrevias as constantes em maiúsculas, para te lembrares de não as mudar. Em JavaScript, é o `const` que não deixa, e o nome escreve-se como os outros.

Usa o `const` sempre que podes e o `let` só quando o valor muda. Se um `const` receber outro valor, o script para com um erro:

```js
const nomeDoSite = "Sobrevive à Noite";
nomeDoSite = "Dorme de Dia";
```

```text
Uncaught TypeError: Assignment to constant variable.
```

A mensagem quer dizer "atribuição a uma variável constante". Se vires este erro, o nome devia ter sido criado com `let`, ou a linha está a mudar um nome que não devia mudar.

Os nomes do JavaScript não levam hífen, porque o `-` é o sinal de menos, e `botao-noite` seria uma conta. Um nome com várias palavras junta-as, e cada palavra a partir da segunda começa por maiúscula, como `botaoNoite`. No HTML, um `id` pode ter hífen, como `id="botao-noite"`.

### O JavaScript usa chavetas e ponto e vírgula

A mesma decisão, nas duas linguagens:

```python
coracoes = 3
if coracoes <= 3:
    print("Foge e come qualquer coisa")
else:
    print("Ainda aguentas")
```

```js
const coracoes = 3;
if (coracoes <= 3) {
  console.log("Foge e come qualquer coisa");
} else {
  console.log("Ainda aguentas");
}
```

As duas escrevem `Foge e come qualquer coisa`. Em JavaScript, a condição vai entre parênteses, e o bloco vai entre chavetas, `{` e `}`, em vez dos dois pontos e da indentação. A indentação continua a fazer-se, para o código se ler bem, mas são as chavetas que marcam o bloco. As linhas que abrem ou fecham um bloco, como a do `if` e as chavetas, não levam ponto e vírgula.

O resto muda pouco:

| Em Python | Em JavaScript |
| --- | --- |
| `# um comentário` | `// um comentário` |
| `print("Olá")` | `console.log("Olá");` |
| `True` e `False` | `true` e `false` |
| `and`, `or` e `not` | `&&`, `\|\|` e `!` |
| `==` e `!=` | `===` e `!==` |
| `elif` | `else if` |
| `int("5")` | `Number("5")` |

Em JavaScript, compara-se sempre com três sinais de igual. O `===` compara o valor e o tipo: `"5" === 5` dá `false`, porque um é um texto e o outro um número.

<details>
<summary>Para ires mais longe: o == com dois sinais</summary>

O JavaScript também tem o `==`, com dois sinais, que antes de comparar tenta converter os dois valores para o mesmo tipo. Por isso, `"5" == 5` dá `true`. Essas conversões têm regras difíceis de prever, e o código das aulas usa sempre o `===`.

</details>

### Os textos juntam-se com o acento grave

Para mudar o texto de um elemento, o JavaScript precisa de um só texto, já com os valores lá dentro. Em Python, fazias isso com uma f-string. Em JavaScript, o texto escreve-se entre dois acentos graves, `` ` ``, no lugar das aspas, e cada valor vai dentro de `${` e `}`:

| Em Python | Em JavaScript | O resultado, com 7 corações |
| --- | --- | --- |
| `f"Corações: {coracoes}"` | `` `Corações: ${coracoes}` `` | `Corações: 7` |

Há duas diferenças: não há `f` antes do texto, e a chaveta leva um `$` à frente. Se usares aspas no lugar dos acentos graves, não há troca nenhuma, e aparece `Corações: ${coracoes}`, tal e qual.

No teclado português do Windows, o acento grave está na tecla do acento agudo, ao lado do `+`, com Shift. Se não aparecer logo, carrega a seguir na barra de espaços. Com o acento agudo, `´`, no lugar do grave, a consola mostra `SyntaxError: Invalid or unexpected token`.

Também podes juntar textos com o `+`, como em Python: `"Corações: " + coracoes` dá `"Corações: 7"`. Mas cuidado quando um dos valores é um texto. Em Python, `"3" + 4` dava erro. Em JavaScript, dá `"34"`, porque o 4 passa a texto e os dois juntam-se. A consola não avisa.

### Uma função com nome guarda um bloco de código

Uma função em JavaScript escreve-se com `function`, em vez de `def`, e com o bloco entre chavetas. Os parâmetros, os argumentos e o `return` funcionam como em Python. Esta diz se podes dormir na cama. Só dá de noite, e sem nenhum mob hostil por perto:

```python
def podes_dormir(noite, hostil_por_perto):
    """Diz se podes dormir: é de noite e não há um mob hostil por perto."""
    return noite and not hostil_por_perto
```

```js
/**
 * Diz se podes dormir: é de noite e não há um mob hostil por perto.
 * @param {boolean} noite true se é de noite
 * @param {boolean} hostilPorPerto true se há um mob hostil por perto
 * @returns {boolean} true se podes dormir, false se não
 */
function podesDormir(noite, hostilPorPerto) {
  return noite && !hostilPorPerto;
}

console.log(podesDormir(true, false));
console.log(podesDormir(true, true));
console.log(podesDormir(false, false));
```

A consola mostra um valor por chamada:

| Chamada | `noite` | `!hostilPorPerto` | Devolve |
| --- | --- | --- | --- |
| `podesDormir(true, false)` | `true` | `true` | `true` |
| `podesDormir(true, true)` | `true` | `false` | `false` |
| `podesDormir(false, false)` | `false` | `true` | `false` |

O comentário de cima, entre `/**` e `*/`, faz o papel da docstring. Fica antes da função, e não lá dentro. A primeira linha diz para que ela serve. Depois, há uma linha `@param` por parâmetro, com o tipo entre chavetas, o nome e o que é. A `@returns` diz o que a função devolve. Os tipos são o `string`, para textos, o `number`, para números com ou sem casas decimais, e o `boolean`, para `true` ou `false`. Uma função sem `return` devolve `undefined`, que faz o papel do `None`. Neste tema, a maior parte das funções muda a página e não precisa de devolver nada.

<details>
<summary>Para ires mais longe: as funções seta</summary>

Vais encontrar na Internet funções escritas com uma seta, como `const saudar = (nome) => { console.log(nome); };`. Fazem quase o mesmo e são mais curtas. Nas aulas usamos primeiro as funções com nome, porque o nome diz o que a função faz e aparece nas mensagens de erro.

</details>

## Parte 3: Mudar a página

### O `querySelector` encontra um elemento

Para mudar o título da página, o script tem primeiro de o encontrar no DOM, a árvore que o browser construiu.

O DOM da página chama-se `document` no JavaScript, e o `document.querySelector` procura nele um elemento com um seletor. Os seletores são os do CSS: `h1` escolhe pelo elemento, `.cartoes` pela classe, e `#botao-noite` pelo `id`. O `id` é um atributo que dá a um elemento um nome só dele: não há dois elementos com o mesmo `id` na página. O cardinal, `#`, diz que é um `id`:

```html
<button id="botao-noite">Anoitecer</button>
```

```js
const titulo = document.querySelector("h1");
const cartoes = document.querySelector(".cartoes");
const botaoNoite = document.querySelector("#botao-noite");
```

O `querySelector` devolve o primeiro elemento que corresponde ao seletor, e guarda-se num `const`, porque esse nome aponta sempre para o mesmo elemento. Se nenhum elemento corresponder, devolve `null`, que quer dizer "nada":

| Na consola do Sobrevive à Noite | Resposta |
| --- | --- |
| `document.querySelector("h1")` | O título. Com o rato por cima da resposta, fica pintado na página |
| `document.querySelector(".cartoes li")` | O primeiro cartão, o do Creeper, e não os seis |
| `document.querySelector("#botao-dia")` | `null`, porque nenhum elemento tem este `id` |
| `document.querySelector("botao-noite")` | `null`, porque falta o cardinal, e o browser procura uma etiqueta `botao-noite` |

### O `textContent` muda o texto

Encontraste o título. Agora queres que ele diga outra coisa.

O `textContent` é uma **propriedade** do elemento: um valor que o elemento guarda, escrito a seguir ao nome dele e a um ponto, como `titulo.textContent`. Não é uma propriedade do CSS, que se escreve no `estilos.css`: esta vive no JavaScript. É o texto que está lá dentro. Lê-se pelo nome, e muda-se com um sinal de igual:

```js
const titulo = document.querySelector("h1");
console.log(titulo.textContent);
titulo.textContent = "Ninguém dorme esta noite";
```

A consola mostra o texto antigo, `Quem podes encontrar esta noite`, e a página passa a mostrar o novo. O ficheiro `index.html` não mudou: mudou o DOM. Quando recarregas a página, o título volta ao que está no ficheiro.

Antes de leres a resposta, prevê: o que aparece no título com `titulo.textContent = "<b>Corre</b>";`? Aparece `<b>Corre</b>`, com os sinais `<` e `>`, e não a palavra a negrito. O `textContent` põe o texto na página tal como está, sem o ler como HTML.

### O `classList` muda o aspeto, com as regras do CSS

Queres que um cartão fique em alerta, com a borda vermelha. O aspeto é trabalho do CSS, e o JavaScript não precisa de saber cores. Basta-lhe pôr no elemento uma classe que já tem uma regra no CSS:

```css
/* Um cartão em alerta: borda vermelha a toda a volta e fundo claro. */
.cartoes .alerta {
  border-color: #ff3b3b;
  background-color: #ffe9e6;
}
```

```js
const primeiroCartao = document.querySelector(".cartoes li");
primeiroCartao.classList.add("alerta");
```

O cartão do Creeper fica com a borda vermelha e o fundo claro. Uma regra só com `.alerta` não chegava. A regra `.cartoes li` dá a borda e o fundo a todos os cartões, é mais específica e ganhava. Rever: [A especificidade: o seletor mais preciso ganha](03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

O `classList` é a lista das classes de um elemento. Neste tema usamos quatro das suas operações:

| Operação | O que faz |
| --- | --- |
| `classList.add("alerta")` | Põe a classe, se ainda não estiver lá |
| `classList.remove("alerta")` | Tira a classe, se estiver lá |
| `classList.toggle("alerta")` | Põe a classe, se não estiver, ou tira-a, se estiver |
| `classList.contains("alerta")` | Não muda nada: dá `true` se a classe está lá, e `false` se não está |

```mermaid
flowchart LR
    js["O JavaScript põe a classe alerta"] --> classe["O cartão tem a classe alerta"]
    classe --> aspeto["O browser desenha a borda vermelha"]
    css["A regra .cartoes .alerta do CSS"] --> aspeto
```

O desenho mostra a divisão do trabalho. O JavaScript decide quando o cartão tem a classe, e o CSS decide como fica um cartão com essa classe. Para mudar a cor do alerta, mexes só no CSS. O nome da classe tem de ser igual nos dois sítios, com as mesmas maiúsculas e minúsculas.

## Parte 4: Responder a um clique

### O `addEventListener` liga um clique a uma função

Até aqui, o script mudava a página uma vez, quando ela abria. Num botão, o código tem de correr quando a pessoa carrega, e de cada vez que carrega.

Um clique é um **evento**: uma coisa que acontece na página e a que o script pode responder, como carregar num botão ou numa tecla. O `addEventListener` diz ao botão que função chamar quando o evento acontece. Este botão tira um coração em cada clique:

```html
<button id="botao-golpe">Levar um golpe</button>
<p id="vida">Corações: 10</p>
```

```js
const botaoGolpe = document.querySelector("#botao-golpe");
const textoVida = document.querySelector("#vida");
let coracoes = 10;

/**
 * Tira um coração e mostra na página os que restam.
 */
function levarGolpe() {
  coracoes = coracoes - 1;
  textoVida.textContent = `Corações: ${coracoes}`;
}

// Dá-se só o nome da função, sem parênteses: quem a chama é o botão, em cada clique.
botaoGolpe.addEventListener("click", levarGolpe);
```

O `"click"` é o nome do evento, e o `levarGolpe` é a função. Quando a página abre, o script corre de cima a baixo, encontra os elementos e liga a função ao botão. A `levarGolpe` ainda não correu: só corre quando alguém carrega. Seguindo três cliques:

| Clique | `coracoes` antes | `coracoes` depois | O parágrafo mostra |
| --- | --- | --- | --- |
| A página abre | não existe | 10 | `Corações: 10` |
| 1.º clique | 10 | 9 | `Corações: 9` |
| 2.º clique | 9 | 8 | `Corações: 8` |
| 3.º clique | 8 | 7 | `Corações: 7` |

```mermaid
flowchart LR
    clique["O clique no botão"] --> funcao["A função levarGolpe"]
    funcao --> dados["O coracoes desce um"]
    dados --> dom["O textContent do parágrafo muda"]
    dom --> ecra["O browser desenha o número novo"]
```

É este o caminho de qualquer clique. O evento chama a função, a função muda os dados e o DOM, e o browser desenha o que mudou. O botão "Gostar" do tema 01 seguia o mesmo caminho. Um `button` também responde a Enter e à barra de espaços, e quem usa só o teclado consegue carregar nele. Uma caixa genérica, como um `div`, não responderia.

### A função muda um `let` criado fora dela

Entre o primeiro clique e o segundo, a função `levarGolpe` acabou. Alguma coisa tem de se lembrar de que já só há 9 corações.

É por isso que o `let coracoes = 10;` está fora da função. Essa linha corre uma vez, quando a página abre, e o `coracoes` fica a existir enquanto ela estiver aberta. Cada clique encontra o valor que o anterior deixou. Se a linha estivesse dentro da função, cada clique criava um `coracoes` novo, outra vez a 10:

```js
/**
 * Versão errada: os corações voltam a 10 no início de cada clique.
 */
function levarGolpe() {
  let coracoes = 10;
  coracoes = coracoes - 1;
  textoVida.textContent = `Corações: ${coracoes}`;
}
```

| Clique | Com o `let` fora da função | Com o `let` dentro da função |
| --- | --- | --- |
| 1.º | `Corações: 9` | `Corações: 9` |
| 2.º | `Corações: 8` | `Corações: 9` |
| 3.º | `Corações: 7` | `Corações: 9` |

A versão errada acerta no primeiro clique e não dá erro nenhum na consola. Por isso, um contador testa-se sempre com dois cliques ou mais.

No Python das aulas, uma função usava só os seus parâmetros e as suas variáveis locais, e o que mudava saía com o `return`. Se uma função escrevesse `coracoes = coracoes - 1` sem ter um `coracoes` seu, o programa parava. Em JavaScript não para: a função procura o nome fora dela e muda-o. Numa página isto faz falta, porque quem chama a função é o botão, e o botão não guarda o que ela devolver.

A regra é esta: o que a página tem de se lembrar entre dois cliques cria-se fora da função. O que só serve durante um clique cria-se lá dentro.

### Mostrar e esconder é pôr e tirar uma classe

Numa página de perguntas, a resposta de cada pergunta está escondida até a pessoa carregar em "Mostrar a resposta". Depois, o mesmo botão volta a escondê-la, e o texto dele muda para dizer o que vai fazer.

Esconder é uma regra do CSS, numa classe. Mostrar e esconder é pôr e tirar essa classe, com o `toggle`:

```html
<p>De que animal foge um Creeper?</p>
<p id="resposta" class="escondido">De um gato.</p>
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

O parágrafo da resposta começa com a classe `escondido`, e por isso não aparece. Em cada clique, o `toggle` muda a classe primeiro, e só depois o `if` pergunta em que estado ela ficou:

| Clique | Depois do `toggle` | O `contains` dá | O botão diz |
| --- | --- | --- | --- |
| A página abre | tem a classe | ainda não correu | Mostrar a resposta |
| 1.º clique | não tem a classe | `false` | Esconder a resposta |
| 2.º clique | tem a classe | `true` | Mostrar a resposta |

Com o `if` antes do `toggle`, o botão ficava com os textos trocados, porque a pergunta era feita sobre o estado antigo.

<details>
<summary>Para ires mais longe: o details mostra e esconde sem JavaScript</summary>

Para uma resposta que se mostra e se esconde, o HTML tem o elemento `details`, com o `summary` lá dentro. Faz o mesmo sem uma linha de JavaScript. São os blocos "Para ires mais longe" destes guias. O JavaScript faz falta quando o que se mostra está noutro sítio da página, ou quando o mesmo clique muda mais do que uma coisa.

</details>

### Um botão desativado não responde

O botão "Levar um golpe" tem um problema. Ao décimo clique ficas com 0 corações, e ao décimo primeiro a página mostra `Corações: -1`. Sem corações, o botão tem de deixar de responder.

Um botão desativado não responde a cliques, não recebe o foco do teclado e, no browser, aparece mais claro. No HTML, desativa-se com o atributo `disabled`, que em inglês quer dizer isso mesmo. No JavaScript, o botão tem a propriedade `disabled`, que se muda com `true` ou `false`:

```js
/**
 * Tira um coração e mostra os que restam. Quando chega a 0, desativa o botão.
 */
function levarGolpe() {
  coracoes = coracoes - 1;
  textoVida.textContent = `Corações: ${coracoes}`;

  if (coracoes === 0) {
    botaoGolpe.textContent = "Fim do jogo";
    botaoGolpe.disabled = true;
  }
}
```

| Cliques | O parágrafo | O botão |
| --- | --- | --- |
| 9 | `Corações: 1` | Levar um golpe, ativo |
| 10 | `Corações: 0` | Fim do jogo, desativado |
| 11 | `Corações: 0`, porque o botão já não chama a função | Fim do jogo, desativado |

Para voltar a ativar um botão, escreve-se `botaoGolpe.disabled = false;`. Um botão que começa desativado leva o atributo no HTML, como `<button id="botao-curar" disabled>Curar</button>`, e o script ativa-o quando chegar a altura.

### Uma condição decide se a página muda

Um mob com tantos corações como tu, ou mais, merece um alerta no cartão. Quando a página abre, o script olha para os corações do mob e decide.

Juntas três coisas que já sabes: os dados, a condição e a mudança no DOM.

```js
// Os dados: quantos corações tem o Creeper, o mob do primeiro cartão.
const coracoesDoMob = 10;
const primeiroCartao = document.querySelector(".cartoes li");

// A condição decide se o DOM muda. Com menos de 10, o cartão fica como estava.
if (coracoesDoMob >= 10) {
  primeiroCartao.classList.add("alerta");
}
```

Para testar uma condição destas, experimenta um valor de cada lado da fronteira e a própria fronteira, como fazias em Python:

| `coracoesDoMob` | A condição dá | O cartão |
| --- | --- | --- |
| 4 | `false` | fica como estava |
| 10, a fronteira | `true`, por causa do `>=` | em alerta |
| 20 | `true` | em alerta |

### Um ponto de paragem faz o código parar a meio

Às vezes, o script corre sem erros na consola, mas a página faz outra coisa. Para perceber porquê, era preciso ver o código a correr, linha a linha, com os valores de cada nome.

Um **ponto de paragem** é uma marca numa linha do script que faz o browser parar antes de a correr. Com o código parado, vês o valor de cada nome e avanças uma linha de cada vez.

Os pontos de paragem estão no separador Sources das ferramentas do programador. Abres lá o teu ficheiro `.js` e carregas no número da linha onde queres parar, que fica marcado a azul. No clique seguinte do botão, o código para nessa linha, e a página mostra por cima `Paused in debugger`, que quer dizer "parado no depurador". Passar o rato por cima de um nome mostra o valor que ele tem nesse momento. Por exemplo, parado na linha `coracoes = coracoes - 1;`, o `coracoes` ainda tem o valor de antes do clique.

Com o código parado, usas dois botões:

| Botão | Tecla | O que faz |
| --- | --- | --- |
| Step over, uma seta curva por cima de um ponto | F10, ou Cmd+' no Mac | Corre só a linha pintada e para na seguinte |
| Resume, um triângulo | F8, ou Cmd+\ no Mac | Continua até ao fim, ou até ao próximo ponto de paragem |

Para tirar o ponto de paragem, carrega outra vez no número da linha. Esquecer um ponto de paragem ligado é comum: a página parece presa, e o código está só à espera do Resume.

## Exemplo guiado: a noite cai no Sobrevive à Noite

A página dos mobs ganha dois botões. "Anoitecer" escurece o céu, troca o Sol pela Lua e passa a dizer "Amanhecer". "Esconder as dicas" esconde a dica dos seis cartões, para quem quer descobrir sozinho, e passa a dizer "Mostrar as dicas". Os ficheiros completos estão na pasta [sobrevive-a-noite-com-javascript](../exemplos/frontend/sobrevive-a-noite-com-javascript/README.md) dos exemplos.

### Passo 1: O que muda em cada botão

Antes do código, decide o que cada clique muda. Nos dois botões, o clique põe ou tira uma classe e muda o texto do próprio botão:

| Botão | A classe | Onde fica a classe | O que o CSS faz com ela |
| --- | --- | --- | --- |
| Anoitecer | `noite` | No `body` | Escurece o céu e troca o Sol pela Lua |
| Esconder as dicas | `sem-dicas` | Na lista dos cartões, `.cartoes` | Esconde as dicas lá dentro |

A classe `sem-dicas` fica na lista, e não em cada cartão. Assim, uma só classe muda os seis cartões de uma vez, e o CSS, com o seletor descendente, encontra as dicas lá dentro. Rever: [O seletor descendente](03-css-e-flexbox.md#o-seletor-descendente).

### Passo 2: Os botões e as dicas no HTML

Em `index.html`, o parágrafo do início ganha um `id`, porque o texto dele também vai mudar. Por baixo, entram os dois botões. São `button`, porque fazem uma ação na página e não levam a outro sítio:

```html
<p id="aviso">O dia dura 10 minutos, e tu tens 10 corações.</p>

<div class="opcoes">
  <button id="botao-noite">Anoitecer</button>
  <button id="botao-dicas">Esconder as dicas</button>
</div>
```

O Sol e a Lua estão os dois no HTML, cada um com a sua classe. Em cada cartão, a dica está num parágrafo com a classe `dica`:

```html
<p class="dica">Quando o ouves silvar, já é tarde. Corre.</p>
```

### Passo 3: As regras do CSS

O aspeto de cada estado já está escrito no `estilos.css` da pasta. O que interessa ao script são os nomes das classes:

```css
/* De dia, a Lua não se vê. */
.lua {
  display: none;
}

/* A noite: as cores do céu estão em variáveis, e basta dar-lhes outros valores. */
.noite {
  --cor-ceu: #141a3d;
  --cor-texto-ceu: #ffffff;
}

/* De noite, a Lua troca com o Sol. */
.noite .lua {
  display: block;
}

.noite .sol {
  display: none;
}

/* Sem dicas: uma só classe na lista esconde as dicas dos seis cartões. */
.sem-dicas .dica {
  display: none;
}
```

As regras da noite ainda não fazem nada, porque nenhum elemento tem a classe `noite`. Para as experimentar antes do JavaScript, abre a página e o separador Elements. Carrega com o botão direito no `<body>`, escolhe Add attribute e escreve `class="noite"`. O céu escurece e aparece a Lua: o CSS está certo. Recarrega, e volta a ser de dia. Rever: [As variáveis de CSS](03-css-e-flexbox.md#as-variáveis-de-css).

<details>
<summary>Para ires mais longe: o contraste também se mede de noite</summary>

Quando as cores mudam, o contraste muda com elas, e confirma-se nos dois estados, como no tema 05. De dia, o texto escuro tem 10,7 no céu azul. De noite, o texto branco tem 16,9 no céu escuro. Passam os dois os 4,5 pedidos. Se a noite mudasse só o fundo e deixasse o texto escuro, o título quase não se lia.

</details>

### Passo 4: O script ligado

No `head` do `index.html`, a seguir ao `link` da folha de estilos, entra a ligação ao script:

```html
<script src="noite.js" defer></script>
```

Cria o `noite.js` ao lado do `index.html`, com uma primeira versão que só confirma que o script corre:

```js
// noite.js: o comportamento da página inicial do Sobrevive à Noite.
console.log("O noite.js está a correr.");
```

Abre a página e a consola: aparece `O noite.js está a correr.`, com `noite.js:2` à direita. O script está ligado. Só a página inicial se liga ao `noite.js`, porque só ela tem os botões.

### Passo 5: Encontrar os elementos

A linha do `console.log` sai, e o comentário do início passa a dizer o papel do ficheiro. Por baixo dele entra o que o script precisa de encontrar:

```js
// noite.js: o comportamento da página inicial do Sobrevive à Noite.
// Liga os dois botões da página a duas funções: a que faz cair a noite e a
// que esconde as dicas. Só a página inicial se liga a este ficheiro, com
// <script src="noite.js" defer>, porque só ela tem os botões.

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
// Ficam em const porque cada nome aponta sempre para o mesmo elemento.
const corpo = document.querySelector("body");
const aviso = document.querySelector("#aviso");
const cartoes = document.querySelector(".cartoes");
const botaoNoite = document.querySelector("#botao-noite");
const botaoDicas = document.querySelector("#botao-dicas");
```

Na consola, escrever `botaoNoite` e carregar em Enter mostra o botão. Se a resposta for `null`, o seletor e o `id` do HTML não são iguais.

### Passo 6: A noite

A seguir aos `const`, entra a função da noite e a linha que a liga ao botão. O `toggle` põe ou tira a classe, e o `if` escolhe os dois textos pelo estado em que a página ficou:

```js
/**
 * Faz cair a noite, se for de dia, ou nascer o dia, se for de noite.
 * Põe ou tira a classe "noite" no body, e o CSS muda o céu. Muda também o
 * aviso e o texto do botão, para dizer o que faz o clique seguinte.
 * Não devolve nada.
 */
function trocarNoite() {
  corpo.classList.toggle("noite");

  // Depois do toggle, a classe diz em que estado a página ficou.
  if (corpo.classList.contains("noite")) {
    aviso.textContent = "Já anoiteceu. Os hostis andam à solta.";
    botaoNoite.textContent = "Amanhecer";
  } else {
    aviso.textContent = "O dia dura 10 minutos, e tu tens 10 corações.";
    botaoNoite.textContent = "Anoitecer";
  }
}

// Cada clique num botão chama a sua função. Dá-se só o nome dela, sem parênteses.
botaoNoite.addEventListener("click", trocarNoite);
```

Recarrega a página e carrega em "Anoitecer". O céu escurece, a Lua aparece, o aviso muda, e o botão diz "Amanhecer". Outro clique volta tudo ao início.

Aqui não há nenhum `let`. Quem se lembra de que é de noite é a própria página, na classe do `body`, e o `contains` lê-a de lá. O `let` faz falta quando o que se guarda não está na página de outra forma, como uma conta.

### Passo 7: As dicas

As dicas seguem o mesmo caminho, com a classe noutro elemento. A seguir à função `trocarNoite`, entra a função `trocarDicas`, e no fim do ficheiro, a linha que a liga ao segundo botão:

```js
/**
 * Esconde as dicas dos cartões, se estiverem à vista, ou mostra-as, se
 * estiverem escondidas. Põe ou tira a classe "sem-dicas" na lista, e o CSS
 * trata dos seis cartões de uma vez. Muda também o texto do botão.
 * Não devolve nada.
 */
function trocarDicas() {
  cartoes.classList.toggle("sem-dicas");

  if (cartoes.classList.contains("sem-dicas")) {
    botaoDicas.textContent = "Mostrar as dicas";
  } else {
    botaoDicas.textContent = "Esconder as dicas";
  }
}
```

```js
botaoDicas.addEventListener("click", trocarDicas);
```

O ficheiro fica com três partes, por esta ordem: os elementos, as duas funções, e as duas linhas que ligam cada botão à sua função. Lê-se de cima para baixo pela mesma ordem em que o browser o corre quando a página abre.

### Passo 8: Verificar

Com a página aberta, confirma:

1. "Esconder as dicas" tira a dica dos seis cartões, e o botão passa a dizer "Mostrar as dicas". Outro clique mostra-as outra vez.
2. Os dois botões funcionam juntos: de noite, as dicas continuam a esconder-se e a mostrar-se.
3. Com a tecla Tab, o foco passa pelos dois botões, com a moldura à vista, e Enter carrega neles.
4. A consola não mostra erros.
5. Ao recarregar a página, volta a ser de dia, com as dicas à vista. Os botões mudam o DOM, e não o ficheiro, e por isso o que fazem só dura enquanto a página está aberta.

## Erros frequentes

### SyntaxError, e nada do script corre

O que se vê: a consola mostra um erro que começa por `Uncaught SyntaxError`, e nenhuma linha do script correu. Nem a mensagem do primeiro `console.log` aparece.

Porque acontece: há um erro de escrita, e o browser recusa o ficheiro inteiro antes de o correr. Os três mais comuns são estes:

| A consola diz | O que falta ou está a mais |
| --- | --- |
| `Unexpected end of input` | Falta uma chaveta `}`. A linha indicada é a última do ficheiro, e não a do erro |
| `missing ) after argument list` | Falta fechar um parêntese, ou uma aspa dentro dele |
| `Identifier 'dias' has already been declared` | O nome `dias` foi criado duas vezes, com `const` ou `let` |

Como se corrige: se acabaste de escrever uma parte nova, o erro está quase sempre nela. No VS Code, carrega ao lado de uma chaveta, e ele marca a que faz par com ela. No último caso, dá outro nome ao segundo, como `textoDias` para o parágrafo e `dias` para o número.

### Cannot read properties of null, ou Cannot set properties of null

O que se vê: a consola mostra, a vermelho, `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, ou `Cannot set properties of null (setting 'textContent')`, e o botão não faz nada.

Porque acontece: o `querySelector` devolveu `null`, porque não encontrou o elemento, e o script tentou usar esse "nada". Há três causas comuns. O seletor não é igual ao `id` ou à classe do HTML, como `"#botao-noites"` em vez de `"#botao-noite"`. Ou falta o cardinal. Ou falta o `defer`, e o script correu antes de o `body` existir.

Como se corrige: carrega no nome do ficheiro, à direita da mensagem, para ver a linha. Compara o seletor com o HTML, letra a letra, e confirma o `defer` no `script`.

### … is not defined

O que se vê: `Uncaught ReferenceError: documnet is not defined`, ou outro nome no lugar do `documnet`.

Porque acontece: um nome mal escrito, que o JavaScript não conhece. Pode ser um nome da linguagem, como `documnet` em vez de `document`, ou um nome teu escrito de duas maneiras, como `botaoNoite` e `botaonoite`.

Como se corrige: vai à linha que a mensagem indica e escreve o nome como foi criado, com as mesmas maiúsculas.

### A função corre logo ao abrir a página, e o clique não faz nada

O que se vê: a página abre já de noite, e os cliques no botão não mudam nada.

Porque acontece: o `addEventListener` recebeu a função com parênteses, `addEventListener("click", trocarNoite())`. Com os parênteses, a função corre logo, quando o script chega a essa linha, e o botão fica sem função para chamar.

Como se corrige: tira os parênteses: `addEventListener("click", trocarNoite)`.

### Nada acontece, e a consola não mostra erros

O que se vê: o clique não muda nada, e a consola está limpa.

Porque acontece: o JavaScript fez o que lhe pediste, mas o pedido não era o que querias. Os casos mais comuns são três. O nome da classe é diferente no JavaScript e no CSS, como `"Noite"` e `.noite`. Ou um nome de propriedade está mal escrito, como `textContnet`, e o JavaScript cria uma propriedade nova em vez de dar erro. Ou o ficheiro não está ligado à página.

Como se corrige: põe um `console.log` no início da função, para ver se ela corre. Se a mensagem não aparecer, o problema está na ligação do script ou do botão. Se aparecer, segue a função com um ponto de paragem e confirma no separador Elements se a classe chegou ao elemento.

### A página fica em branco

O que se vê: a página não mostra nada, nem o título, e a consola não tem erros.

Porque acontece: falta a etiqueta de fecho, `</script>`. Sem ela, o browser julga que tudo o que vem a seguir no ficheiro faz parte do script, também o `body`, e não desenha nada.

Como se corrige: escreve `<script src="noite.js" defer></script>`, com o fecho.

## Palavras novas deste guia

- Script: um ficheiro de JavaScript que a página corre, ligado a ela com o elemento `script`.
- Consola: o separador Console das ferramentas do programador, onde o script escreve mensagens e onde aparecem os erros.
- Evento: uma coisa que acontece na página e a que o script pode responder, como um clique num botão.
- Propriedade: um valor que um elemento guarda, escrito a seguir ao nome dele e a um ponto, como `titulo.textContent`.
- Ponto de paragem: uma marca numa linha do script que faz o browser parar antes de a correr, para veres os valores.

O que se escreve no código, e o que faz:

- `<script src="noite.js" defer></script>`: liga o script à página e só o corre depois de o browser ler a página toda.
- `console.log(valor)`: escreve o valor na consola.
- `const` e `let`: criam um nome que fica sempre com o mesmo valor, ou um nome que pode receber outro valor.
- `` `Texto ${valor}` ``: um texto com um valor lá dentro, escrito entre acentos graves.
- `function nome(parametro) { }`: uma função com nome.
- `document.querySelector("seletor")`: devolve o primeiro elemento da página que corresponde ao seletor, ou `null`.
- `textContent`: o texto dentro de um elemento, que se lê e se muda.
- `classList.add`, `remove`, `toggle` e `contains`: põem, tiram, trocam ou confirmam uma classe num elemento.
- `disabled`: desativa um botão, com `true`, ou volta a ativá-lo, com `false`.
- `addEventListener("click", funcao)`: diz ao elemento que função chamar em cada clique.

## O que vem a seguir

No tema 07, o teu site guarda os seus itens numa lista, desenha um cartão por item e responde ao que escreves num campo.

## Para saber mais

- MDN, [Document: querySelector() method](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector), em inglês: o que o `querySelector` devolve, com exemplos de seletores.
- MDN, [Element: classList property](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList), em inglês: as operações do `classList`, com exemplos.
- MDN, [EventTarget: addEventListener() method](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), em inglês: o `addEventListener` e os nomes dos eventos.
- Chrome for Developers, [Debug JavaScript](https://developer.chrome.com/docs/devtools/javascript), em inglês: os pontos de paragem e os botões do separador Sources, passo a passo, com imagens.

![Rodapé](../imagens/rodape.png)
