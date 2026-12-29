// dados.js: os mobs do Sobrevive à Noite e as regras de um mob novo.
// É um módulo: o que tem export à frente pode ser usado noutros ficheiros.
// Não mexe na página. Recebe textos e devolve mensagens.

// Os mobs: uma lista de objetos, um por mob. O tipo é "hostil", "neutro" ou
// "pacífico". Quando o mob não larga nada, a propriedade larga é um texto
// vazio, "".
export const mobs = [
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

/**
 * Diz o que está mal no nome de um mob novo, ou devolve "" se estiver certo.
 * O nome não pode ficar vazio nem repetir o de um mob que já está na lista,
 * com maiúsculas ou sem elas.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
export function verificarNome(nome) {
  if (nome === "") {
    return "Escreve o nome do mob: só espaços não chegam.";
  }

  for (const mob of mobs) {
    if (mob.nome.toLowerCase() === nome.toLowerCase()) {
      return "Esse mob já está na lista.";
    }
  }

  return "";
}

/**
 * Diz o que está mal na dica de um mob novo, ou devolve "" se estiver certa.
 * @param {string} dica a dica escrita, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando a dica serve
 */
export function verificarDica(dica) {
  if (dica === "") {
    return "Escreve uma dica: só espaços não salvam ninguém.";
  }

  return "";
}
