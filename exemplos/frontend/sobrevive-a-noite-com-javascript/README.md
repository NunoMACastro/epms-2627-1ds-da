![Cabeçalho](../../../imagens/cabecalho.png)

# Sobrevive à Noite, com JavaScript

Um site de duas páginas sobre a primeira noite no Minecraft. Uma mostra os mobs, que são as criaturas do jogo, e a outra diz o que fazer antes de escurecer. A página inicial tem dois botões. "Anoitecer" faz cair a noite, e "Esconder as dicas" esconde a dica de cada mob. É usado no tema [06 JavaScript e DOM](../../../01-frontend/06-javascript-e-dom.md).

## O que está nesta pasta

- `noite.js`: o comportamento da página inicial. Liga cada botão a uma função, que põe ou tira uma classe e muda o texto do botão.
- `index.html`: a página dos mobs, com os dois botões e a ligação ao `noite.js`.
- `primeira-noite.html`: a página com os passos da primeira noite e a tabela das partes do dia. Não tem JavaScript.
- `estilos.css`: a folha de estilos das duas páginas, com as regras da noite e das dicas.
- `imagens/`: os desenhos do site, todos nossos, feitos em quadrados. Nenhum é do jogo.

## Como correr

As páginas não precisam de servidor nem de instalar nada. Abre o `index.html` no browser, com duplo clique. Para ler o código, abre a pasta no Visual Studio Code.

O que deves ver:

- um clique em "Anoitecer" põe o céu escuro, troca o Sol pela Lua e muda o aviso, e o botão passa a dizer "Amanhecer";
- um clique em "Esconder as dicas" tira a dica dos seis cartões, e o botão passa a dizer "Mostrar as dicas";
- com outro clique, cada botão volta ao que estava;
- com a tecla Tab, o foco passa pelos dois botões, e Enter ou a barra de espaços carregam neles.

A noite e as dicas escondidas só existem enquanto a página está aberta. Quando a recarregas, volta a ser de dia.

O site é feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado pela Mojang ou pela Microsoft, nem está ligado a elas.

![Rodapé](../../../imagens/rodape.png)
