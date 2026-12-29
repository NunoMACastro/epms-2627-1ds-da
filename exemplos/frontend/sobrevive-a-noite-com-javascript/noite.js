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

// Cada clique num botão chama a sua função. Dá-se só o nome dela, sem parênteses.
botaoNoite.addEventListener("click", trocarNoite);
botaoDicas.addEventListener("click", trocarDicas);
