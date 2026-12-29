// noite.js: o comportamento da página inicial do Sobrevive à Noite.
// Guarda os mobs numa lista de objetos e desenha um cartão por mob. Liga o
// campo de pesquisa, que filtra os cartões pelo nome, e os dois botões, que
// fazem cair a noite e escondem as dicas.

// Os mobs: uma lista de objetos, um por mob. O tipo é "hostil", "neutro" ou
// "pacífico". Quando o mob não larga nada, a propriedade larga é um texto
// vazio, "".
const mobs = [
  {
    nome: "Creeper",
    tipo: "hostil",
    coracoes: 10,
    larga: "pólvora",
    desenho: "imagens/polvora.svg",
    dica: "Quando o ouves silvar, já é tarde. Corre."
  },
  {
    nome: "Esqueleto",
    tipo: "hostil",
    coracoes: 10,
    larga: "ossos e flechas",
    desenho: "imagens/osso.svg",
    dica: "Acerta-te de longe. Põe um bloco à tua frente."
  },
  {
    nome: "Zombie",
    tipo: "hostil",
    coracoes: 10,
    larga: "carne podre",
    desenho: "imagens/carne.svg",
    dica: "Arde ao sol. Aguenta até de manhã."
  },
  {
    nome: "Enderman",
    tipo: "neutro",
    coracoes: 20,
    larga: "uma pérola, às vezes",
    desenho: "imagens/perola.svg",
    dica: "Não lhe olhes para a cara."
  },
  {
    nome: "Lobo",
    tipo: "neutro",
    coracoes: 4,
    larga: "",
    desenho: "imagens/nada.svg",
    dica: "Dá-lhe ossos até ele ficar contigo."
  },
  {
    nome: "Ovelha",
    tipo: "pacífico",
    coracoes: 4,
    larga: "lã e carne",
    desenho: "imagens/la.svg",
    dica: "Três blocos de lã da mesma cor e três tábuas dão uma cama."
  },
  {
    nome: "Warden",
    tipo: "hostil",
    coracoes: 250,
    larga: "um catalisador de sculk",
    desenho: "imagens/catalisador.svg",
    dica: "Vive muito fundo. É cego, mas ouve-te: sai dali agachado."
  }
];

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
const corpo = document.querySelector("body");
const aviso = document.querySelector("#aviso");
const campoPesquisa = document.querySelector("#pesquisa");
const listaDeMobs = document.querySelector("#mobs");
const semResultados = document.querySelector("#sem-resultados");
const botaoNoite = document.querySelector("#botao-noite");
const botaoDicas = document.querySelector("#botao-dicas");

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
 * Mostra só os mobs cujo nome tem o texto escrito no campo de pesquisa,
 * sem distinguir as maiúsculas das minúsculas.
 * @param {Event} evento o evento input; evento.target é o campo de pesquisa
 */
function filtrar(evento) {
  const texto = evento.target.value.toLowerCase();
  const encontrados = [];

  for (const mob of mobs) {
    if (mob.nome.toLowerCase().includes(texto)) {
      encontrados.push(mob);
    }
  }

  desenharMobs(encontrados);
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

// O campo chama o filtrar sempre que o texto muda; cada botão chama a sua função.
campoPesquisa.addEventListener("input", filtrar);
botaoNoite.addEventListener("click", trocarNoite);
botaoDicas.addEventListener("click", trocarDicas);
