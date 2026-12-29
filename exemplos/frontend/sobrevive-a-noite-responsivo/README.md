![Cabeçalho](../../../imagens/cabecalho.png)

# Sobrevive à Noite, responsivo

O site dos mobs do Minecraft, agora adaptado à largura do ecrã. Os cartões estão numa grelha, e os dois painéis da outra página ficam lado a lado nos ecrãs largos. É o fim do exemplo guiado do tema [04 Responsividade e Grid](../../../01-frontend/04-responsividade-e-grid.md).

## O que está nesta pasta

- `index.html`: a página inicial, com um cartão por mob.
- `primeira-noite.html`: os dois painéis estão numa caixa nova, a `paineis`, que só serve para o CSS os arrumar.
- `estilos.css`: a folha de estilos, com a regra das imagens, as duas grelhas e as media queries no fim.
- `imagens/`: os desenhos do site, todos nossos.

## Como correr

As páginas não precisam de servidor. Abre o `index.html` no browser, com duplo clique, e muda a largura na barra de dispositivos das ferramentas do programador.

O que deves ver:

| Largura | Cartões por linha | Os dois painéis |
| ---: | ---: | --- |
| 320 píxeis | 1 | Um por baixo do outro |
| 768 píxeis | 2 | Um por baixo do outro |
| 816 píxeis | 2 | Lado a lado |
| 1280 píxeis | 3 | Lado a lado |

Em nenhuma destas larguras a página mexe para o lado.

O site é feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado pela Mojang ou pela Microsoft, nem está ligado a elas.

![Rodapé](../../../imagens/rodape.png)
