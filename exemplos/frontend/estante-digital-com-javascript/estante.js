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

// Cada clique num botão chama a sua função, que se passa pelo nome, sem parênteses.
botaoModo.addEventListener("click", trocarModo);
botaoVista.addEventListener("click", trocarVista);
