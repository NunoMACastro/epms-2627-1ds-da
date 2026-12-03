![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: JavaScript e DOM

Praticas o script de uma página, os textos e as classes que mudam, os cliques e os botões desligados. Os exercícios 1 a 5 são obrigatórios. Os ficheiros ficam numa pasta desta ficha, fora do teu site. Lá dentro fica a pasta `banda-da-escola-concerto`, com os ficheiros do cenário, o teu `concerto.js` e os ficheiros do exercício 5. Quando terminares, entrega a pasta como o professor disser. Para rever: o [guia do tema](../06-javascript-e-dom.md) e o [laboratório](../laboratorios/06-javascript-e-dom-laboratorio.md).

## O cenário

A Banda da Escola, das fichas anteriores, vai dar um concerto no fim do período e quer uma página para ele. A página tem o alinhamento das músicas, os músicos em palco e um contador das músicas já tocadas. A página tem o HTML e o CSS, e os botões ainda não fazem nada: o JavaScript escreves tu, no `concerto.js`.

Dentro da pasta da ficha, cria a pasta `banda-da-escola-concerto`, com estes dois ficheiros. Copia-os tal como estão.

O `index.html`:

```html
<!doctype html>
<!-- Página do concerto da Banda da Escola. O JavaScript escreves tu,
     no concerto.js, nos exercícios da ficha. Conteúdo fictício. -->
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Concerto | Banda da Escola</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <main>
      <h1>O concerto da Banda da Escola</h1>
      <p>Sexta-feira, 18 de dezembro, às 18h, no auditório.</p>

      <section>
        <h2>O alinhamento</h2>
        <button id="botao-alinhamento">Mostrar o alinhamento</button>
        <ol id="alinhamento" class="escondido">
          <li>Abertura em Lá</li>
          <li>Corredor B</li>
          <li>Intervalo de Cinco Minutos</li>
          <li>Toque de Saída</li>
          <li>Última Fila</li>
        </ol>
      </section>

      <section>
        <h2>No palco</h2>
        <ul>
          <li id="vocalista" class="em-palco">Inês, voz</li>
          <li id="guitarrista" class="em-palco">Duarte, guitarra</li>
          <li id="baterista">Leonor, bateria</li>
        </ul>
      </section>

      <section>
        <h2>Durante o concerto</h2>
        <p id="tocadas">Músicas tocadas: 0 de 5</p>
        <button id="botao-tocar">Tocar a seguinte</button>
      </section>
    </main>
  </body>
</html>
```

O `estilos.css`:

```css
/* estilos.css: a folha de estilos da página do concerto da Banda da Escola.
   As classes "escondido" e "em-palco" mudam o aspeto dos elementos que as têm. */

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

/* Os botões com a letra da página e a cor da banda na borda. */
button {
  padding: 0.5rem 1rem;
  border: 2px solid #5b2a86;
  border-radius: 0.5rem;
  font: inherit;
  background-color: #ffffff;
  cursor: pointer;
}

/* Um botão desligado fica mais claro, e o cursor mostra que não se pode carregar. */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* O foco do teclado bem visível: uma moldura grossa, afastada do botão. */
button:focus-visible {
  outline: 3px solid #5b2a86;
  outline-offset: 2px;
}

/* Um elemento com esta classe não aparece na página. */
.escondido {
  display: none;
}

/* Quem está em palco: o nome a negrito, com uma barra à esquerda.
   O sinal não depende só da cor, para se ver também sem cores. */
.em-palco {
  padding-left: 0.5rem;
  border-left: 0.5rem solid #5b2a86;
  font-weight: bold;
}
```

## Exercício 1: O script e o título com o número de músicas

Liga a página a um ficheiro `concerto.js`, na mesma pasta. O script guarda o número de músicas do concerto numa constante, `totalDeMusicas`, com o valor 5. Quando a página abre, o título fica com o texto que já tem, seguido do número de músicas, tirado dessa constante. O script não escreve outra vez o texto do título: lê-o da página e acrescenta-lhe o número.

| `totalDeMusicas` | O título |
| --- | --- |
| 5 | O concerto da Banda da Escola: 5 músicas |
| 6 | O concerto da Banda da Escola: 6 músicas |

No fim, deixa o valor 5. A consola não mostra erros.

Rever: [O script liga-se no head, com defer](../06-javascript-e-dom.md#o-script-liga-se-no-head-com-defer), [O textContent muda o texto](../06-javascript-e-dom.md#o-textcontent-muda-o-texto) e [Os textos juntam-se com o acento grave](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

## Exercício 2: O alinhamento que se mostra e esconde

No `concerto.js`, o botão do alinhamento mostra a lista das músicas, se ela estiver escondida, e esconde-a, se estiver à vista. Quando a lista está à vista, o botão diz quantas músicas vai esconder, com o número tirado da constante do exercício 1.

| Clique | A lista | O botão diz |
| --- | --- | --- |
| A página abre | Escondida | Mostrar o alinhamento |
| 1.º | À vista | Esconder as 5 músicas |
| 2.º | Escondida | Mostrar o alinhamento |

Confirma que o botão funciona com Enter e com a barra de espaços.

Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe).

## Exercício 3: As músicas tocadas

Quando a página abre, o parágrafo do contador mostra o total de músicas, tirado da constante. Cada clique em "Tocar a seguinte" conta mais uma música tocada e atualiza o parágrafo. Quando a última música é tocada, o botão passa a dizer "Fim do concerto" e fica desligado. O fim do concerto vem da constante `totalDeMusicas`, e não de um 5 escrito na condição. Assim, se a banda acrescentar uma música, muda-se só a constante.

| Cliques | O parágrafo | O botão |
| --- | --- | --- |
| 0 | Músicas tocadas: 0 de 5 | Tocar a seguinte, ligado |
| 4 | Músicas tocadas: 4 de 5 | Tocar a seguinte, ligado |
| 5 | Músicas tocadas: 5 de 5 | Fim do concerto, desligado |

Testa também com `totalDeMusicas` a 6: o parágrafo começa em "Músicas tocadas: 0 de 6", e o botão só se desliga no sexto clique. Depois, volta a pôr 5.

Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda) e [Um botão desligado não responde](../06-javascript-e-dom.md#um-botão-desligado-não-responde).

<details>
<summary>Pista</summary>

O número de músicas tocadas tem de se lembrar do clique anterior. Pensa em que sítio do ficheiro crias esse nome, para ele não voltar ao início em cada clique.

</details>

## Exercício 4: A baterista que vem de autocarro

A Leonor, a baterista, vem de autocarro, e só sobe ao palco se o autocarro chegar com 10 minutos de atraso, ou menos. No `concerto.js`, guarda o atraso numa constante, em minutos. Quando a página abre, se a Leonor chegar a tempo, o nome dela fica com a classe `em-palco`, como os outros dois. Se não chegar, o nome fica sem a classe e o texto passa a "Leonor, bateria (ainda não chegou)". Assim, quem não vê o negrito também sabe.

| Atraso | O nome da baterista |
| --- | --- |
| 0 | Leonor, bateria, a negrito, com a barra |
| 10 | Leonor, bateria, a negrito, com a barra |
| 12 | Leonor, bateria (ainda não chegou), sem negrito nem barra |

Rever: [Uma condição decide se a página muda](../06-javascript-e-dom.md#uma-condição-decide-se-a-página-muda).

## Exercício 5: Os três erros do colega

Um colega escreveu outra versão do script, com o alinhamento e o contador, mas a página não funciona como devia. Na pasta `banda-da-escola-concerto`, faz uma cópia do `index.html` com o nome `erros.html` e, nela, troca o `concerto.js` do `script` por `erros.js`. Cria o `erros.js` com este conteúdo, que tem três erros de propósito:

```js
// erros.js: a versão do colega, com três erros de propósito.
const alinhamento = document.querySelector("#alinhamento");
const botaoAlinhamento = document.querySelector("#botao-alinhamento");
const textoTocadas = document.querySelector("#tocadas");
const botaoTocar = document.querySelector("#botao-tocar");

/**
 * Mostra o alinhamento, se estiver escondido, ou esconde-o, se estiver à vista.
 */
function mostrarOuEsconderAlinhamento() {
  alinhamento.classList.toggle(".escondido");
}

/**
 * Conta mais uma música tocada e, na última, desliga o botão.
 */
function tocar() {
  let tocadas = 0;
  tocadas = tocadas + 1;
  textoTocadas.textContent = `Músicas tocadas: ${tocadas} de 5`;

  if (tocadas = 5) {
    botaoTocar.textContent = "Fim do concerto";
    botaoTocar.disabled = true;
  }
}

botaoAlinhamento.addEventListener("click", mostrarOuEsconderAlinhamento);
botaoTocar.addEventListener("click", tocar);
```

A página devia fazer isto. O botão do alinhamento mostra e esconde a lista. Cada clique em "Tocar a seguinte" conta mais uma música, até 5. No quinto clique, o botão passa a dizer "Fim do concerto" e desliga-se. Abre o `erros.html`, experimenta os dois botões e corrige os três erros, um de cada vez, sem mudar o resto do ficheiro. No fim do `erros.js`, regista cada erro como na fase 7 do laboratório: o caso, o tipo, a hipótese e o que mudou.

Rever: [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros) e [O ponto de paragem para o código a meio](../06-javascript-e-dom.md#o-ponto-de-paragem-para-o-código-a-meio).

<details>
<summary>Pista</summary>

A consola não mostra nenhum dos três erros, porque o script corre até ao fim sem parar. No botão do alinhamento, confirma no separador Elements se a classe que chega à lista é a que o CSS espera. No contador, põe um ponto de paragem dentro da função `tocar` e vê o valor de `tocadas` em cada clique.

</details>

## Desafios

1. A página ganha uma mensagem escondida, "Obrigado, escola!", no fim da secção "Durante o concerto". A mensagem aparece no clique da última música, ao mesmo tempo que o botão se desliga.
2. Um botão "Intervalo", na secção "Durante o concerto", esconde a secção "No palco" e passa a dizer "Fim do intervalo". Durante o intervalo, o "Tocar a seguinte" fica desligado. No fim do intervalo, tudo volta ao que estava, mas o "Tocar a seguinte" continua desligado se o concerto já tiver acabado.

## Critérios de conclusão

- O `concerto.js` faz os exercícios 1 a 4, e a consola não mostra erros.
- Os casos das tabelas dos exercícios 1 a 4 foram testados, também com o `totalDeMusicas` a 6 e com os três atrasos.
- No `erros.html`, o alinhamento aparece e desaparece, e o contador vai de 0 a 5 e desliga o botão no fim. O `erros.js` tem no fim um comentário para cada um dos três erros.

![Rodapé](../../imagens/rodape.png)
