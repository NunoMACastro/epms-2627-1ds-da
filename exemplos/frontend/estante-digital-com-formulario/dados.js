// dados.js: os recursos da Estante Digital e as regras de uma sugestão.
// É um módulo: o que outro ficheiro pode usar sai daqui com o export, e o
// estante.js recebe-o com o import.

// Os recursos da Estante: uma lista de objetos, um por recurso.
// Cada objeto tem o nome, o tipo, a descrição e a página própria. Quando o
// recurso não tem página própria, a página é um texto vazio, "".
export const recursos = [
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

/**
 * Diz o que está mal no nome de uma sugestão, ou devolve "" se estiver certo.
 * O nome não pode ficar vazio e não pode repetir o de um recurso que já
 * está na Estante, com maiúsculas ou sem elas.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
export function verificarNome(nome) {
  if (nome === "") {
    return "Escreve o nome do recurso: só espaços não chegam.";
  }

  for (const recurso of recursos) {
    if (recurso.nome.toLowerCase() === nome.toLowerCase()) {
      return "Já há um recurso com esse nome na Estante.";
    }
  }

  return "";
}

/**
 * Diz o que está mal na descrição de uma sugestão, ou devolve "" se estiver certa.
 * @param {string} descricao a descrição escrita, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando a descrição serve
 */
export function verificarDescricao(descricao) {
  if (descricao === "") {
    return "Escreve uma descrição curta: só espaços não chegam.";
  }

  return "";
}
