// colega.js: a página do direto das panquecas, do colega, com três erros de propósito.
import { LUGARES, verificarNome } from "./regras-colega.js";

const inscritos = [
  { nome: "Leonor", idade: 12 },
  { nome: "Duarte", idade: 15 },
  { nome: "Matilde", idade: 17 },
  { nome: "Afonso", idade: 14 }
];

const formulario = document.querySelector("#formulario-panquecas");
const campoNome = document.querySelector("#nome");
const campoIdade = document.querySelector("#idade");
const erroNome = document.querySelector("#erro-nome");
const botaoInscrever = document.querySelector("#botao-inscrever");
const confirmacao = document.querySelector("#confirmacao");
const textoLugares = document.querySelector("#lugares");
const listaDosInscritos = document.querySelector("#lista-dos-inscritos");

/**
 * Desenha os inscritos e os lugares livres. Com tudo cheio, desativa o botão.
 */
function desenharInscritos() {
  listaDosInscritos.textContent = "";

  for (const inscrito of inscritos) {
    const item = document.createElement("li");
    let texto = `${inscrito.nome}, ${inscrito.idade} anos`;
    if (inscrito.idade === 12) {
      texto = `${texto} (traz um adulto)`;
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
 * @param {SubmitEvent} evento o envio do formulário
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
  confirmacao.textContent = `${nome} vai falhar em direto.`;
}

desenharInscritos();
formulario.addEventListener("submit", inscrever);
