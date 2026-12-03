// estante.js: o comportamento da página inicial da Estante Digital.
// Guarda os recursos numa lista de objetos e desenha um cartão por recurso.
// Liga o campo de pesquisa, que filtra os cartões pelo nome, e os botões
// do modo escuro e da vista compacta.

// Os recursos da Estante: uma lista de objetos, um por recurso.
// Cada objeto tem o nome, o tipo, a descrição e a página própria. Quando o
// recurso não tem página própria, a página é um texto vazio, "".
const recursos = [
  {
    nome: "Primeiros passos na Web",
    tipo: "livro",
    descricao: "livro para quem nunca escreveu uma página, disponível na biblioteca da escola.",
    pagina: "primeiros-passos-na-web.html"
  },
  {
    nome: "Pequeno dicionário de HTML",
    tipo: "livro",
    descricao: "consulta rápida das etiquetas mais usadas, com um exemplo curto para cada uma.",
    pagina: ""
  },
  {
    nome: "Como uma página chega ao teu ecrã",
    tipo: "vídeo",
    descricao: "vídeo de 12 minutos sobre o que acontece entre escreveres um endereço e veres a página.",
    pagina: ""
  },
  {
    nome: "Títulos, listas e ligações em 10 minutos",
    tipo: "vídeo",
    descricao: "demonstração passo a passo, boa para rever antes de um teste.",
    pagina: ""
  },
  {
    nome: "Laboratório de Etiquetas",
    tipo: "sítio",
    descricao: "sítio onde se escreve HTML de um lado e se vê o resultado do outro.",
    pagina: ""
  },
  {
    nome: "Cartões de estudo da Web",
    tipo: "aplicação",
    descricao: "aplicação de perguntas e respostas para treinar o vocabulário da disciplina.",
    pagina: ""
  }
];

// Os elementos de que o script precisa, encontrados uma vez, quando a página abre.
const corpo = document.querySelector("body");
const listaDeRecursos = document.querySelector("#recursos");
const semResultados = document.querySelector("#sem-resultados");
const campoPesquisa = document.querySelector("#pesquisa");
const botaoModo = document.querySelector("#botao-modo");
const botaoVista = document.querySelector("#botao-vista");

/**
 * Cria o cartão de um recurso, sem o pôr na página.
 * @param {object} recurso um dos objetos da lista recursos
 * @returns {HTMLElement} o li do cartão, pronto a acrescentar à lista da página
 */
function criarCartao(recurso) {
  const cartao = document.createElement("li");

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
 * Mostra só os recursos cujo nome tem o texto escrito no campo de pesquisa,
 * sem distinguir as maiúsculas das minúsculas.
 * @param {Event} evento o evento input; evento.target é o campo de pesquisa
 */
function filtrar(evento) {
  const texto = evento.target.value.toLowerCase();
  const encontrados = [];

  for (const recurso of recursos) {
    if (recurso.nome.toLowerCase().includes(texto)) {
      encontrados.push(recurso);
    }
  }

  desenharRecursos(encontrados);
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

// O campo chama o filtrar sempre que o texto muda; cada botão chama a sua função.
campoPesquisa.addEventListener("input", filtrar);
botaoModo.addEventListener("click", trocarModo);
botaoVista.addEventListener("click", trocarVista);
