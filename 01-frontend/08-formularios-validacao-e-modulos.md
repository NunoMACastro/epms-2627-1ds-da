![Cabeçalho](../imagens/cabecalho.png)

# Formulários, validação e módulos

Neste guia, a página passa a receber dados. Um formulário acrescenta um item à lista do tema 07, e o script confirma o que se escreveu antes de o aceitar. No fim, o código divide-se em dois ficheiros, com os módulos. O exemplo é o Sobrevive à Noite, que ganha um formulário para acrescentar um mob.

Usa os campos e os eventos do tema 07 e o servidor local do tema 05. Rever, do tema 07: [Um campo de texto tem sempre um rótulo](07-listas-e-eventos.md#um-campo-de-texto-tem-sempre-um-rótulo) e [O objeto do evento diz o que aconteceu](07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu). A regra dos dados está em [Os dados mudam primeiro, e a página desenha-se a partir deles](07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles). Do tema 05: [Um servidor local serve uma pasta por HTTP](05-acessibilidade-e-frameworks-de-css.md#um-servidor-local-serve-uma-pasta-por-http). Para praticar: [laboratório](laboratorios/08-formularios-validacao-e-modulos-laboratorio.md) e [ficha de exercícios](exercicios/08-formularios-validacao-e-modulos-exercicios.md).

## Neste guia

1. [Parte 1: O formulário](#parte-1-o-formulário)
2. [Parte 2: A validação](#parte-2-a-validação)
3. [Parte 3: Os módulos](#parte-3-os-módulos)
4. [Exemplo guiado: o Sobrevive à Noite com formulário](#exemplo-guiado-o-sobrevive-à-noite-com-formulário)

## Parte 1: O formulário

### O formulário junta os campos e o botão de enviar

Alguém viu um mob que não está na lista e quer acrescentá-lo. É preciso escrever o nome, escolher o tipo e escrever uma dica. São três campos que vão juntos, e um botão que os envia de uma vez. O formulário completo, no exemplo guiado, tem mais um, o dos corações.

Um **formulário** é o elemento `form`, que junta os campos e o botão de enviar. Cada campo tem o seu `label`, como no tema 07, e o botão tem o tipo `submit`, que quer dizer "enviar":

```html
<form id="formulario-mob">
  <label for="nome">Nome</label>
  <input type="text" id="nome">

  <label for="tipo">Tipo</label>
  <select id="tipo">
    <option value="">Escolhe o tipo</option>
    <option value="hostil">hostil</option>
    <option value="pacífico">pacífico</option>
  </select>

  <label for="dica">Dica</label>
  <textarea id="dica" rows="3"></textarea>

  <button type="submit">Acrescentar</button>
</form>
```

O formulário mostra três campos e o botão "Acrescentar". Há um campo para cada tipo de resposta:

| Elemento | Serve para | O que o script lê |
| --- | --- | --- |
| `<input type="text">` | Uma linha de texto, como um nome | O que lá está escrito |
| `<input type="number">` | Um número, com setas para subir e descer | O número, mas em texto |
| `<select>` com `<option>` | Escolher uma opção de uma lista | O `value` da opção escolhida |
| `<textarea>` | Um texto de várias linhas; o `rows` diz quantas se veem | O que lá está escrito |

Numa `option`, o `value` é o que o script lê, e o texto entre as etiquetas é o que a pessoa vê. Sem o `value`, o script lê o texto.

Num formulário, carregar em Enter num campo de uma linha também envia, como carregar no botão. Quem usa o teclado não precisa de ir até ao botão.

### O `preventDefault` impede o envio de recarregar a página

Escreve-se o nome, escolhe-se o tipo e carrega-se em "Acrescentar". A página pisca, os campos ficam vazios e o endereço passa a acabar em `?`. Nada foi acrescentado.

Por omissão, enviar um formulário manda os dados para um endereço e carrega a resposta. Este formulário não diz para onde envia. O browser pede outra vez a mesma página, e o que se escreveu perde-se. O formulário avisa o script com o evento `submit`. No objeto do evento, o `preventDefault()` diz ao browser para não fazer o que faria por omissão:

```js
const formulario = document.querySelector("#formulario-mob");
const campoNome = document.querySelector("#nome");

/**
 * Trata o envio do formulário sem recarregar a página.
 * @param {SubmitEvent} evento o envio do formulário
 */
function acrescentar(evento) {
  evento.preventDefault();
  console.log(campoNome.value);
}

formulario.addEventListener("submit", acrescentar);
```

Ao escrever "Vaca" e carregar em Enter, a consola mostra `Vaca`. O que acontece à página depende de uma só linha:

| Depois do envio | Com o `preventDefault()` | Sem ele |
| --- | --- | --- |
| A página | Fica como estava | Carrega outra vez |
| O endereço | Igual | Acaba em `?` |
| O que estava nos campos | Continua lá | Perde-se |
| O que o script já tinha mudado | Continua | Volta ao início |

O evento liga-se ao formulário, com o `submit`, e não ao botão, com o `click`. O `click` acontece sempre que se carrega, mesmo com os campos errados. O `submit` só acontece quando o browser aceita o que está nos campos, e essa diferença faz falta na Parte 2.

Se a página continuar a recarregar, confirma que a função recebe o `evento` e que está ligada ao `submit` do formulário.

### Um envio certo acrescenta um objeto à lista

O formulário serve para pôr um mob novo na lista. Os mobs estão numa lista de objetos, como no tema 07, e o envio tem de juntar mais um.

Com os valores dos campos, o script monta um objeto com as mesmas propriedades dos outros. Acrescenta-o à lista com o `push` e desenha a página a partir da lista. É a regra do tema 07: os dados mudam primeiro.

```js
// Na função acrescentar, a seguir ao preventDefault.
// O campoTipo, o campoDica e a confirmacao encontram-se como o campoNome.
mobs.push({
  nome: campoNome.value,
  tipo: campoTipo.value,
  dica: campoDica.value
});
atualizar();
formulario.reset();
confirmacao.textContent = "Está na lista.";
```

Com três mobs na lista, um envio com "Vaca" passa por estes estados:

| Depois da linha | `mobs.length` | Os cartões na página | O campo do nome |
| --- | ---: | ---: | --- |
| O envio chega à função | 3 | 3 | Vaca |
| `mobs.push(…)` | 4 | 3 | Vaca |
| `atualizar()` | 4 | 4 | Vaca |
| `formulario.reset()` | 4 | 4 | vazio |

O `reset()` põe o formulário como estava quando a página abriu, com todos os campos de uma vez. Vem no fim: antes do `push`, o script lia campos já vazios.

Depois de um envio certo, a pessoa precisa de saber que correu bem. O elemento `output` mostra o resultado de uma ação, e o leitor de ecrã lê-o quando o texto muda. No HTML, começa vazio: `<output id="confirmacao"></output>`.

Mas nem tudo o que se escreve serve, e um envio tem dois caminhos:

```mermaid
flowchart LR
    envio["O envio do formulário"] --> funcao["acrescentar(evento)"]
    funcao --> valida["A validação"]
    valida -- "certo" --> push["Um objeto novo na lista"]
    push --> desenho["A página desenha-se a partir da lista"]
    valida -- "errado" --> mensagem["A mensagem junto do campo"]
```

Se o que se escreveu estiver certo, entra na lista e a página desenha-se outra vez. Se não estiver, aparece uma mensagem, e a lista fica igual. A validação é a Parte 2.

### O que vem de um campo é sempre texto

Um Creeper e um Lobo somam 14 corações. O formulário ganha um campo para os corações, `<input type="number">`, e escreve-se lá 7. O script soma os dois e mostra `147`, em vez de 21.

O `value` de qualquer campo é sempre um texto, mesmo num campo de número. É como o `input()` do Python, que também devolve texto. O `"7"` é o texto com o algarismo sete, e o `+` com um texto junta, como se viu no tema 06. Para fazer contas, o texto passa a número com o `Number()`, que faz o papel do `int()`:

| No script | Dá |
| --- | --- |
| `campoCoracoes.value` | `"7"`, um texto |
| `14 + campoCoracoes.value` | `"147"` |
| `Number(campoCoracoes.value)` | `7`, um número |
| `14 + Number(campoCoracoes.value)` | `21` |

Por isso, um número que vem de um campo guarda-se no objeto já convertido, com o `Number()`. Assim fica igual aos números que já estavam na lista, e as contas com ele dão certo. O erro engana, porque no cartão o `"7"` e o `7` escrevem-se da mesma forma. Só aparece na primeira conta.

O `Number()` nunca dá erro, nem com o que não é um número:

| O texto | `Number(texto)` | Porquê |
| --- | --- | --- |
| `"7"` | `7` | É um número escrito em texto |
| `"2.5"` | `2.5` | As casas decimais escrevem-se com ponto |
| `""` | `0` | Um texto vazio vale zero |
| `"sete"` | `NaN` | De *not a number*: não é um número |

Um campo vazio passa a 0 sem aviso nenhum. É mais uma razão para confirmar o que se escreveu antes de o aceitar.

## Parte 2: A validação

### O HTML recusa o que pode, com `required` e `maxlength`

Carrega-se em "Acrescentar" sem escrever nada, e a página ganha um cartão vazio. Ou escreve-se um nome com trezentas letras, que faz um cartão enorme.

Verificar o que se escreveu antes de o aceitar chama-se **validação**. Uma parte faz-se só com atributos do HTML, e o browser trata dela antes do evento `submit`:

| Atributo | O que o browser recusa |
| --- | --- |
| `required` | Enviar com o campo vazio, ou, num `select`, com a opção de valor vazio |
| `maxlength="20"` | Escrever mais de 20 caracteres: o campo para nos 20 |
| `min="1"` e `max="20"`, num campo de número | Enviar com um número fora desses limites |

```html
<input type="text" id="nome" required maxlength="20">
<select id="tipo" required>
  <option value="">Escolhe o tipo</option>
  <option value="hostil">hostil</option>
</select>
<input type="number" id="coracoes" required min="1" max="20">
```

Com o nome vazio, o browser não envia. Em vez disso, mostra um aviso junto do campo, na língua do browser, e põe o foco nele. A função do `submit` nem chega a correr.

A primeira opção do `select` tem o valor vazio de propósito. Com o `required`, obriga a escolher uma das outras. Sem o `value=""`, o valor dela era o texto "Escolhe o tipo", e o browser aceitava-a.

Os limites testam-se nas fronteiras. Com `min="1"` e `max="20"`, o 1 e o 20 passam, e o 0 e o 21 não. Um campo de número assim também recusa o 2.5, porque só aceita números inteiros.

### O script recusa o que o HTML não vê

Escreve-se um nome só com espaços. O `required` deixa passar, porque o campo não está vazio, e a página ganha um cartão sem nome. Ou escreve-se "Creeper", que já lá está.

O HTML só confirma regras simples, campo a campo. O resto confirma-o o script, na função do envio:

| O que se escreve no nome | O HTML, com `required` | O script |
| --- | --- | --- |
| Nada | Recusa | Nem chega a correr |
| Três espaços | Aceita | Recusa, depois do `trim()` |
| `creeper`, que já está na lista | Aceita | Recusa, depois de procurar na lista |
| `Vaca` | Aceita | Aceita |

O `trim()` tira os espaços do princípio e do fim de um texto, como o `strip()` do Python: `"   ".trim()` dá `""`, e `" Vaca ".trim()` dá `"Vaca"`.

Cada regra fica numa função, que recebe o que se escreveu e devolve a mensagem de erro. Quando está tudo certo, devolve um texto vazio:

```js
/**
 * Diz o que está mal na dica de um mob novo, ou devolve "" se estiver certa.
 * @param {string} dica a dica escrita, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando a dica serve
 */
function verificarDica(dica) {
  if (dica === "") {
    return "Escreve uma dica: só espaços não salvam ninguém.";
  }

  return "";
}
```

| Chamada | Devolve |
| --- | --- |
| `verificarDica("   ".trim())` | `"Escreve uma dica: só espaços não salvam ninguém."` |
| `verificarDica("Dá leite.")` | `""` |

O texto vazio quer dizer "sem erro", e confirma-se com um `if`. Uma função assim não mexe na página, e por isso testa-se na consola, sem preencher o formulário. A que verifica o nome segue a mesma forma, com um `for...of` que procura o nome na lista, e está no exemplo guiado.

Na função do envio, um erro acaba tudo ali. O `return` sai da função antes do `push`, e a lista fica igual:

```js
const dica = campoDica.value.trim();
const mensagem = verificarDica(dica);

if (mensagem !== "") {
  console.log(mensagem);
  return;
}

// Só chega aqui com a dica certa.
```

O erro típico é esquecer o `return`. A mensagem aparece, e o mob entra na lista na mesma.

### A mensagem fica junto do campo

Quando o nome está errado, quem preenche o formulário tem de saber três coisas: que campo é, o que está mal e onde corrigir.

A mensagem escreve-se num elemento por baixo do campo, com o `textContent`. A informação não fica só na cor: a mensagem diz, por palavras, o que está mal. O HTML não tem nenhum elemento que ligue a mensagem ao campo, para o leitor de ecrã os ler juntos. Por isso, entram dois atributos ARIA, como no tema 05:

- o `aria-describedby`, no campo, com o `id` da mensagem, liga-os: o leitor de ecrã lê o rótulo, o campo e a mensagem;
- o `aria-invalid="true"` diz que o campo tem um erro. O CSS usa-o, com um seletor de atributo, para mudar a cor da borda.

```html
<input type="text" id="nome" required maxlength="20" aria-describedby="erro-nome">
<span id="erro-nome" class="erro"></span>
```

O script põe o `aria-invalid` com o `setAttribute`, que recebe o nome do atributo e o valor. Tira-o com o `removeAttribute`, que recebe só o nome:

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

A função chama-se em todos os envios que chegam ao script, também nos certos, para a mensagem antiga desaparecer. Quem escreve "Creeper", corrige para "Vaca" e volta a enviar vê isto:

| Envio | `mensagem` | Por baixo do nome | O campo |
| --- | --- | --- | --- |
| Creeper | `"Esse mob já está na lista."` | A mensagem | Com `aria-invalid`, e com o foco |
| Vaca | `""` | Nada | Sem `aria-invalid` |

Se a função só se chamasse nos erros, a mensagem do Creeper ficava lá, com a Vaca já na lista. Quando é o browser que recusa o envio, o script não corre, e a mensagem antiga fica até ao envio seguinte.

Depois de mostrar o erro, o foco vai para o campo com a mensagem, com o `campoNome.focus()`, para se corrigir logo. O que já estava escrito fica nos campos: o `reset()` só se faz num envio certo. Rever: [O ARIA só entra quando o HTML não chega](05-acessibilidade-e-frameworks-de-css.md#o-aria-só-entra-quando-o-html-não-chega) e [O seletor de atributo escolhe pelo valor de um atributo](05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### A validação no browser não protege um servidor

As regras do HTML e do script ajudam quem preenche o formulário, porque mostram o erro antes de se perder tempo. Mas não protegem nada que esteja do outro lado.

No separador Elements, qualquer pessoa pode apagar o `required` de um campo, ou mudar o script, e enviar o que quiser. Quando a página enviar dados para um servidor, no 11.º ano, o servidor tem de confirmar tudo outra vez, à sua maneira.

## Parte 3: Os módulos

### Um módulo exporta o que outros ficheiros importam

Com o formulário, o `noite.js` ia passar das trezentas linhas, com os dados, as regras, o desenho e os botões, tudo no mesmo ficheiro. Quem quer mudar só uma regra tem de a procurar no meio do resto.

Um **módulo** é um ficheiro de JavaScript que escolhe o que deixa outros ficheiros usar. Não tem nada a ver com os módulos do teu curso. O que sai do módulo leva a palavra `export` à frente. Quem o usa recebe-o com o `import`, a dizer os nomes que quer e o ficheiro de onde vêm.

Este exemplo tem três ficheiros na mesma pasta: dois scripts e uma página. O `vida.js` exporta um valor e uma função. Até aqui, uma constante escrevia-se como os outros nomes. Um valor fixo do programa inteiro, como este, costuma ir em maiúsculas, como no Python:

```js
// vida.js: a vida de quem joga.
export const VIDA_INICIAL = 10;

export function tirarVida(vida, golpe) {
  return vida - golpe;
}
```

O `jogo.js` importa os dois e usa-os como se fossem seus:

```js
// jogo.js: o que acontece no jogo.
import { VIDA_INICIAL, tirarVida } from "./vida.js";

const vida = tirarVida(VIDA_INICIAL, 3);
console.log(vida);
```

A página liga-se só ao `jogo.js`, com o `type="module"`. É esta a única linha que o `head` dela precisa de ter a mais:

```html
<script type="module" src="jogo.js"></script>
```

Aberta por um servidor local, como a secção seguinte explica, a página escreve `7` na consola. O browser leu o `jogo.js`, viu o `import` e foi buscar o `vida.js`:

```mermaid
flowchart LR
    vida["vida.js: export VIDA_INICIAL, tirarVida"] --> jogo["jogo.js: import"]
    jogo --> pagina["A página"]
```

Há quatro regras:

| A regra | Se falhar |
| --- | --- |
| O caminho começa por `./`, que quer dizer "nesta pasta" | O browser não percebe o caminho, e o script não corre |
| O caminho leva a extensão, `./vida.js` | O ficheiro não se encontra, com um 404 |
| Só se importa o que tem `export` | A consola diz o nome que falta, e o script não corre |
| A página liga-se ao script com o `type="module"` | `Cannot use import statement outside a module` |

Um nome importado funciona como um `const`: não pode receber outro valor. Uma lista importada pode, ainda assim, ganhar objetos com o `push`, porque continua a ser a mesma lista.

Comparado com os scripts dos temas 06 e 07, um módulo muda isto:

| | Script com `defer` | Módulo |
| --- | --- | --- |
| Quando corre | Depois de o browser ler a página | Igual, e por isso não leva o `defer` |
| Abre com duplo clique | Sim | Não: precisa de um servidor |
| Pode usar o `import` | Não | Sim |
| Os nomes dele na consola | Veem-se, como em `mobs.length` | Não se veem: usa-se um ponto de paragem |

<details>
<summary>Para ires mais longe: o modo estrito</summary>

Um módulo corre em modo estrito, que recusa mais enganos. Por exemplo, dar um valor a um nome que nunca foi criado com `const` ou `let` passa a dar erro. Sem o modo estrito, o browser criava o nome em silêncio.

</details>

### Um módulo só abre por um servidor

Abre-se a página com duplo clique, como sempre. Aparece, mas sem nenhum cartão, e a consola mostra um erro a vermelho com as palavras `CORS policy`.

O que muda é a forma como a página chega ao browser:

| Como se abre | O endereço começa por | Os módulos |
| --- | --- | --- |
| Com duplo clique | `file://` | Não carregam, por segurança |
| Pelo servidor local | `http://127.0.0.1` | Carregam |

Para trabalhar no teu computador, chega o servidor local do Python, do tema 05. Na pasta da página, no terminal:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Se o terminal não reconhecer o comando `python`, usa `py`, no Windows, ou `python3`, no macOS. Depois abre-se o endereço `http://127.0.0.1:8000` no browser, e os cartões aparecem. O servidor fica a correr enquanto o terminal estiver aberto, e desliga-se com Ctrl+C.

Com o servidor, há mais uma coisa a saber. O browser guarda uma cópia dos ficheiros que recebe, a cache do tema 05. Ao recarregar, pode usar a cópia antiga de um ficheiro que mudaste, e parece que a mudança não funcionou. Por isso, enquanto trabalhas com o servidor, deixa as ferramentas do programador abertas, com a caixa Disable cache do separador Network marcada. Rever: [Um framework tem vantagens e custos](05-acessibilidade-e-frameworks-de-css.md#um-framework-tem-vantagens-e-custos).

## Exemplo guiado: o Sobrevive à Noite com formulário

A página inicial do Sobrevive à Noite ganha um formulário para acrescentar um mob. O script valida o que se escreve, mostra as mensagens junto dos campos e acrescenta o mob à lista. Os mobs e as regras passam para um módulo. Os ficheiros completos estão na pasta [sobrevive-a-noite-com-formulario](../exemplos/frontend/sobrevive-a-noite-com-formulario/README.md) dos exemplos, que parte da versão [com pesquisa](../exemplos/frontend/sobrevive-a-noite-com-pesquisa/README.md).

### Passo 1: As regras de um mob novo

Antes do código, decide-se o que se aceita em cada campo, e quem o confirma:

| Campo | O HTML recusa | O script recusa |
| --- | --- | --- |
| Nome | Vazio; mais de 20 caracteres | Só espaços; um nome que já está na lista |
| Tipo | A opção "Escolhe o tipo" | Nada: as outras opções servem todas |
| Corações | Vazio; fora de 1 a 20 | Nada |
| Dica | Vazia; mais de 80 caracteres | Só espaços |

Os corações vão só até 20, porque o site tem um desenho para cada número, de 1 a 20. O formulário não pergunta o que o mob larga nem pede um desenho. Todos os mobs novos ficam com `"???"` e com o desenho de um ponto de interrogação.

### Passo 2: O formulário no HTML

Por baixo da mensagem da lista vazia, entra um painel com o formulário e o `output` da confirmação. Cada campo tem o seu rótulo. O nome e a dica têm por baixo um `span` para a mensagem de erro, ligado ao campo pelo `aria-describedby`:

```html
<section class="painel avistamento">
  <h2>Viste outro mob?</h2>
  <form id="formulario-mob">
    <p>
      <label for="nome">Nome</label>
      <input type="text" id="nome" required maxlength="20" aria-describedby="erro-nome">
      <span id="erro-nome" class="erro"></span>
    </p>
    <p>
      <label for="tipo">Tipo</label>
      <select id="tipo" required>
        <option value="">Escolhe o tipo</option>
        <option value="hostil">hostil</option>
        <option value="neutro">neutro</option>
        <option value="pacífico">pacífico</option>
      </select>
    </p>
    <p>
      <label for="coracoes">Corações, de 1 a 20</label>
      <input type="number" id="coracoes" required min="1" max="20">
    </p>
    <p>
      <label for="dica">Dica</label>
      <textarea id="dica" rows="3" required maxlength="80" aria-describedby="erro-dica"></textarea>
      <span id="erro-dica" class="erro"></span>
    </p>
    <button type="submit">Acrescentar</button>
  </form>
  <!-- O resultado do envio, que o leitor de ecrã lê quando muda. -->
  <output id="confirmacao"></output>
</section>
```

O `estilos.css` ganha as regras dos campos e a cor do erro. A regra `.avistamento [aria-invalid="true"]` põe a borda vermelha num campo com erro. Se quiseres seguir os passos numa cópia da versão com pesquisa, traz primeiro desta pasta o `estilos.css` e a pasta `imagens`.

### Passo 3: O módulo dos dados

A lista dos mobs sai do `noite.js` e passa para um ficheiro novo, o `dados.js`, com o `export` à frente: `export const mobs = [`. As funções que verificam o nome e a dica também ficam lá, porque são regras sobre os dados:

```js
/**
 * Diz o que está mal no nome de um mob novo, ou devolve "" se estiver certo.
 * O nome não pode ficar vazio nem repetir o de um mob que já está na lista,
 * com maiúsculas ou sem elas.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
export function verificarNome(nome) {
  if (nome === "") {
    return "Escreve o nome do mob: só espaços não chegam.";
  }

  for (const mob of mobs) {
    if (mob.nome.toLowerCase() === nome.toLowerCase()) {
      return "Esse mob já está na lista.";
    }
  }

  return "";
}
```

O `return` dentro do ciclo sai da função no primeiro nome igual. O `return ""` do fim só corre quando o ciclo acabou sem encontrar nenhum. A seguir, no mesmo ficheiro, fica a `verificarDica` da Parte 2, agora com o `export` à frente.

### Passo 4: O noite.js importa o módulo

No topo do `noite.js`, a lista e as duas funções chegam pelo `import`. No `index.html`, a linha do script passa a `<script type="module" src="noite.js"></script>`, sem o `defer`:

```js
import { mobs, verificarNome, verificarDica } from "./dados.js";
```

Aos elementos que o script já encontrava juntam-se os do formulário:

```js
const formulario = document.querySelector("#formulario-mob");
const campoNome = document.querySelector("#nome");
const campoTipo = document.querySelector("#tipo");
const campoCoracoes = document.querySelector("#coracoes");
const campoDica = document.querySelector("#dica");
const erroNome = document.querySelector("#erro-nome");
const erroDica = document.querySelector("#erro-dica");
const confirmacao = document.querySelector("#confirmacao");
```

A função `filtrar` passa a chamar-se `atualizar` e a ler o texto do próprio campo de pesquisa, como no inventário do tema 07. Também vai ser chamada depois de um mob novo, e aí o evento é o envio do formulário. O parâmetro `evento` sai, o comentário de cima acompanha, e a primeira linha muda:

```js
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
```

No fim do ficheiro, a linha da pesquisa passa a `campoPesquisa.addEventListener("input", atualizar);`.

### Passo 5: A mensagem de cada campo

A função `mostrarErro`, da Parte 2, serve para os dois campos com regras do script. Entra no `noite.js` a seguir à função `atualizar`, tal como a Parte 2 a mostra.

### Passo 6: O envio

A função `acrescentar` junta tudo. Impede o envio de recarregar a página, verifica os dois campos e mostra as mensagens. Se estiver tudo certo, acrescenta o mob, desenha a lista e limpa o formulário. Entra a seguir à `mostrarErro`. No fim do ficheiro, uma linha liga-a ao evento: `formulario.addEventListener("submit", acrescentar);`.

```js
/**
 * Trata o envio do formulário: verifica o nome e a dica e, se estiverem
 * certos, acrescenta o mob à lista e desenha a página outra vez.
 * Com um erro, mostra a mensagem junto do campo, põe lá o foco e não
 * acrescenta nada; o que estava escrito fica nos campos.
 * @param {SubmitEvent} evento o envio do formulário; só chega aqui depois de
 *   o browser aceitar as regras do HTML
 */
function acrescentar(evento) {
  // Sem esta linha, o browser enviava o formulário e recarregava a página.
  evento.preventDefault();

  // Um nome só com espaços passa no required do HTML, mas fica vazio com o trim().
  const nome = campoNome.value.trim();
  const dica = campoDica.value.trim();

  const mensagemDoNome = verificarNome(nome);
  const mensagemDaDica = verificarDica(dica);
  mostrarErro(campoNome, erroNome, mensagemDoNome);
  mostrarErro(campoDica, erroDica, mensagemDaDica);

  // O foco vai para o primeiro campo com erro, para se corrigir logo.
  if (mensagemDoNome !== "") {
    confirmacao.textContent = "";
    campoNome.focus();
    return;
  }
  if (mensagemDaDica !== "") {
    confirmacao.textContent = "";
    campoDica.focus();
    return;
  }

  // O formulário não pergunta o que o mob larga: fica por descobrir.
  mobs.push({
    nome: nome,
    tipo: campoTipo.value,
    // O value é sempre texto: o Number() passa-o a número, como nos outros mobs.
    coracoes: Number(campoCoracoes.value),
    larga: "???",
    desenho: "imagens/misterio.svg",
    dica: dica
  });
  atualizar();

  formulario.reset();
  confirmacao.textContent = `${nome} está na lista. Ficou só nesta página: nada foi enviado para um servidor.`;
}
```

As duas mensagens atualizam-se sempre, mesmo quando só um campo tem erro, para a mensagem antiga do outro campo desaparecer. O foco vai para o primeiro campo errado, pela ordem do formulário.

### Passo 7: Abrir pelo servidor e verificar

Na pasta do exemplo, liga-se o servidor local e abre-se `http://127.0.0.1:8000`. Confirma-se:

1. Os sete cartões aparecem, com a pesquisa, a noite e as dicas.
2. Com o nome vazio, o browser não envia e mostra o seu aviso.
3. Com três espaços no nome, e o resto preenchido, aparece "Escreve o nome do mob: só espaços não chegam.". A borda do campo muda de cor, e o foco fica no campo. A dica escrita continua lá.
4. Com o nome "creeper", aparece "Esse mob já está na lista.".
5. Com "Vaca", pacífico, 5 corações e a dica "Dá leite e não faz perguntas.", aparece um oitavo cartão, e o formulário fica limpo.
6. Com "va" escrito na pesquisa, um mob novo com o nome "Vaca-cogumelo" aparece logo na lista filtrada.
7. A consola não mostra erros.

## Erros frequentes

### Cannot use import statement outside a module

O que se vê: `Uncaught SyntaxError: Cannot use import statement outside a module`, e nada do script funciona.

Porque acontece: o script tem um `import`, mas a página liga-se a ele sem o `type="module"`.

Como se corrige: escreve `<script type="module" src="noite.js"></script>`.

### Failed to load resource, com o 404

O que se vê: `Failed to load resource: the server responded with a status of 404 (File not found)`, e a página sem os cartões.

Porque acontece: o `import` aponta para um ficheiro que não existe. Falta a extensão, como `"./dados"` em vez de `"./dados.js"`, ou o nome do ficheiro está escrito de outra forma.

Como se corrige: compara o caminho do `import` com o nome do ficheiro na pasta, letra a letra, com o `./` e o `.js`. Se o ficheiro que falta for o `favicon.ico`, não é erro teu. É o ícone do separador, que o browser pede sempre e que esta página não tem.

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
