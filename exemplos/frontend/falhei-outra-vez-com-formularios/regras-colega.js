// regras-colega.js: as regras da inscrição no direto das panquecas, do colega.

// O número de lugares, em maiúsculas por ser um valor fixo.
export const LUGARES = 6;

/**
 * Diz o que está mal no nome de uma inscrição, ou devolve "" se estiver certo.
 * @param {string} nome o nome escrito, já sem os espaços das pontas
 * @returns {string} a mensagem de erro, ou "" quando o nome serve
 */
function verificarNome(nome) {
  if (nome.length < 2) {
    return "Um nome tem pelo menos duas letras.";
  }

  return "";
}
