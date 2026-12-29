// quadro.js: o comportamento da tier list completa.
// Guarda as coisas numa lista de objetos e desenha um cartão por coisa, na
// linha do tier dela, com o total dos votos à vista. O campo de pesquisa
// filtra os cartões pelo nome, e o botão de cada cartão tira a coisa dele.

// As coisas do quadro: uma lista de objetos, um por coisa. É let, e não const,
// porque tirar uma coisa põe neste nome uma lista nova, sem ela.
let coisas = [
  { nome: "Cama", tipo: "bloco", tier: "S", votos: 9, imagem: "imagens/cama.svg" },
  { nome: "Tocha", tipo: "bloco", tier: "S", votos: 8, imagem: "imagens/tocha.svg" },
  { nome: "Picareta", tipo: "ferramenta", tier: "A", votos: 7, imagem: "imagens/picareta.svg" },
  { nome: "Pão", tipo: "comida", tier: "B", votos: 6, imagem: "imagens/pao.svg" },
  { nome: "Espada", tipo: "combate", tier: "C", votos: 4, imagem: "imagens/espada.svg" },
  { nome: "Barco", tipo: "ferramenta", tier: "D", votos: 1, imagem: "imagens/barco.svg" },
  { nome: "Escudo", tipo: "combate", tier: "B", votos: 5, imagem: "imagens/escudo.svg" }
];

// Os tiers, do melhor para o pior. Cada um tem uma lista na página, com o id
// "tier-S", "tier-A" e assim por diante.
const tiers = ["S", "A", "B", "C", "D"];

// Os elementos da página de que o script precisa.
const campoPesquisa = document.querySelector("#pesquisa");
const quadroVazio = document.querySelector("#quadro-vazio");
const totalDosVotos = document.querySelector("#total");

/**
 * Cria o cartão de uma coisa, com o nome, o desenho, o tipo, os votos e o
 * botão "Tirar". Não põe o cartão na página: devolve-o.
 * @param {object} coisa um dos objetos da lista coisas
 * @returns {HTMLElement} o li do cartão
 */
function criarCartao(coisa) {
  const cartao = document.createElement("li");
  // O tipo fica no atributo data-tipo, e o CSS dá a cada tipo a sua cor.
  cartao.dataset.tipo = coisa.tipo;

  const nome = document.createElement("h3");
  nome.textContent = coisa.nome;
  cartao.append(nome);

  // Uma coisa acrescentada no formulário não tem a propriedade imagem, e
  // fica com um ponto de interrogação.
  const desenho = document.createElement("img");
  if (coisa.imagem !== undefined) {
    desenho.src = coisa.imagem;
  } else {
    desenho.src = "imagens/misterio.svg";
  }
  desenho.alt = "";
  cartao.append(desenho);

  const dados = document.createElement("p");
  dados.textContent = `Tipo: ${coisa.tipo}. Votos: ${coisa.votos}.`;
  cartao.append(dados);

  // O botão guarda o nome da coisa no atributo data-nome. No clique, a função
  // tirar lê-o, para saber de que coisa é o botão.
  const botao = document.createElement("button");
  botao.textContent = "Tirar";
  botao.dataset.nome = coisa.nome;
  botao.addEventListener("click", tirar);
  cartao.append(botao);

  return cartao;
}

/**
 * Desenha no quadro um cartão por coisa da lista recebida, na linha do tier
 * dela, e escreve a soma dos votos dessas coisas. Apaga primeiro os cartões
 * que lá estavam, para não ficarem repetidos.
 * Se a lista vier vazia, mostra a mensagem.
 * @param {object[]} lista as coisas a mostrar
 */
function desenharQuadro(lista) {
  for (const tier of tiers) {
    document.querySelector(`#tier-${tier}`).textContent = "";
  }

  let total = 0;
  for (const coisa of lista) {
    const linha = document.querySelector(`#tier-${coisa.tier}`);
    linha.append(criarCartao(coisa));
    total = total + coisa.votos;
  }

  totalDosVotos.textContent = `Votos à vista: ${total}.`;

  if (lista.length === 0) {
    quadroVazio.classList.remove("escondido");
  } else {
    quadroVazio.classList.add("escondido");
  }
}

/**
 * Desenha só as coisas cujo nome tem o texto do campo de pesquisa, sem
 * distinguir as maiúsculas das minúsculas. É chamada quando se escreve no
 * campo e depois de tirar uma coisa.
 */
function atualizar() {
  const texto = campoPesquisa.value.toLowerCase();
  const encontradas = [];

  for (const coisa of coisas) {
    if (coisa.nome.toLowerCase().includes(texto)) {
      encontradas.push(coisa);
    }
  }

  desenharQuadro(encontradas);
}

/**
 * Tira a coisa do botão carregado: põe em coisas uma lista nova, sem ela, e
 * desenha a página outra vez a partir dos dados.
 * @param {Event} evento o clique; evento.target é o botão "Tirar" carregado
 */
function tirar(evento) {
  const nomeATirar = evento.target.dataset.nome;
  const novasCoisas = [];

  for (const coisa of coisas) {
    if (coisa.nome !== nomeATirar) {
      novasCoisas.push(coisa);
    }
  }

  coisas = novasCoisas;
  atualizar();
}

// Quando a página abre, desenha-se o quadro todo.
desenharQuadro(coisas);

// O campo chama o atualizar sempre que o texto muda.
campoPesquisa.addEventListener("input", atualizar);
