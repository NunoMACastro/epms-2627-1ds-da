// regras-colega.js: as regras da inscrição no direto das panquecas, do colega.

// O número de lugares, em maiúsculas por ser um valor fixo.
export const LUGARES = 6;

/**
 * Diz o que está mal no nome de uma inscrição, ou devolve "" se estiver certo.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @param {object[]} lista os inscritos, onde se procura um nome igual
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
function verificarNome(nome, lista) {
  if (nome === "") {
    return "Escreve o teu nome: só espaços não chegam.";
  }

  for (const inscrito of lista) {
    if (inscrito.nome.toLowerCase() === nome.toLowerCase()) {
      return "Esse nome já está na lista.";
    }
  }

  return "";
}
