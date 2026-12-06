![Cabeçalho](../../../imagens/cabecalho.png)

# Estante Digital com pesquisa

As páginas da [Estante Digital com JavaScript](../estante-digital-com-javascript/README.md), com os recursos da página inicial guardados numa lista de objetos, no script. O script desenha um cartão por recurso, e um campo de pesquisa filtra os cartões pelo nome enquanto se escreve. O modo escuro e a vista compacta continuam. É usado no tema [07 Listas e eventos](../../../01-frontend/07-listas-e-eventos.md).

O conteúdo é todo inventado: os recursos, o livro e o horário da biblioteca.

## O que está nesta pasta

- `estante.js`: o comportamento da página inicial. Tem a lista dos seis recursos, as funções que criam e desenham os cartões, o filtro da pesquisa e os dois botões.
- `estilos.css`: a folha de estilos das páginas. Perdeu as regras dos três grupos e ganhou as do campo de pesquisa e da mensagem escondida. As cores das fichas escolhem-se pelo atributo `data-tipo`, que o script põe em cada cartão.
- `index.html`: a página inicial, com o campo de pesquisa e a lista vazia dos cartões, que o script enche. Tem também a mensagem de quando não há resultados.
- `sobre.html`: a página "Sobre", igual à da Estante Digital com JavaScript.
- `primeiros-passos-na-web.html`: a página de um livro, igual à da Estante Digital com JavaScript.
- `imagens/`: o logótipo e a capa do livro, iguais aos da Estante Digital. Tem também duas imagens pequenas que se repetem: `quadricula.svg`, a casa da folha quadriculada, e `linhas.svg`, a linha das fichas.
- `letras/`: a letra de mão dos títulos, das fichas e da dica, a Patrick Hand, das Google Fonts. O `ofl.txt` é a licença dela, a SIL Open Font License, em inglês.

## Como correr

As páginas não precisam de servidor nem de instalar nada. Abre o `index.html` no browser, com duplo clique, ou com Ctrl+O (Cmd+O no Mac). Para ler o código, abre a pasta no Visual Studio Code.

O que deves ver:

- os seis recursos, cada um com o nome, o tipo e a descrição, numa ficha da cor do seu tipo;
- o nome do primeiro a levar à página do livro;
- ao escrever "web" no campo de pesquisa, só os dois recursos com "Web" no nome, com maiúsculas ou sem elas;
- ao escrever um texto que nenhum nome tem, nenhum cartão e a frase "Nenhum recurso tem esse texto no nome.";
- ao apagar o texto do campo, os seis cartões outra vez;
- os botões "Modo escuro" e "Vista compacta" como na Estante Digital com JavaScript, também depois de uma pesquisa.

A pesquisa, o modo escuro e a vista compacta só existem enquanto a página está aberta. Quando a recarregas, a página começa outra vez com os seis cartões.

## Versões e compatibilidade

As páginas foram abertas no Chromium 156, o motor do Chrome e do Edge. Qualquer versão atual do Chrome ou do Edge as mostra.

![Rodapé](../../../imagens/rodape.png)
