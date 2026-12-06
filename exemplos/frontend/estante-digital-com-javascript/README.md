![Cabeçalho](../../../imagens/cabecalho.png)

# Estante Digital com JavaScript

As páginas da [Estante Digital acessível](../estante-digital-acessivel/README.md), com um ficheiro de JavaScript na página inicial. A página ganha dois botões: "Modo escuro", que muda as cores da página, e "Vista compacta", que esconde as descrições dos recursos. É usado no tema [06 JavaScript e DOM](../../../01-frontend/06-javascript-e-dom.md).

O conteúdo é todo inventado: os recursos, o livro e o horário da biblioteca.

## O que está nesta pasta

- `estante.js`: o comportamento da página inicial. Liga cada botão a uma função, que põe ou tira uma classe e muda o texto do botão.
- `estilos.css`: a folha de estilos das páginas. Ganhou as regras dos botões, do modo escuro e da vista compacta.
- `index.html`: a página inicial, com os dois botões e a ligação ao `estante.js`. Cada descrição de um recurso está num `span` com a classe `descricao`.
- `sobre.html`: a página "Sobre", igual à da Estante Digital acessível.
- `primeiros-passos-na-web.html`: a página de um livro, igual à da Estante Digital acessível.
- `imagens/`: o logótipo e a capa do livro, iguais aos da Estante Digital. Tem também duas imagens pequenas que se repetem: `quadricula.svg`, a casa da folha quadriculada, e `linhas.svg`, a linha das fichas.
- `letras/`: a letra de mão dos títulos, das fichas e da dica, a Patrick Hand, das Google Fonts. O `ofl.txt` é a licença dela, a SIL Open Font License, em inglês.

## Como correr

As páginas não precisam de servidor nem de instalar nada. Abre o `index.html` no browser, com duplo clique, ou com Ctrl+O (Cmd+O no Mac). Para ler o código, abre a pasta no Visual Studio Code.

O que deves ver:

- por baixo do parágrafo do início, os botões "Modo escuro" e "Vista compacta";
- depois de um clique em "Modo escuro", o fundo escuro, o texto claro, os títulos a azul-claro e o botão a dizer "Modo claro";
- depois de um clique em "Vista compacta", os seis cartões só com o nome do recurso e o botão a dizer "Vista completa";
- com outro clique, cada botão volta ao que estava;
- com a tecla Tab, o foco passa pelos dois botões, e Enter ou a barra de espaços carregam neles.

O modo escuro e a vista compacta só existem enquanto a página está aberta. Quando a recarregas, ou vais a outra página e voltas, a página começa outra vez clara e completa.

## Versões e compatibilidade

As páginas foram abertas no Chromium 156, o motor do Chrome e do Edge. Qualquer versão atual do Chrome ou do Edge as mostra.

![Rodapé](../../../imagens/rodape.png)
