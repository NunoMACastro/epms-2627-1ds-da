![Cabeçalho](../../../imagens/cabecalho.png)

# O diagrama da final e o roque: material de apoio

Material de apoio ao [laboratório de responsividade e Grid](../04-responsividade-e-grid-laboratorio.md).

Esta pasta tem dois ficheiros. O [`roque.svg`](roque.svg) é o desenho do rei e da torre lado a lado, para o cartão do roque, na fase 3. O outro é o [diagrama da posição final](posicao-final.svg) da partida da final do torneio do clube de xadrez. É um tabuleiro desenhado, com as peças no fim da partida, e mede 400 píxeis de largura por 400 de altura. Serve para quem fez o seu site a partir do clube de xadrez. No "Preparar o projeto" do laboratório, troca a imagem provisória da página dos torneios. Se o teu site é de outro tema, usa uma imagem do teu tema.

Se tens o repositório da disciplina no computador, os ficheiros estão nesta pasta, `01-frontend/laboratorios/04-responsividade-e-grid-laboratorio`. Se estás a ler isto no GitHub, abre cada um. Por cima dele, carrega no ícone Download raw file, que quer dizer "descarregar o ficheiro tal como está". Ficam com os nomes que têm.

Para o usares, copia-o para a pasta `imagens` do teu site. Na página dos torneios, troca o parágrafo que diz que a fotografia vai entrar ali, o comentário e a imagem provisória por estas duas linhas:

```html
<p>A partida da final acabou com mate das brancas, nesta posição.</p>
<img src="imagens/posicao-final.svg" alt="Diagrama da posição final da partida da final: a torre branca em a8 dá mate ao rei preto em h8, com o rei branco em g6." width="400" height="400">
```

O texto alternativo diz o que o diagrama mostra a quem não o vê: quem ganhou, com que peças e onde estão.

![Rodapé](../../../imagens/rodape.png)
