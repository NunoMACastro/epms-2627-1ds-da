![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Formulários, validação e módulos

Praticas as regras de um formulário, o envio sem recarregar a página, as mensagens junto dos campos, um limite de lugares e um módulo. Os exercícios 1 a 6 são obrigatórios. Trabalhas numa pasta desta ficha, fora do teu site, com as pastas `banda-da-escola-inscricoes` e `banda-da-escola-percussao`. A pasta da ficha entrega-se como o professor combinar. Para rever: o [guia do tema](../08-formularios-validacao-e-modulos.md) e o [laboratório](../laboratorios/08-formularios-validacao-e-modulos-laboratorio.md).

## O cenário

A página dos ensaios abertos da Banda da Escola, na ficha 05, falava de uma página para as inscrições. É esta: um formulário para alguém se inscrever no ensaio aberto e a lista dos inscritos. O ensaio tem 10 lugares, e a sala tem uma só bateria. As regras do formulário e o JavaScript escreves tu.

Dentro da pasta da ficha, cria a pasta `banda-da-escola-inscricoes`, com estes dois ficheiros. Copia-os tal como estão.

O `index.html`:

```html
<!doctype html>
<!-- Página das inscrições no ensaio aberto da Banda da Escola. As regras do
     formulário e o JavaScript escreves tu, nos exercícios da ficha. Conteúdo fictício. -->
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Inscrições | Banda da Escola</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <main>
      <h1>A inscrição no ensaio aberto</h1>
      <p>Sexta-feira, 11 de dezembro, às 17h, na sala de música. Há uma só bateria na sala.</p>

      <form id="formulario-inscricao">
        <label for="nome">O teu nome</label>
        <input type="text" id="nome" aria-describedby="erro-nome">
        <span id="erro-nome" class="erro"></span>

        <label for="instrumento">O instrumento</label>
        <select id="instrumento" aria-describedby="erro-instrumento">
          <option>Escolhe o instrumento</option>
          <option value="guitarra">guitarra</option>
          <option value="baixo">baixo</option>
          <option value="bateria">bateria</option>
          <option value="teclado">teclado</option>
          <option value="voz">voz</option>
        </select>
        <span id="erro-instrumento" class="erro"></span>

        <label for="idade">A tua idade</label>
        <input type="number" id="idade">

        <button type="submit" id="botao-inscrever">Inscrever</button>
        <output id="confirmacao"></output>
      </form>

      <h2>Os inscritos</h2>
      <p id="lugares">Ainda não há inscritos.</p>
      <ol id="lista-dos-inscritos"></ol>
    </main>
  </body>
</html>
```

O `estilos.css`:

```css
/* estilos.css: a folha de estilos da página das inscrições da Banda da Escola.
   A borda de erro só aparece quando o script marca um campo com aria-invalid. */

/* O corpo da página: a letra, as cores de base e a largura do texto. */
body {
  max-width: 40rem;
  margin: 0 auto;
  padding: 1rem;
  font-family: system-ui, "Segoe UI", Arial, sans-serif;
  line-height: 1.5;
  color: #222222;
  background-color: #f6f2fb;
}

/* Os títulos na cor da banda. */
h1,
h2 {
  color: #5b2a86;
}

/* Cada rótulo na sua linha, por cima do campo, com espaço antes. */
label {
  display: block;
  margin-top: 0.75rem;
}

/* Os campos com a letra da página e uma borda que se vê bem. */
input,
select {
  padding: 0.25rem 0.5rem;
  border: 2px solid #6b6b6b;
  border-radius: 0.25rem;
  font: inherit;
}

/* Um campo marcado com erro pelo script fica com a borda na cor do erro. */
[aria-invalid="true"] {
  border-color: #b00020;
}

/* As mensagens de erro, por baixo do campo, na cor do erro. */
.erro {
  display: block;
  color: #b00020;
}

/* Os botões com a letra da página e a cor da banda na borda. */
button {
  padding: 0.5rem 1rem;
  border: 2px solid #5b2a86;
  border-radius: 0.5rem;
  font: inherit;
  background-color: #ffffff;
  cursor: pointer;
}

/* O botão do formulário na sua linha, afastado dos campos. */
form button {
  display: block;
  margin: 1rem 0 0.5rem;
}

/* Um botão desligado fica mais claro, e o cursor mostra que não se pode carregar. */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* O foco do teclado bem visível, nos campos e no botão. */
input:focus-visible,
select:focus-visible,
button:focus-visible {
  outline: 3px solid #5b2a86;
  outline-offset: 2px;
}
```

## Exercício 1: As regras do HTML

Sem nenhum script, o browser já pode recusar o que não serve. Acrescenta ao `index.html` as regras que faltam, só com atributos:

- o nome é obrigatório e tem, no máximo, 40 caracteres;
- o instrumento é obrigatório, e a opção "Escolhe o instrumento" não conta como escolha;
- a idade é obrigatória, de 12 a 18 anos.

| O que fazes | O que deves ver |
| --- | --- |
| Carregas em "Inscrever" com tudo vazio | O browser não envia e avisa no nome |
| Escreves o nome e deixas "Escolhe o instrumento" | O browser avisa no instrumento |
| Escolhes o instrumento e escreves 11 na idade, e depois 19 | O browser avisa na idade |
| Tentas escrever um nome com mais de 40 caracteres | O 41.º carácter já não entra |
| Escreves Rita, escolhes guitarra e escreves 12 | O browser envia: a página recarrega, e o endereço acaba em `?` |

Experimenta também a idade 18, que o browser aceita. No último caso, a página recarrega porque ainda não há script. O exercício 2 trata disso.

Rever: [O HTML recusa o que pode, com `required` e `maxlength`](../08-formularios-validacao-e-modulos.md#o-html-recusa-o-que-pode-com-required-e-maxlength).

<details>
<summary>Pista</summary>

Se o browser aceitar o "Escolhe o instrumento", vê o que um script leria nesse campo. Com essa opção escolhida, escreve na consola `document.querySelector("#instrumento").value`.

</details>

## Exercício 2: A inscrição sem recarregar a página

Liga a página a um ficheiro `inscricoes.js`, na mesma pasta. Com tudo certo, carregar em "Inscrever" já não recarrega a página. A pessoa entra no fim da lista dos inscritos, como "Rita, guitarra, 15 anos", e o formulário fica limpo. Por baixo do botão, aparece "Rita entrou na lista.". O parágrafo por cima da lista diz quantos são os inscritos e a idade média deles, calculada pelo script.

| Inscreves | O parágrafo |
| --- | --- |
| Ninguém, ao abrir a página | Ainda não há inscritos. |
| Rita, guitarra, 15 | Inscritos: 1 de 10. Idade média: 15 anos. |
| Tomás, bateria, 13 | Inscritos: 2 de 10. Idade média: 14 anos. |
| Inês, voz, 17 | Inscritos: 3 de 10. Idade média: 15 anos. |

Com outras idades, a média pode ter casas decimais, como 14.25, e está certo. Inscreve também uma pessoa com o Enter, no campo do nome. E inscreve uma com o nome `<b>Rui</b>`: aparece na lista tal e qual, com os sinais, e não a negrito.

Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista) e [O que vem de um campo é sempre texto](../08-formularios-validacao-e-modulos.md#o-que-vem-de-um-campo-é-sempre-texto).

<details>
<summary>Pista</summary>

A média é a soma das idades a dividir pelo número de inscritos. A soma pode fazer-se no mesmo ciclo que desenha a lista, como a duração total do alinhamento, na ficha 07.

</details>

## Exercício 3: As mensagens junto dos campos

O script passa a confirmar duas regras que o HTML não vê. O nome não pode ter só espaços, nem repetir o de um inscrito, com maiúsculas ou sem elas. E a bateria só pode ter um inscrito, porque há uma só na sala. Cada mensagem aparece por baixo do seu campo. Como no guia, cada regra fica numa função que devolve a mensagem de erro, ou `""` quando está tudo certo.

Para testar, recarrega e inscreve outra vez a Rita, guitarra, 15, e o Tomás, bateria, 13. Depois, sem recarregar:

| Escreves e escolhes | O que deves ver |
| --- | --- |
| Três espaços no nome, voz, 16 | Por baixo do nome: "Escreve o teu nome: só espaços não chegam." |
| rita, voz, 16 | Por baixo do nome: "Esse nome já está na lista." |
| RITA, com dois espaços antes e dois depois, voz, 16 | Por baixo do nome: "Esse nome já está na lista." |
| Inês, bateria, 17 | Por baixo do instrumento: "A bateria já tem quem a toque: escolhe outro instrumento." |
| tomás, bateria, 17 | As duas mensagens, e o foco no nome |
| Inês, guitarra, 17 | Nenhuma mensagem: a Inês entra na lista |

Com uma mensagem, ninguém entra na lista. O campo com erro fica com a borda na cor do erro e recebe o foco, e o que estava escrito fica nos campos. A confirmação da inscrição anterior também desaparece. Depois de uma inscrição certa, as mensagens e as bordas de erro desaparecem.

Rever: [O script recusa o que o HTML não vê](../08-formularios-validacao-e-modulos.md#o-script-recusa-o-que-o-html-não-vê) e [A mensagem fica junto do campo](../08-formularios-validacao-e-modulos.md#a-mensagem-fica-junto-do-campo).

<details>
<summary>Pista</summary>

Experimenta cada função na consola antes de a ligares ao formulário. Chama-a com a lista dos inscritos e também com uma lista vazia, `[]`.

</details>

## Exercício 4: Os lugares acabam

O ensaio tem 10 lugares. Quando o último fica ocupado, o botão "Inscrever" desliga-se, e o parágrafo acaba com "As inscrições estão fechadas.". Para não preencheres o formulário dez vezes, o número de lugares fica num só sítio do script. Testa com 3, mudando só esse sítio, e no fim volta a pôr 10.

Com 3 lugares, e as inscrições da Rita, guitarra, 15, do Tomás, bateria, 13, e da Inês, voz, 17:

| Inscritos | O parágrafo | O botão |
| --- | --- | --- |
| A Rita e o Tomás | Inscritos: 2 de 3. Idade média: 14 anos. | Ligado |
| A Rita, o Tomás e a Inês | Inscritos: 3 de 3. Idade média: 15 anos. As inscrições estão fechadas. | Desligado |

Com o botão desligado, o Enter no campo do nome também já não inscreve ninguém. Com 10 lugares outra vez, a primeira inscrição diz "Inscritos: 1 de 10.".

Rever: [Um botão desligado não responde](../06-javascript-e-dom.md#um-botão-desligado-não-responde).

## Exercício 5: As regras num módulo

As regras da inscrição passam para um módulo, o `regras.js`, na mesma pasta: o número de lugares e as duas funções do exercício 3. O `inscricoes.js` importa-as, e a página liga-se a ele como módulo. O que mexe na página fica no `inscricoes.js`.

Abre a pasta `banda-da-escola-inscricoes` no VS Code e, nela, um terminal, no menu Terminal, com New Terminal. Liga lá o servidor local e abre a página pelo endereço `http://127.0.0.1:8000`. Deixa as ferramentas do programador abertas, com a caixa Disable cache do separador Network marcada. Sem ela, um ficheiro que mudaste pode vir da cópia antiga que o browser guardou.

- Os casos dos exercícios 2 a 4 dão o mesmo que antes.
- Muda o número de lugares para 3, só no `regras.js`. A primeira inscrição diz "Inscritos: 1 de 3.", e as inscrições fecham à terceira. Depois volta a pôr 10.
- A consola não mostra erros.

Rever: [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam) e [Um módulo só abre por um servidor](../08-formularios-validacao-e-modulos.md#um-módulo-só-abre-por-um-servidor).

<details>
<summary>Pista</summary>

Se, ao inscrever, a consola disser que um nome "is not defined", vê em que ficheiro está a linha do erro. Esse ficheiro só conhece os seus nomes e os que importa.

</details>

## Exercício 6: Os três erros do colega

Um colega fez a página das inscrições no ensaio de percussão, também com um módulo. Dentro da pasta da ficha, cria a pasta `banda-da-escola-percussao`, com uma cópia do `estilos.css` do cenário e estes três ficheiros. Os dois scripts têm três erros de propósito.

O `index.html`:

```html
<!doctype html>
<!-- Página das inscrições no ensaio de percussão, do colega. Os scripts
     têm três erros de propósito, para os encontrares. Conteúdo fictício. -->
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Ensaio de percussão | Banda da Escola</title>
    <link rel="stylesheet" href="estilos.css">
    <script type="module" src="percussao.js"></script>
  </head>
  <body>
    <main>
      <h1>A inscrição no ensaio de percussão</h1>
      <p>Quem tem 12 anos, a idade mais nova que pode entrar, vai com um padrinho da banda.</p>

      <form id="formulario-percussao">
        <label for="nome">O teu nome</label>
        <input type="text" id="nome" required maxlength="40" aria-describedby="erro-nome">
        <span id="erro-nome" class="erro"></span>

        <label for="idade">A tua idade</label>
        <input type="number" id="idade" required min="12" max="18">

        <button type="submit" id="botao-inscrever">Inscrever</button>
        <output id="confirmacao"></output>
      </form>

      <h2>Os inscritos</h2>
      <p id="lugares"></p>
      <ol id="lista-dos-inscritos"></ol>
    </main>
  </body>
</html>
```

O `regras.js`:

```js
// regras.js: as regras da inscrição no ensaio de percussão, do colega.

// O número de lugares do ensaio, em maiúsculas por ser um valor fixo.
export const LUGARES = 6;

/**
 * Diz o que está mal no nome de uma inscrição, ou devolve "" se estiver certo.
 */
function verificarNome(nome, lista) {
  if (nome === "") {
    return "Escreve o teu nome: só espaços não chegam.";
  }

  for (const inscrito of lista) {
    if (inscrito.nome.toLowerCase() === nome.toLowerCase()) {
      return "Esse nome já está na lista.";
    }
  }

  return "";
}
```

O `percussao.js`:

```js
// percussao.js: a página do ensaio de percussão, do colega, com três erros de propósito.
import { LUGARES, verificarNome } from "./regras.js";

const inscritos = [
  { nome: "Leonor", idade: 12 },
  { nome: "Duarte", idade: 15 },
  { nome: "Matilde", idade: 17 },
  { nome: "Afonso", idade: 14 }
];

const formulario = document.querySelector("#formulario-percussao");
const campoNome = document.querySelector("#nome");
const campoIdade = document.querySelector("#idade");
const erroNome = document.querySelector("#erro-nome");
const botaoInscrever = document.querySelector("#botao-inscrever");
const confirmacao = document.querySelector("#confirmacao");
const textoLugares = document.querySelector("#lugares");
const listaDosInscritos = document.querySelector("#lista-dos-inscritos");

/**
 * Desenha os inscritos e os lugares livres. Com o ensaio cheio, desliga o botão.
 */
function desenharInscritos() {
  listaDosInscritos.textContent = "";

  for (const inscrito of inscritos) {
    const item = document.createElement("li");
    let texto = `${inscrito.nome}, ${inscrito.idade} anos`;
    if (inscrito.idade === 12) {
      texto = `${texto} (vai com um padrinho)`;
    }
    item.textContent = texto;
    listaDosInscritos.append(item);
  }

  textoLugares.textContent = `Lugares livres: ${LUGARES - inscritos.length}.`;

  if (inscritos.length > LUGARES) {
    botaoInscrever.disabled = true;
  }
}

/**
 * Trata o envio: confirma o nome e, se servir, junta a inscrição à lista.
 */
function inscrever(evento) {
  evento.preventDefault();
  const nome = campoNome.value.trim();

  const mensagem = verificarNome(nome, inscritos);
  if (mensagem !== "") {
    erroNome.textContent = mensagem;
    campoNome.setAttribute("aria-invalid", "true");
    confirmacao.textContent = "";
    campoNome.focus();
    return;
  }

  erroNome.textContent = "";
  campoNome.removeAttribute("aria-invalid");

  inscritos.push({ nome: nome, idade: campoIdade.value });
  desenharInscritos();

  formulario.reset();
  confirmacao.textContent = `${nome} entrou na lista.`;
}

desenharInscritos();
formulario.addEventListener("submit", inscrever);
```

A página devia mostrar os quatro inscritos, com "(vai com um padrinho)" na Leonor, e "Lugares livres: 2.". Uma inscrição nova de 12 anos também leva "(vai com um padrinho)". Com os seis lugares ocupados, o parágrafo diz "Lugares livres: 0.", e o botão desliga-se.

Desliga o servidor do exercício 5, com Ctrl+C. Abre a pasta `banda-da-escola-percussao` numa janela nova do VS Code e, nela, um terminal. Liga lá outro servidor, na porta 8001, para o browser não confundir estes ficheiros com os do exercício 5, que têm os mesmos nomes:

```bash
python -m http.server 8001 --bind 127.0.0.1
```

Abre `http://127.0.0.1:8001`, com o Disable cache marcado. Experimenta e corrige os três erros, um de cada vez, sem mudar o resto dos ficheiros. No fim do `percussao.js`, regista cada erro como na fase 7 do laboratório 06: o caso, o tipo, a hipótese e o que mudou.

Rever: [O ponto de paragem para o código a meio](../06-javascript-e-dom.md#o-ponto-de-paragem-para-o-código-a-meio) e [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam).

<details>
<summary>Pista</summary>

Só um dos erros aparece na consola, e esse impede o resto do script de correr: lê a mensagem até ao fim. Para os outros dois, reproduz cada caso que falha e segue os valores com um ponto de paragem, dentro do `desenharInscritos`.

</details>

## Desafios

1. Cada inscrito ganha um botão "Desistir", que o tira da lista. A idade média acompanha, e um lugar que fica livre volta a ligar o botão "Inscrever". Sem inscritos, o parágrafo volta a dizer "Ainda não há inscritos.".
2. Com os lugares todos ocupados, o botão "Inscrever" não se desliga: passa a dizer "Entrar na lista de espera". Quem se inscreve a seguir vai para uma segunda lista, por baixo, com o título "A lista de espera". O mesmo nome não pode estar nas duas listas, e na lista de espera a regra da bateria não conta.

## Critérios de conclusão

- O formulário recusa, no HTML, os campos vazios, a opção "Escolhe o instrumento" e as idades fora de 12 a 18.
- O `inscricoes.js` e o `regras.js` fazem os exercícios 2 a 5, pelo servidor local, e a consola não mostra erros.
- Os casos dos exercícios 1 a 5 foram testados, também os 3 lugares e a mudança só no `regras.js`.
- A página do colega mostra o padrinho nas pessoas de 12 anos e fecha com os seis lugares ocupados. O `percussao.js` tem no fim o registo dos três erros.

![Rodapé](../../imagens/rodape.png)
