// estante.js: o comportamento da página inicial da Estante Digital.
// Desenha os recursos, filtra-os pela pesquisa, acrescenta os que se sugerem
// no formulário e liga os botões do modo escuro e da vista compacta.
// É um módulo: os recursos e as regras da sugestão vêm do dados.js.

import { recursos, verificarNome, verificarDescricao } from "./dados.js";

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
const corpo = document.querySelector("body");
const listaDeRecursos = document.querySelector("#recursos");
const semResultados = document.querySelector("#sem-resultados");
const campoPesquisa = document.querySelector("#pesquisa");
const botaoModo = document.querySelector("#botao-modo");
const botaoVista = document.querySelector("#botao-vista");

// Os elementos do formulário da sugestão.
const formulario = document.querySelector("#formulario-sugestao");
const campoNome = document.querySelector("#nome");
const campoTipo = document.querySelector("#tipo");
const campoDescricao = document.querySelector("#descricao");
const erroNome = document.querySelector("#erro-nome");
const erroDescricao = document.querySelector("#erro-descricao");
const confirmacao = document.querySelector("#confirmacao");

/**
 * Cria o cartão de um recurso, sem o pôr na página.
 * @param {object} recurso um dos objetos da lista recursos
 * @returns {HTMLElement} o li do cartão, pronto a acrescentar à lista da página
 */
function criarCartao(recurso) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor de ficha.
  cartao.dataset.tipo = recurso.tipo;

  // O nome é uma ligação quando o recurso tem página própria, e texto quando não tem.
  if (recurso.pagina !== "") {
    const ligacao = document.createElement("a");
    ligacao.href = recurso.pagina;
    ligacao.textContent = recurso.nome;
    cartao.append(ligacao);
  } else {
    cartao.append(recurso.nome);
  }

  cartao.append(` (${recurso.tipo})`);

  // A descrição fica num span com a classe "descricao", para a vista compacta a esconder.
  const descricao = document.createElement("span");
  descricao.classList.add("descricao");
  descricao.textContent = `: ${recurso.descricao}`;
  cartao.append(descricao);

  return cartao;
}

/**
 * Desenha na página um cartão por recurso da lista recebida.
 * Apaga primeiro os cartões que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem de que não há resultados.
 * @param {object[]} lista os recursos a mostrar
 */
function desenharRecursos(lista) {
  listaDeRecursos.textContent = "";

  for (const recurso of lista) {
    listaDeRecursos.append(criarCartao(recurso));
  }

  if (lista.length === 0) {
    semResultados.classList.remove("escondido");
  } else {
    semResultados.classList.add("escondido");
  }
}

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
 * Põe ou tira a classe "compacta" na lista dos recursos, e o CSS esconde
 * ou mostra as descrições de todos os cartões de uma vez. Muda também o
 * texto do botão. Não devolve nada.
 */
function trocarVista() {
  listaDeRecursos.classList.toggle("compacta");

  if (listaDeRecursos.classList.contains("compacta")) {
    botaoVista.textContent = "Vista completa";
  } else {
    botaoVista.textContent = "Vista compacta";
  }
}

// Quando a página abre, desenham-se todos os recursos.
desenharRecursos(recursos);

// Cada elemento chama a sua função: o campo a cada letra, o formulário no
// envio e cada botão no clique.
campoPesquisa.addEventListener("input", atualizar);
formulario.addEventListener("submit", sugerir);
botaoModo.addEventListener("click", trocarModo);
botaoVista.addEventListener("click", trocarVista);
