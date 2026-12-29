![Cabeçalho](../../../imagens/cabecalho.png)

# Sobrevive à Noite, acessível

O site dos mobs do Minecraft depois da auditoria de acessibilidade. O menu passa a dizer em que página se está, com o `aria-current`. A pasta tem também uma página de comparação, com três mobs em cartões do site e em cartões do Bootstrap. É usado no tema [05 Acessibilidade e frameworks de CSS](../../../01-frontend/05-acessibilidade-e-frameworks-de-css.md).

## O que está nesta pasta

- `auditoria.md`: o relatório da auditoria das duas páginas, com o problema encontrado e a correção.
- `index.html` e `primeira-noite.html`: as duas páginas do site, cada uma com `aria-current="page"` na sua ligação do menu.
- `comparacao-bootstrap.html`: a página de comparação. Liga-se primeiro ao Bootstrap, pelo jsDelivr, e depois ao `estilos.css`. Não está no menu, porque não faz parte do site.
- `estilos.css`: a folha de estilos, com a regra da ligação da página atual e a que muda as variáveis dos cartões do Bootstrap.
- `imagens/`: os desenhos do site, todos nossos.

## Como correr

As páginas não precisam de servidor. Abre o `index.html` no browser, com duplo clique, e o `comparacao-bootstrap.html` da mesma forma. A página de comparação precisa de Internet, porque o CSS do Bootstrap 5.3.9 vem do jsDelivr.

O que deves ver:

- no menu, a ligação da página onde estás a negrito: "Mobs" na página inicial e "A primeira noite" na outra;
- com a tecla Tab, o foco passa por todas as ligações, e vê-se sempre;
- na página de comparação, os mesmos três mobs duas vezes: com o CSS do site e com o Bootstrap.

Sem Internet, os cartões do Bootstrap aparecem como uma lista simples, com bolinhas e sem bordas. Os do site não mudam.

O site é feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado pela Mojang ou pela Microsoft, nem está ligado a elas.

![Rodapé](../../../imagens/rodape.png)
