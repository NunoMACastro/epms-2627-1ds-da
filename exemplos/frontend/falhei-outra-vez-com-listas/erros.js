// erros.js: a página dos bastidores, do colega, com três erros de propósito.
const bastidores = [
  { titulo: "A câmara caiu", minutos: 4, novo: false },
  { titulo: "O gato desligou a luz", minutos: 3, novo: true },
  { titulo: "Esqueci-me de gravar", minutos: 2, novo: true },
  { titulo: "O vizinho veio reclamar", minutos: 4, novo: false }
];

const listaDaCompilacao = document.querySelector("#compilacao");
const textoDuracao = document.querySelector("#duracao");
const caixa = document.querySelector("#so-novos");

/**
 * Desenha os clips da lista recebida e mostra a duração total deles.
 * @param {object[]} lista os clips a mostrar
 */
function desenharBastidores(lista) {
  listaDaCompilacao.textContent = "";
  let total = 0;

  for (const clip of bastidores) {
    const item = document.createElement("li");
    item.textContent = `${clip.titulo}, ${clip.minutos} minutos`;
    listaDaCompilacao.append(item);
    total = clip.minutos;
  }

  textoDuracao.textContent = `Duração total: ${total} minutos`;
}

/**
 * Desenha só os clips novos, com a caixa marcada, ou todos, com ela desmarcada.
 * @param {Event} evento o evento change; evento.target é a caixa
 */
function mudarFiltro(evento) {
  if (evento.target.value) {
    const novos = [];
    for (const clip of bastidores) {
      if (clip.novo) {
        novos.push(clip);
      }
    }
    desenharBastidores(novos);
  } else {
    desenharBastidores(bastidores);
  }
}

desenharBastidores(bastidores);
caixa.addEventListener("change", mudarFiltro);
