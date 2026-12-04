![Cabeçalho](../imagens/cabecalho.png)

# Formulários, validação e módulos

Neste guia, a página passa a receber dados. Um formulário acrescenta um item à lista do tema 07, e o script confirma o que se escreveu antes de o aceitar. No fim, o código parte-se em dois ficheiros, com os módulos. O exemplo é a Estante Digital, que ganha um formulário para sugerir um recurso.

Usa os campos e os eventos do tema 07 e o servidor local do tema 05. Rever, do tema 07: [Um campo de texto tem sempre um rótulo](07-listas-e-eventos.md#um-campo-de-texto-tem-sempre-um-rótulo) e [O objeto do evento diz o que aconteceu](07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu). A regra dos dados está em [Os dados mudam primeiro, e a página desenha-se a partir deles](07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles). Do tema 05: [Um servidor local serve uma pasta por HTTP](05-acessibilidade-e-frameworks-de-css.md#um-servidor-local-serve-uma-pasta-por-http). Para praticar: [laboratório](laboratorios/08-formularios-validacao-e-modulos-laboratorio.md) e [ficha de exercícios](exercicios/08-formularios-validacao-e-modulos-exercicios.md).

## Neste guia

1. [Parte 1: O formulário](#parte-1-o-formulário)
2. [Parte 2: A validação](#parte-2-a-validação)
3. [Parte 3: Os módulos](#parte-3-os-módulos)
4. [Exemplo guiado: a Estante Digital com formulário](#exemplo-guiado-a-estante-digital-com-formulário)

## Parte 1: O formulário

### O formulário junta os campos e o botão de enviar

Para sugerir um recurso à Estante, é preciso escrever o nome, escolher o tipo e escrever uma descrição. São três campos que vão juntos, e um botão que os envia de uma vez.

Um **formulário** é o elemento `form`, que junta os campos e o botão de enviar. Cada campo tem o seu `label`, como no tema 07, e o botão tem o tipo `submit`, que quer dizer "enviar":

```html
<form id="formulario-sugestao">
  <label for="nome">Nome do recurso</label>
  <input type="text" id="nome">

  <label for="tipo">Tipo</label>
  <select id="tipo">
    <option value="">Escolhe o tipo</option>
    <option value="livro">livro</option>
    <option value="vídeo">vídeo</option>
  </select>

  <label for="descricao">Descrição curta</label>
  <textarea id="descricao" rows="3"></textarea>

  <button type="submit">Sugerir</button>
</form>
```

O formulário mostra três campos e o botão "Sugerir". Há um campo para cada tipo de resposta:

| Elemento | Serve para |
| --- | --- |
| `<input type="text">` | Uma linha de texto, como um nome |
| `<input type="number">` | Um número, com setas para subir e descer |
| `<select>` com `<option>` | Escolher uma opção de uma lista; o `value` de cada opção é o que o script lê |
| `<textarea>` | Um texto de várias linhas; o `rows` diz quantas se veem |

Num formulário, carregar em Enter num campo de uma linha também envia, como carregar no botão. Quem usa o teclado não precisa de ir até ao botão.

### O `preventDefault` impede o envio de recarregar a página

Escreve-se o nome, escolhe-se o tipo e carrega-se em "Sugerir". A página pisca, os campos ficam vazios e o endereço passa a acabar em `?`. Nada foi acrescentado.

Por omissão, enviar um formulário manda os dados para um servidor e carrega a resposta. Sem servidor, o browser carrega a mesma página outra vez, e o que se escreveu perde-se. O formulário avisa o script com o evento `submit`, que acontece com o botão e com o Enter. No objeto do evento, o `preventDefault()` diz ao browser para não fazer o que faria por omissão:

```js
const formulario = document.querySelector("#formulario-sugestao");
const campoNome = document.querySelector("#nome");

/**
 * Trata o envio do formulário sem recarregar a página.
 * @param {SubmitEvent} evento o envio do formulário
 */
function sugerir(evento) {
  evento.preventDefault();
  console.log(campoNome.value);
}

formulario.addEventListener("submit", sugerir);
```

Ao escrever "Guia das cores" e carregar em Enter, a consola mostra `Guia das cores`, e a página fica como estava. O `value` de cada campo é o que lá está escrito, ou o `value` da opção escolhida, num `select`. O evento liga-se ao formulário, e não ao botão, para apanhar também o envio com o Enter. Se a página continuar a recarregar, confirma que a função recebe o `evento`. Confirma também que está ligada ao `submit` do formulário, e não ao `click` do botão.

Depois de um envio que correu bem, os campos limpam-se todos de uma vez com o `reset()` do formulário. A linha `formulario.reset();` põe-no como estava quando a página abriu.

### Um envio certo acrescenta um objeto à lista

O formulário da Estante serve para pôr um recurso novo na lista. Os recursos estão numa lista de objetos, como no tema 07, e o envio tem de juntar mais um.

Com os valores dos campos, o script monta um objeto com as mesmas propriedades dos outros. Acrescenta-o à lista com o `push` e desenha a página a partir da lista. É a regra do tema 07: os dados mudam primeiro.

```js
// campoNome, campoTipo e campoDescricao são os três campos, encontrados com o querySelector.
recursos.push({
  nome: campoNome.value.trim(),
  tipo: campoTipo.value,
  descricao: campoDescricao.value.trim(),
  pagina: ""
});
atualizar();
formulario.reset();
```

```mermaid
flowchart LR
    envio["O envio do formulário"] --> funcao["sugerir(evento)"]
    funcao --> valida["A validação"]
    valida -- "certo" --> push["Um objeto novo na lista"]
    push --> desenho["A página desenha-se a partir da lista"]
    valida -- "errado" --> mensagem["A mensagem junto do campo"]
```

O desenho mostra os dois caminhos de um envio. Se o que se escreveu estiver certo, entra na lista e a página desenha-se outra vez. Se não estiver, aparece uma mensagem, e a lista fica igual. A validação é a Parte 2.

Depois de um envio certo, a pessoa precisa de saber que correu bem. O elemento `output` mostra o resultado de uma ação, e o leitor de ecrã lê-o quando o texto muda:

```html
<output id="confirmacao"></output>
```

```js
confirmacao.textContent = "Guia das cores foi acrescentado à lista.";
```

### O que vem de um campo é sempre texto

Num jogo, o total de pontos é 14, e um campo de número, `<input type="number">`, tem o valor `7`. O script soma os dois e mostra `147`, em vez de 21.

O `value` de qualquer campo é sempre um texto, mesmo num campo de número. O `"7"` é o texto com o algarismo sete, e o `+` com um texto junta, como se viu no tema 06. Para fazer contas, o texto passa a número com o `Number()`:

| Na consola | Dá |
| --- | --- |
| `campoPontos.value` | `"7"`, um texto |
| `14 + campoPontos.value` | `"147"` |
| `Number(campoPontos.value)` | `7`, um número |
| `14 + Number(campoPontos.value)` | `21` |

Por isso, um número que vem de um campo guarda-se no objeto já convertido, com o `Number()`. Assim fica igual aos números que já estavam na lista, e as contas com ele dão certo.

## Parte 2: A validação

### O HTML recusa o que pode, com `required` e `maxlength`

Carrega-se em "Sugerir" sem escrever nada, e a Estante ganha um cartão vazio. Ou escreve-se um nome com trezentas letras, que sai pelo cartão fora.

Verificar o que se escreveu antes de o aceitar chama-se **validação**. Uma parte faz-se só com atributos do HTML, e o browser trata dela antes do evento `submit`:

| Atributo | O browser não deixa enviar |
| --- | --- |
| `required` | Com o campo vazio, ou, num `select`, com a opção de valor vazio |
| `maxlength="60"` | Não deixa sequer escrever mais de 60 caracteres |
| `min="1"` e `max="10"`, num campo de número | Com um número fora desses limites |

```html
<input type="text" id="nome" required maxlength="60">
<select id="tipo" required>
  <option value="">Escolhe o tipo</option>
  <option value="livro">livro</option>
</select>
```

Com o nome vazio, o browser não envia. Em vez disso, mostra um aviso junto do campo, como "Preencha este campo.", na língua do browser, e põe o foco nele. A função do `submit` nem chega a correr. É por isso que a primeira opção do `select` tem o valor vazio: com o `required`, obriga a escolher uma das outras.

### O script recusa o que o HTML não vê

Escreve-se um nome só com espaços. O `required` deixa passar, porque o campo não está vazio, e a Estante ganha um cartão sem nome. Ou escreve-se o nome de um recurso que já lá está.

O HTML só confirma regras simples, campo a campo. O resto confirma-o o script, na função do envio. Para os espaços, o `trim()` tira os espaços do princípio e do fim de um texto: `"   ".trim()` dá `""`. Para as regras do próprio site, como o nome não se repetir, percorre-se a lista. Uma função que verifica um campo devolve a mensagem de erro, ou um texto vazio quando está tudo certo:

```js
/**
 * Diz o que está mal na descrição de uma sugestão, ou devolve "" se estiver certa.
 * @param {string} descricao a descrição escrita, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando a descrição serve
 */
function verificarDescricao(descricao) {
  if (descricao === "") {
    return "Escreve uma descrição curta: só espaços não chegam.";
  }

  return "";
}
```

`verificarDescricao("")` devolve a mensagem, e `verificarDescricao("um livro curto")` devolve `""`. O texto vazio quer dizer "sem erro", e é fácil de confirmar com um `if`. A função que verifica o nome segue a mesma forma, com um `for...of` que procura o nome na lista, e está no exemplo guiado.

### A mensagem fica junto do campo

Quando o nome está errado, quem preenche o formulário tem de saber três coisas: que campo é, o que está mal e onde corrigir.

A mensagem escreve-se num elemento por baixo do campo, com o `textContent`. A informação não fica só na cor: a mensagem diz, por palavras, o que está mal. O HTML não tem nenhum elemento que ligue a mensagem ao campo, para o leitor de ecrã os ler juntos. Por isso, entram dois atributos ARIA, como no tema 05:

- o `aria-describedby`, no campo, com o `id` da mensagem, liga-os: o leitor de ecrã lê o rótulo, o campo e a mensagem;
- o `aria-invalid="true"` diz que o campo tem um erro. O script põe-no com o `setAttribute`, que recebe o nome do atributo e o valor. Tira-o com o `removeAttribute`, que recebe só o nome. O CSS usa-o, com um seletor de atributo, para mudar a cor da borda.

```html
<input type="text" id="nome" required maxlength="60" aria-describedby="erro-nome">
<span id="erro-nome" class="erro"></span>
```

```js
/**
 * Mostra a mensagem de erro de um campo, ou apaga-a quando a mensagem é "".
 * Com erro, marca o campo com aria-invalid, para o leitor de ecrã e para o CSS.
 * @param {HTMLElement} campo o campo do formulário
 * @param {HTMLElement} lugar o elemento onde se escreve a mensagem, junto do campo
 * @param {string} mensagem a mensagem de erro, ou "" quando não há erro
 */
function mostrarErro(campo, lugar, mensagem) {
  lugar.textContent = mensagem;

  if (mensagem === "") {
    campo.removeAttribute("aria-invalid");
  } else {
    campo.setAttribute("aria-invalid", "true");
  }
}
```

Depois de mostrar o erro, o foco vai para o campo com a mensagem, com o `campoNome.focus()`, para se corrigir logo. O que já estava escrito fica nos campos: o `reset()` só se faz num envio certo. Rever: [O ARIA só entra quando o HTML não chega](05-acessibilidade-e-frameworks-de-css.md#o-aria-só-entra-quando-o-html-não-chega) e [O seletor de atributo escolhe pelo valor de um atributo](05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### A validação no browser não protege um servidor

As regras do HTML e do script ajudam quem preenche o formulário, porque mostram o erro antes de se perder tempo. Mas não protegem nada que esteja do outro lado.

No separador Elements, qualquer pessoa pode apagar o `required` de um campo, ou mudar o script, e enviar o que quiser. Quando a página enviar dados para um servidor, no 11.º ano, o servidor tem de confirmar tudo outra vez, à sua maneira. A validação no browser é uma ajuda para quem usa a página, e não uma fechadura.

## Parte 3: Os módulos

### Um módulo exporta o que outros ficheiros importam

Com o formulário, o `estante.js` passou das cem linhas, com os dados, as regras da sugestão, o desenho e os botões, tudo no mesmo ficheiro. Quem quer mudar só uma regra tem de procurar no meio do resto.

Um **módulo** é um ficheiro de JavaScript que escolhe o que deixa outros ficheiros usar. O que sai do módulo leva a palavra `export` à frente. Quem o usa recebe-o com o `import`, a dizer o nome do que quer e o ficheiro de onde vem:

```js
// dados.js: os recursos da Estante e as regras de uma sugestão.
export const recursos = [ /* os seis recursos */ ];

export function verificarNome(nome) {
  /* … */
}
```

```js
import { recursos, verificarNome, verificarDescricao } from "./dados.js";
```

O caminho do ficheiro começa por `./`, que quer dizer "nesta pasta", e leva sempre a extensão `.js`. Um nome que o módulo não exporta não se pode importar. Um nome importado funciona como um `const`: não pode receber outro valor. Uma lista importada pode, ainda assim, ganhar objetos com o `push`, porque continua a ser a mesma lista. Para o browser saber que o `estante.js` usa o `import`, a página liga-se a ele com o `type="module"`:

```html
<script type="module" src="estante.js"></script>
```

```mermaid
flowchart LR
    dados["dados.js: export recursos, verificarNome"] --> estante["estante.js: import"]
    estante --> pagina["A página"]
```

O desenho mostra o caminho: o `dados.js` exporta, o `estante.js` importa e é o único que a página carrega. Um módulo corre só depois de o browser ler a página toda, como com o `defer`, que por isso deixa de fazer falta. Os nomes de um módulo só se veem dentro dele, ou noutro ficheiro que os importe. Na consola, não aparecem: para ver os valores, usa-se um ponto de paragem.

<details>
<summary>Para ires mais longe: o modo estrito</summary>

Um módulo corre em modo estrito, que recusa mais enganos. Por exemplo, dar um valor a um nome que nunca foi criado com `const` ou `let` passa a dar erro. Sem o modo estrito, o browser criava o nome em silêncio.

</details>

### Um módulo só abre por um servidor

Abre-se a Estante com duplo clique, como sempre. A página aparece, mas sem nenhum cartão, e a consola mostra um erro a vermelho com as palavras `CORS policy`.

Com duplo clique, o endereço começa por `file://`, e o browser não deixa uma página do disco carregar módulos, por segurança. Os módulos só carregam numa página que chega por HTTP, de um servidor. Para trabalhar no teu computador, chega o servidor local do Python, do tema 05. Na pasta da página, no terminal:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Se o terminal não reconhecer o comando `python`, usa `py`, no Windows, ou `python3`, no macOS. Depois abre-se o endereço `http://127.0.0.1:8000` no browser, e os cartões aparecem. O servidor fica a correr enquanto o terminal estiver aberto, e desliga-se com Ctrl+C.

Com o servidor, há mais uma coisa a saber. O browser guarda uma cópia dos ficheiros que recebe, a cache do tema 05. Ao recarregar, pode usar a cópia antiga de um ficheiro que mudaste: um módulo, um script ou a folha de estilos. Por isso, enquanto trabalhas com o servidor, deixa as ferramentas do programador abertas, com a caixa Disable cache do separador Network marcada. Rever: [Um framework tem vantagens e custos](05-acessibilidade-e-frameworks-de-css.md#um-framework-tem-vantagens-e-custos).

## Exemplo guiado: a Estante Digital com formulário

A página inicial da Estante Digital ganha um formulário para sugerir um recurso. O script valida a sugestão, mostra as mensagens junto dos campos e acrescenta o recurso à lista. Os recursos e as regras da sugestão passam para um módulo. Os ficheiros completos estão na pasta [estante-digital-com-formulario](../exemplos/frontend/estante-digital-com-formulario/README.md) dos exemplos, que parte da [Estante Digital com pesquisa](../exemplos/frontend/estante-digital-com-pesquisa/README.md).

### Passo 1: As regras da sugestão

Antes do código, decide-se o que se aceita em cada campo, e quem o confirma:

| Campo | O HTML recusa | O script recusa |
| --- | --- | --- |
| Nome | Vazio, com o `required`; mais de 60 caracteres, com o `maxlength` | Só espaços; um nome que já está na Estante |
| Tipo | A opção "Escolhe o tipo", com o `required` | Nada: as outras opções servem todas |
| Descrição | Vazia; mais de 150 caracteres | Só espaços |

### Passo 2: O formulário no HTML

Por baixo da mensagem da lista vazia, entra uma secção com o formulário e o `output` da confirmação. Cada campo tem o seu rótulo. O nome e a descrição têm por baixo um `span` para a mensagem de erro, ligado ao campo pelo `aria-describedby`:

```html
<section class="sugestao">
  <h2>Sugerir um recurso</h2>
  <form id="formulario-sugestao">
    <p>
      <label for="nome">Nome do recurso</label>
      <input type="text" id="nome" required maxlength="60" aria-describedby="erro-nome">
      <span id="erro-nome" class="erro"></span>
    </p>
    <p>
      <label for="tipo">Tipo</label>
      <select id="tipo" required>
        <option value="">Escolhe o tipo</option>
        <option value="livro">livro</option>
        <option value="vídeo">vídeo</option>
        <option value="sítio">sítio</option>
        <option value="aplicação">aplicação</option>
      </select>
    </p>
    <p>
      <label for="descricao">Descrição curta</label>
      <textarea id="descricao" rows="3" required maxlength="150" aria-describedby="erro-descricao"></textarea>
      <span id="erro-descricao" class="erro"></span>
    </p>
    <button type="submit">Sugerir</button>
  </form>
  <output id="confirmacao"></output>
</section>
```

No `estilos.css`, entram as regras dos campos e a cor do erro, numa variável nova, `--cor-erro`. A regra `.sugestao [aria-invalid="true"]` muda a cor da borda de um campo com erro. No modo escuro, a cor do erro passa a um vermelho claro, que se lê no fundo escuro.

### Passo 3: O módulo dos dados

A lista dos recursos sai do `estante.js` e passa para um ficheiro novo, o `dados.js`, com o `export` à frente. As duas funções que verificam a sugestão também ficam lá, porque são regras sobre os dados:

```js
/**
 * Diz o que está mal no nome de uma sugestão, ou devolve "" se estiver certo.
 * O nome não pode ficar vazio e não pode repetir o de um recurso que já
 * está na Estante, com maiúsculas ou sem elas.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
export function verificarNome(nome) {
  if (nome === "") {
    return "Escreve o nome do recurso: só espaços não chegam.";
  }

  for (const recurso of recursos) {
    if (recurso.nome.toLowerCase() === nome.toLowerCase()) {
      return "Já há um recurso com esse nome na Estante.";
    }
  }

  return "";
}
```

A seguir, no mesmo ficheiro, fica a `verificarDescricao` da Parte 2, agora com o `export` à frente.

### Passo 4: O estante.js importa o módulo

No topo do `estante.js`, a lista e as duas funções chegam pelo `import`. No `index.html`, a linha do script passa a `<script type="module" src="estante.js"></script>`, sem o `defer`:

```js
import { recursos, verificarNome, verificarDescricao } from "./dados.js";
```

Aos elementos que o script já encontrava juntam-se os do formulário: o próprio formulário, os três campos, os dois `span` das mensagens e o `output`.

A função `filtrar` passa a chamar-se `atualizar` e a ler o texto do próprio campo de pesquisa, como no tema 07. Também vai ser chamada depois de uma sugestão, e aí o evento é o envio do formulário:

```js
/**
 * Desenha só os recursos cujo nome tem o texto do campo de pesquisa, sem
 * distinguir as maiúsculas das minúsculas. É chamada quando se escreve na
 * pesquisa e depois de uma sugestão, e por isso lê o texto do próprio campo.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontrados = [];

  for (const recurso of recursos) {
    if (recurso.nome.toLowerCase().includes(texto)) {
      encontrados.push(recurso);
    }
  }

  desenharRecursos(encontrados);
}
```

No fim do ficheiro, a linha da pesquisa passa a chamar a função pelo nome novo: `campoPesquisa.addEventListener("input", atualizar);`.

### Passo 5: A mensagem de cada campo

A função `mostrarErro`, da Parte 2, serve para os dois campos com regras do script. Entra no `estante.js` a seguir à função `atualizar`, tal como a Parte 2 a mostra. Recebe o campo, o sítio da mensagem e a mensagem, e põe ou tira o `aria-invalid`.

### Passo 6: O envio

A função `sugerir` junta tudo. Impede o envio de recarregar a página, verifica os dois campos e mostra as mensagens. Se estiver tudo certo, acrescenta o recurso, desenha a lista e limpa o formulário. No fim do ficheiro, uma linha liga-a ao evento `submit` do formulário: `formulario.addEventListener("submit", sugerir);`.

```js
/**
 * Trata o envio do formulário: valida a sugestão e, se estiver certa,
 * acrescenta o recurso à lista e desenha a página outra vez.
 * Com um erro, mostra a mensagem junto do campo, põe lá o foco e não
 * acrescenta nada; o que estava escrito fica nos campos.
 * @param {SubmitEvent} evento o envio do formulário; só chega aqui depois de
 *   o browser aceitar o required e o maxlength
 */
function sugerir(evento) {
  // Sem esta linha, o browser enviava o formulário e recarregava a página,
  // e a sugestão perdia-se.
  evento.preventDefault();

  // O trim() tira os espaços das pontas. Um nome só com espaços passa no
  // required do HTML, mas fica vazio depois do trim().
  const nome = campoNome.value.trim();
  const descricao = campoDescricao.value.trim();

  const mensagemDoNome = verificarNome(nome);
  const mensagemDaDescricao = verificarDescricao(descricao);
  mostrarErro(campoNome, erroNome, mensagemDoNome);
  mostrarErro(campoDescricao, erroDescricao, mensagemDaDescricao);

  // O foco vai para o primeiro campo com erro, para se corrigir logo.
  if (mensagemDoNome !== "") {
    confirmacao.textContent = "";
    campoNome.focus();
    return;
  }
  if (mensagemDaDescricao !== "") {
    confirmacao.textContent = "";
    campoDescricao.focus();
    return;
  }

  recursos.push({
    nome: nome,
    tipo: campoTipo.value,
    descricao: descricao,
    pagina: ""
  });
  atualizar();

  // O reset() põe o formulário como estava ao abrir a página.
  formulario.reset();
  confirmacao.textContent = `${nome} foi acrescentado à lista. A sugestão ficou só nesta página: não foi enviada para nenhum servidor.`;
  campoNome.focus();
}
```

As duas mensagens atualizam-se sempre, mesmo quando só um campo tem erro, para a mensagem antiga do outro campo desaparecer. O foco vai para o primeiro campo errado, pela ordem do formulário.

### Passo 7: Abrir pelo servidor e verificar

Na pasta do exemplo, liga-se o servidor local e abre-se `http://127.0.0.1:8000`. Confirma-se:

1. Os seis cartões aparecem, com a pesquisa, o modo escuro e a vista compacta.
2. Com o nome vazio, o browser não envia e mostra o seu aviso.
3. Com o nome só com espaços, aparece "Escreve o nome do recurso: só espaços não chegam.". A borda do campo muda de cor, e o foco fica no campo. A descrição escrita continua lá.
4. Com o nome "pequeno dicionário de html", aparece "Já há um recurso com esse nome na Estante.".
5. Com "Guia das cores", o tipo "sítio" e uma descrição, aparece um sétimo cartão, e o formulário fica limpo. A confirmação diz que a sugestão não foi enviada para nenhum servidor.
6. Com "guia" escrito na pesquisa, outra sugestão com "Guia" no nome, como "Guia do teclado", aparece logo na lista filtrada.
7. A consola não mostra erros.

## Erros frequentes

### Cannot use import statement outside a module

O que se vê: `Uncaught SyntaxError: Cannot use import statement outside a module`, e nada do script funciona.

Porque acontece: o script tem um `import`, mas a página liga-se a ele sem o `type="module"`.

Como se corrige: escreve `<script type="module" src="estante.js"></script>`.

### Failed to load resource, com o 404

O que se vê: `Failed to load resource: the server responded with a status of 404 (File not found)`, e a página sem os cartões.

Porque acontece: o `import` aponta para um ficheiro que não existe. Falta a extensão, como `"./dados"` em vez de `"./dados.js"`, ou o nome do ficheiro está escrito de outra forma.

Como se corrige: compara o caminho do `import` com o nome do ficheiro na pasta, letra a letra, com o `./` e o `.js`.

## Palavras novas deste guia

- Formulário: o elemento `form`, que junta os campos e o botão que os envia.
- Validação: verificar o que se escreveu num formulário antes de o aceitar.
- Módulo: um ficheiro de JavaScript que escolhe, com o `export`, o que outros ficheiros podem importar.

O código novo deste guia:

- `<form>`, `<input type="text">`, `<input type="number">`, `<select>` com `<option>`, `<textarea>` e `<button type="submit">`: o formulário, os campos e o botão de enviar.
- `"submit"` e `evento.preventDefault()`: o evento do envio, e o pedido ao browser para não recarregar a página.
- `campo.value`, `formulario.reset()` e `campo.focus()`: o texto do campo, limpar o formulário e pôr o foco num campo.
- `Number(texto)` e `texto.trim()`: o texto passado a número, e o texto sem os espaços das pontas.
- `required`, `maxlength`, `min` e `max`: as regras do HTML que o browser confirma antes do envio.
- `aria-describedby` e `aria-invalid`, com o `setAttribute` e o `removeAttribute`: a mensagem ligada ao campo e a marca de campo com erro.
- `<output>`: mostra o resultado de uma ação, e o leitor de ecrã lê-o quando muda.
- `export`, `import { nome } from "./ficheiro.js"` e `<script type="module">`: o que um módulo deixa usar, a forma de o receber e a página que carrega um módulo.

## O que vem a seguir

No tema 09, o teu site sai do teu computador: publica-se, e vês a diferença entre o domínio, o alojamento e a transferência dos ficheiros.

## Para saber mais

- MDN, [Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation), em inglês: as regras do HTML, as mensagens do browser e a validação com JavaScript.
- MDN, [HTMLFormElement: submit event](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event), em inglês: quando acontece o evento `submit`, com um exemplo.
- MDN, [Event: preventDefault() method](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault), em inglês: o que faz o `preventDefault`, com outros exemplos além dos formulários.
- MDN, [JavaScript modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules), em inglês: o `export`, o `import` e porque é que os módulos precisam de um servidor.

![Rodapé](../imagens/rodape.png)
