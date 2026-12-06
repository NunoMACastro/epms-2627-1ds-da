// equipa.js: o comportamento da página da equipa de criaturas.
// Guarda a equipa numa lista de objetos e desenha um cartão por criatura,
// com o total dos níveis das criaturas à vista. O campo de pesquisa filtra
// os cartões pelo nome, e o botão de cada cartão liberta a criatura dele.

// A equipa: uma lista de objetos, um por criatura. É let, e não const,
// porque libertar uma criatura põe neste nome uma lista nova, sem ela.
let equipa = [
  { nome: "Faíscão", tipo: "elétrico", nivel: 5, imagem: "imagens/faiscao.svg" },
  { nome: "Gotinha", tipo: "água", nivel: 3, imagem: "imagens/gotinha.svg" },
  { nome: "Brasinha", tipo: "fogo", nivel: 4, imagem: "imagens/brasinha.svg" },
  { nome: "Rebento", tipo: "planta", nivel: 2, imagem: "imagens/rebento.svg" }
];

// Os elementos da página de que o script precisa.
const listaDaEquipa = document.querySelector("#equipa");
const equipaVazia = document.querySelector("#equipa-vazia");
const campoPesquisa = document.querySelector("#pesquisa");
const totalDosNiveis = document.querySelector("#total");

/**
 * Cria o cartão de uma criatura, com o retrato, o nome, o tipo, o nível
 * e o botão "Libertar". Não põe o cartão na página: devolve-o.
 * @param {object} criatura um dos objetos da lista equipa
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(criatura) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor e o seu emblema.
  cartao.dataset.tipo = criatura.tipo;

  // O retrato. Uma criatura capturada no formulário não tem a propriedade
  // imagem, e fica com a silhueta das criaturas por descobrir.
  const retrato = document.createElement("img");
  if (criatura.imagem !== undefined) {
    retrato.src = criatura.imagem;
  } else {
    retrato.src = "imagens/por-descobrir.svg";
  }
  retrato.alt = "";
  cartao.append(retrato);

  const nome = document.createElement("h2");
  nome.textContent = criatura.nome;
  cartao.append(nome);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${criatura.tipo}. Nível ${criatura.nivel}.`;
  cartao.append(dados);

  // O botão guarda o nome da criatura no atributo data-nome. No clique, a
  // função libertar lê-o, para saber de que criatura é o botão.
  const botao = document.createElement("button");
  botao.textContent = "Libertar";
  botao.dataset.nome = criatura.nome;
  botao.addEventListener("click", libertar);
  cartao.append(botao);

  return cartao;
}

/**
 * Desenha na página um cartão por criatura da lista recebida, e escreve
 * a soma dos níveis dessas criaturas. Apaga primeiro os cartões que lá
 * estavam, para não ficarem repetidos. Se a lista vier vazia, mostra a mensagem.
 * @param {object[]} lista as criaturas a mostrar
 */
function desenharEquipa(lista) {
  listaDaEquipa.textContent = "";
  let total = 0;

  for (const criatura of lista) {
    listaDaEquipa.append(criarCartao(criatura));
    total = total + criatura.nivel;
  }

  totalDosNiveis.textContent = `Níveis das criaturas à vista, somados: ${total}.`;

  if (lista.length === 0) {
    equipaVazia.classList.remove("escondido");
  } else {
    equipaVazia.classList.add("escondido");
  }
}

/**
 * Desenha só as criaturas da equipa cujo nome tem o texto do campo de
 * pesquisa, sem distinguir as maiúsculas das minúsculas. É chamada quando
 * se escreve no campo e depois de libertar uma criatura.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontradas = [];

  for (const criatura of equipa) {
    if (criatura.nome.toLowerCase().includes(texto)) {
      encontradas.push(criatura);
    }
  }

  desenharEquipa(encontradas);
}

/**
 * Liberta a criatura do botão carregado: põe na equipa uma lista nova, sem
 * ela, e desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão "Libertar" carregado
 */
function libertar(evento) {
  const nomeALibertar = evento.target.dataset.nome;
  const novaEquipa = [];

  for (const criatura of equipa) {
    if (criatura.nome !== nomeALibertar) {
      novaEquipa.push(criatura);
    }
  }

  equipa = novaEquipa;
  atualizar();
}

// Quando a página abre, desenha-se a equipa toda.
desenharEquipa(equipa);

// O campo chama o atualizar sempre que o texto muda.
campoPesquisa.addEventListener("input", atualizar);
