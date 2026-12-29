![Cabeçalho](../../../imagens/cabecalho.png)

# Auditoria de acessibilidade do Sobrevive à Noite

Este é o relatório da auditoria feita à mão às duas páginas do site, `index.html` e `primeira-noite.html`. Cada verificação fez-se nas duas, com o Chrome e as ferramentas do programador.

## As verificações

| Verificação | Resultado |
| --- | --- |
| Teclado | Passou. Com Tab e Shift+Tab, o foco chega a todas as ligações, pela ordem do HTML, e Enter segue cada uma |
| Foco | Passou. A moldura é amarela, com uma linha escura por dentro, e vê-se no cabeçalho e nos painéis |
| Nomes | Passou. O nome do site é um desenho com `alt="Sobrevive à Noite"`. Os desenhos dos cartões têm `alt=""`, porque o texto ao lado diz o mesmo. Cada ligação diz para onde leva |
| Títulos | Passou. Cada página tem um `h1`, e os mobs e os painéis têm `h2`, sem saltos |
| Contraste | Passou. O mais baixo é o da ligação azul no painel cinzento, perto de 7 |
| Cor | Passou. A ligação do texto está sublinhada, e o tipo de cada mob está escrito |
| Idioma e localização | Falhou uma parte. As páginas têm `lang="pt-PT"` e um `title` diferente cada uma, mas o menu não diz em que página se está |
| Zoom | Passou. A 200%, os cartões ficam em menos colunas, e nada se perde |

## O problema encontrado

- O que falha e onde: no menu das duas páginas, a ligação da página onde se está é igual à outra.
- Quem fica sem conseguir o quê: quem usa um leitor de ecrã ouve "Mobs, ligação" e não sabe se já está nessa página. Quem vê a página também não tem nenhum sinal no menu.
- A causa: o HTML não tem nenhum elemento para dizer "esta é a página atual".
- A correção e como se confirmou: a ligação da página atual ganhou `aria-current="page"`. Uma regra de CSS põe-na a negrito, com o sublinhado mais grosso. No separador Accessibility, a secção ARIA Attributes da ligação mostra `aria-current: page`.

![Rodapé](../../../imagens/rodape.png)
