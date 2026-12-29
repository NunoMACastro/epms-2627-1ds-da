![Cabeçalho](../../../imagens/cabecalho.png)

# Sobrevive à Noite, com pesquisa

O site dos mobs do Minecraft, com os mobs numa lista de objetos, no script. O script desenha um cartão por mob, e um campo filtra os cartões pelo nome. Parte da versão [com JavaScript](../sobrevive-a-noite-com-javascript/README.md), e os botões da noite e das dicas continuam. É usado no tema [07 Listas e eventos](../../../01-frontend/07-listas-e-eventos.md).

## O que está nesta pasta

- `noite.js`: o comportamento da página inicial. Tem a lista dos mobs, as funções que desenham e filtram os cartões, e as dos dois botões.
- `index.html`: a página dos mobs, com o campo de pesquisa, uma lista vazia e a mensagem de quando não há resultados.
- `primeira-noite.html`: a página com os passos da primeira noite. Não tem JavaScript.
- `estilos.css`: a folha de estilos das duas páginas.
- `imagens/`: os desenhos do site, todos nossos, feitos em quadrados. Nenhum é do jogo.

## Como correr

As páginas não precisam de servidor nem de instalar nada. Abre o `index.html` no browser, com duplo clique.

O que deves ver:

- sete cartões, um por mob, desenhados pelo `noite.js`;
- com "en" escrito no campo, só o Enderman e o Warden, e com "EN" os mesmos dois;
- com "zzz", nenhum cartão e uma mensagem;
- com um clique em "Anoitecer", os cartões dos mobs hostis com a borda vermelha.

Os dados estão no topo do `noite.js`. Para acrescentares um mob, basta um objeto novo na lista. A `coracoes` tem de ser 4, 10, 20 ou 250, porque só há desenhos para esses números.

O site é feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado pela Mojang ou pela Microsoft, nem está ligado a elas.

![Rodapé](../../../imagens/rodape.png)
