![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Listas e eventos

Praticas uma lista de objetos, uma conta com um ciclo, uma caixa de seleção, um botão em cada item e a lista vazia. Os exercícios 1 a 5 são obrigatórios. Trabalhas numa pasta desta ficha, fora do teu site. Lá fica a pasta `banda-da-escola-alinhamento`, com os ficheiros do cenário, o `alinhamento.js` e os do exercício 5. No fim, entregas a pasta da forma combinada com o professor. Para rever: o [guia do tema](../07-listas-e-eventos.md) e o [laboratório](../laboratorios/07-listas-e-eventos-laboratorio.md).

## O cenário

A Banda da Escola, das fichas anteriores, quer uma página com o alinhamento do concerto. As músicas vivem numa lista, no script. A página mostra a duração total, deixa ver só as músicas curtas e tem um botão para tirar cada música. O JavaScript escreves tu, no `alinhamento.js`.

Dentro da pasta da ficha, cria a pasta `banda-da-escola-alinhamento`, com estes dois ficheiros. Copia-os tal como estão.

O `index.html`:

```html
<!doctype html>
<!-- Página do alinhamento do concerto da Banda da Escola. O JavaScript
     escreves tu, no alinhamento.js, nos exercícios da ficha. Conteúdo fictício. -->
<html lang="pt-PT">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alinhamento | Banda da Escola</title>
    <link rel="stylesheet" href="estilos.css">
  </head>
  <body>
    <main>
      <h1>O alinhamento do concerto</h1>
      <p id="duracao">Duração total: 0 minutos</p>

      <p>
        <input type="checkbox" id="so-curtas">
        <label for="so-curtas">Mostrar só as músicas curtas, de 3 minutos ou menos</label>
      </p>

      <ol id="alinhamento"></ol>

      <p id="alinhamento-vazio" class="escondido">Não há músicas para mostrar.</p>
    </main>
  </body>
</html>
```

O `estilos.css`:

```css
/* estilos.css: a folha de estilos da página do alinhamento da Banda da Escola.
   A classe "escondido" só faz efeito quando o JavaScript a põe num elemento. */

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

/* O título na cor da banda. */
h1 {
  color: #5b2a86;
}

/* Cada música do alinhamento, com espaço por baixo, para os botões não se tocarem. */
#alinhamento li {
  margin-bottom: 0.5rem;
}

/* Os botões com a letra da página e a cor da banda na borda. */
button {
  margin-left: 0.5rem;
  padding: 0.25rem 0.75rem;
  border: 2px solid #5b2a86;
  border-radius: 0.5rem;
  font: inherit;
  background-color: #ffffff;
  cursor: pointer;
}

/* O foco do teclado bem visível, nos botões e na caixa de seleção. */
button:focus-visible,
input:focus-visible {
  outline: 3px solid #5b2a86;
  outline-offset: 2px;
}

/* Um elemento com esta classe não aparece na página. */
.escondido {
  display: none;
}
```

## Exercício 1: O alinhamento desenhado pela lista

Liga a página a um ficheiro `alinhamento.js`, na mesma pasta, que começa por esta lista, com um objeto por música:

```js
const alinhamento = [
  { titulo: "Abertura em Lá", minutos: 4 },
  { titulo: "Corredor B", minutos: 3 },
  { titulo: "Intervalo de Cinco Minutos", minutos: 5 },
  { titulo: "Toque de Saída", minutos: 2 },
  { titulo: "Última Fila", minutos: 4 }
];
```

Quando a página abre, a lista numerada mostra uma música por objeto, pela ordem da lista. Cada música tem o título e os minutos entre parênteses, como "Abertura em Lá (4 min)". As músicas de 5 minutos ou mais levam também a palavra "longa": "Intervalo de Cinco Minutos (5 min, longa)". Testa também com uma sexta música de 6 minutos, à tua escolha, no fim da lista. Aparece com a palavra "longa", sem mudares mais nada no script. Depois tira-a.

Rever: [Uma função desenha a lista toda](../07-listas-e-eventos.md#uma-função-desenha-a-lista-toda) e [Cada cartão pode ser diferente](../07-listas-e-eventos.md#cada-cartão-pode-ser-diferente).

## Exercício 2: A duração total

O parágrafo da duração mostra a soma dos minutos das músicas, calculada pelo script a partir da lista.

| A lista | O parágrafo |
| --- | --- |
| As cinco músicas | Duração total: 18 minutos |
| Sem o "Intervalo de Cinco Minutos" | Duração total: 13 minutos |

Para testar o segundo caso, tira o objeto da lista, recarrega e volta a pô-lo.

Rever: [O for...of percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista).

## Exercício 3: Só as músicas curtas

Quando se marca a caixa "Mostrar só as músicas curtas", a lista mostra só as músicas de 3 minutos ou menos. A duração total passa a ser a dessas músicas. Quando se desmarca, volta o alinhamento todo.

| A caixa | As músicas | O parágrafo |
| --- | --- | --- |
| Desmarcada | As cinco | Duração total: 18 minutos |
| Marcada | Corredor B e Toque de Saída | Duração total: 5 minutos |

A caixa também se marca com o teclado: com o foco nela, a barra de espaços marca-a e desmarca-a.

Rever: [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu) e [Procurar um texto dentro de outro](../07-listas-e-eventos.md#procurar-um-texto-dentro-de-outro).

## Exercício 4: Tirar uma música

**a)** Cada música ganha um botão "Tirar", que a tira do alinhamento. A duração total acompanha: com a caixa desmarcada, tirar o "Intervalo de Cinco Minutos" deixa as outras quatro músicas e "Duração total: 13 minutos".

Rever: [O botão de cada cartão sabe qual é o seu](../07-listas-e-eventos.md#o-botão-de-cada-cartão-sabe-qual-é-o-seu).

**b)** Depois de tirar uma música, a lista continua a respeitar a caixa das curtas. Quando não há músicas para mostrar, aparece a frase "Não há músicas para mostrar.". Continua a partir da alínea a), sem recarregar a página:

| O que fazes | As músicas | O parágrafo |
| --- | --- | --- |
| Marcas a caixa e tiras o "Corredor B" | Toque de Saída | Duração total: 2 minutos |
| Desmarcas a caixa | Abertura em Lá, Toque de Saída e Última Fila | Duração total: 10 minutos |
| Tiras as três | Nenhuma, com a frase | Duração total: 0 minutos |

Rever: [Os dados mudam primeiro, e a página desenha-se a partir deles](../07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles) e [A lista vazia tem uma mensagem](../07-listas-e-eventos.md#a-lista-vazia-tem-uma-mensagem).

<details>
<summary>Pista</summary>

Depois de tirar uma música, a página desenha-se outra vez. Pensa em quem decide o que se desenha nesse momento: o botão sabe que música tirou, mas não sabe se a caixa está marcada.

</details>

## Exercício 5: Os três erros do colega

Um colega fez a página do ensaio geral, com outras músicas, e marcou as que são novas. Na pasta `banda-da-escola-alinhamento`, faz uma cópia do `index.html` com o nome `erros.html`. Nela, troca o `alinhamento.js` do `script` por `erros.js`, e o texto do rótulo da caixa por "Mostrar só as músicas novas". O `erros.js` tem este conteúdo, com três erros de propósito:

```js
// erros.js: a página do ensaio geral, do colega, com três erros de propósito.
const ensaio = [
  { titulo: "Abertura em Lá", minutos: 4, nova: false },
  { titulo: "Corredor B", minutos: 3, nova: true },
  { titulo: "Toque de Saída", minutos: 2, nova: true },
  { titulo: "Última Fila", minutos: 4, nova: false }
];

const listaDoAlinhamento = document.querySelector("#alinhamento");
const textoDuracao = document.querySelector("#duracao");
const caixa = document.querySelector("#so-curtas");

/**
 * Desenha as músicas da lista recebida e mostra a duração total delas.
 */
function desenharEnsaio(lista) {
  listaDoAlinhamento.textContent = "";
  let total = 0;

  for (const musica of ensaio) {
    const item = document.createElement("li");
    item.textContent = `${musica.titulo}, ${musica.minutos} minutos`;
    listaDoAlinhamento.append(item);
    total = musica.minutos;
  }

  textoDuracao.textContent = `Duração total: ${total} minutos`;
}

/**
 * Desenha só as músicas novas, com a caixa marcada, ou todas, com ela desmarcada.
 */
function mudarFiltro(evento) {
  if (evento.target.value) {
    const novas = [];
    for (const musica of ensaio) {
      if (musica.nova) {
        novas.push(musica);
      }
    }
    desenharEnsaio(novas);
  } else {
    desenharEnsaio(ensaio);
  }
}

desenharEnsaio(ensaio);
caixa.addEventListener("change", mudarFiltro);
```

A página devia mostrar as quatro músicas, como "Corredor B, 3 minutos", e a duração total de 13 minutos. Com a caixa marcada, só as duas músicas novas, com 5 minutos; com ela desmarcada, as quatro outra vez. Abre o `erros.html`, experimenta e corrige os três erros, um de cada vez, sem mudar o resto do ficheiro. No fim do `erros.js`, regista cada erro como na fase 7 do laboratório 06: o caso, o tipo, a hipótese e o que mudou.

Rever: [O ponto de paragem para o código a meio](../06-javascript-e-dom.md#o-ponto-de-paragem-para-o-código-a-meio) e [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

<details>
<summary>Pista</summary>

A consola não mostra nenhum dos três erros. Põe um ponto de paragem dentro do ciclo do `desenharEnsaio`. Segue, volta a volta, o `musica`, o `total` e a lista que a função recebeu. Para a caixa, segue o valor da condição do `if`, com a caixa marcada e desmarcada.

</details>

## Desafios

1. A página ganha um botão "Desfazer", por cima da lista, que volta a pôr no fim do alinhamento a última música tirada. Sem nada para desfazer, o botão está desligado. Depois de desfazer, volta a desligar-se, até se tirar outra música.
2. Cada música, menos a primeira do alinhamento, ganha um botão "Subir", que a troca com a música de cima, no alinhamento. Com a caixa das curtas marcada, a troca faz-se na mesma no alinhamento todo, e veem-se só as curtas, pela ordem nova.

## Critérios de conclusão

- O `alinhamento.js` faz os exercícios 1 a 4, e a consola não mostra erros.
- Os casos dos exercícios 1 a 4 foram testados, também a música de 6 minutos e as alíneas do exercício 4 por ordem, sem recarregar.
- No `erros.html`, aparecem as quatro músicas do ensaio, com 13 minutos, e a caixa mostra e esconde as novas. O `erros.js` tem no fim o registo dos três erros.

![Rodapé](../../imagens/rodape.png)
