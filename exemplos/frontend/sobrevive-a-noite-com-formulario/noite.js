// noite.js: o comportamento da página inicial do Sobrevive à Noite.
// Desenha um cartão por mob e liga o campo de pesquisa, o formulário, que
// acrescenta um mob à lista, e os dois botões, da noite e das dicas.
// É um módulo: os mobs e as regras de um mob novo vêm do dados.js.

import { mobs, verificarNome, verificarDica } from "./dados.js";

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
const corpo = document.querySelector("body");
const aviso = document.querySelector("#aviso");
const campoPesquisa = document.querySelector("#pesquisa");
const listaDeMobs = document.querySelector("#mobs");
const semResultados = document.querySelector("#sem-resultados");
const botaoNoite = document.querySelector("#botao-noite");
const botaoDicas = document.querySelector("#botao-dicas");
const formulario = document.querySelector("#formulario-mob");
const campoNome = document.querySelector("#nome");
const campoTipo = document.querySelector("#tipo");
const campoCoracoes = document.querySelector("#coracoes");
const campoDica = document.querySelector("#dica");
const erroNome = document.querySelector("#erro-nome");
const erroDica = document.querySelector("#erro-dica");
const confirmacao = document.querySelector("#confirmacao");

/**
 * Cria o cartão de um mob, sem o pôr na página.
 * @param {object} mob um dos objetos da lista mobs
 * @returns {HTMLElement} o li do cartão, pronto a acrescentar à lista da página
 */
function criarCartao(mob) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo. De noite, o CSS usa-o para marcar os hostis.
  cartao.dataset.tipo = mob.tipo;

  // O alt é vazio porque o texto do cartão diz o que o desenho mostra.
  const desenho = document.createElement("img");
  desenho.src = mob.desenho;
  desenho.alt = "";
  desenho.classList.add("casa");
  cartao.append(desenho);

  const nome = document.createElement("h2");
  nome.textContent = mob.nome;
  cartao.append(nome);

  // A frase muda conforme o mob larga alguma coisa ou não.
  const dados = document.createElement("p");
  if (mob.larga === "") {
    dados.textContent = `Mob ${mob.tipo}, ${mob.coracoes} corações. Não larga nada.`;
  } else {
    dados.textContent = `Mob ${mob.tipo}, ${mob.coracoes} corações. Larga ${mob.larga}.`;
  }
  cartao.append(dados);

  // Há um desenho dos corações para cada número: coracoes-4.svg, coracoes-10.svg...
  const vida = document.createElement("img");
  vida.src = `imagens/coracoes-${mob.coracoes}.svg`;
  vida.alt = "";
  cartao.append(vida);

  // A classe "dica" é a que o botão das dicas esconde.
  const dica = document.createElement("p");
  dica.textContent = mob.dica;
  dica.classList.add("dica");
  cartao.append(dica);

  return cartao;
}

/**
 * Desenha na página um cartão por mob da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem de que não há resultados.
 * @param {object[]} lista os mobs a mostrar
 */
function desenharMobs(lista) {
  listaDeMobs.textContent = "";

  for (const mob of lista) {
    listaDeMobs.append(criarCartao(mob));
  }

  if (lista.length === 0) {
    semResultados.classList.remove("escondido");
  } else {
    semResultados.classList.add("escondido");
  }
}

/**
 * Desenha só os mobs cujo nome tem o texto do campo de pesquisa, sem
 * distinguir as maiúsculas das minúsculas. É chamada quando se escreve na
 * pesquisa e depois de acrescentar um mob, e por isso lê o próprio campo.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontrados = [];

  for (const mob of mobs) {
    if (mob.nome.toLowerCase().includes(texto)) {
      encontrados.push(mob);
    }
  }

  desenharMobs(encontrados);
}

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
 * trata dos cartões todos de uma vez. Muda também o texto do botão.
 * Não devolve nada.
 */
function trocarDicas() {
  listaDeMobs.classList.toggle("sem-dicas");

  if (listaDeMobs.classList.contains("sem-dicas")) {
    botaoDicas.textContent = "Mostrar as dicas";
  } else {
    botaoDicas.textContent = "Esconder as dicas";
  }
}

// Quando a página abre, desenham-se todos os mobs.
desenharMobs(mobs);

// O campo chama o atualizar sempre que o texto muda. O formulário chama o
// acrescentar quando é enviado, e cada botão chama a sua função.
campoPesquisa.addEventListener("input", atualizar);
formulario.addEventListener("submit", acrescentar);
botaoNoite.addEventListener("click", trocarNoite);
botaoDicas.addEventListener("click", trocarDicas);
