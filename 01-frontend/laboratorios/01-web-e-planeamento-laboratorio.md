![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: A Web, os utilizadores e o planeamento

## O que vais construir

Neste laboratório não escreves código: abres páginas por dentro, mudas uma, estragas um endereço e espreitas a conversa entre o browser e os servidores. O que constróis é um `registo.md`, com cinco observações tuas.

1. [Fase 1: Uma página do teu disco não vem de um servidor](#fase-1-uma-página-do-teu-disco-não-vem-de-um-servidor)
2. [Fase 2: O browser constrói uma árvore, o DOM](#fase-2-o-browser-constrói-uma-árvore-o-dom)
3. [Fase 3: Mudar o DOM não muda o ficheiro](#fase-3-mudar-o-dom-não-muda-o-ficheiro)
4. [Fase 4: O browser acrescenta o que falta no ficheiro](#fase-4-o-browser-acrescenta-o-que-falta-no-ficheiro)
5. [Fase 5: O endereço de uma página](#fase-5-o-endereço-de-uma-página)
6. [Fase 6: O pedido diz o que o browser quer](#fase-6-o-pedido-diz-o-que-o-browser-quer)
7. [Fase 7: A resposta diz como correu o pedido](#fase-7-a-resposta-diz-como-correu-o-pedido)
8. [Fase 8: Uma página de hoje faz muitos pedidos](#fase-8-uma-página-de-hoje-faz-muitos-pedidos)

## O que precisas

- O Chrome ou o Edge. Os passos são iguais nos dois.
- O VS Code, o editor das aulas.
- A pasta da disciplina, com o Sobrevive à Noite, o site de exemplo dos guias. Se ainda não a tens, o passo 1 diz como a obter.
- Internet, a partir da fase 4.

## Preparar o projeto

1. Descarrega a pasta da disciplina, se ainda não a tens. No browser, abre `https://github.com/NunoMACastro/epms-2627-1ds-da`, carrega no botão verde Code e escolhe Download ZIP. O ZIP guarda várias pastas num só ficheiro.

2. Descompacta o ZIP numa pasta tua, porque dentro dele as ligações entre as páginas podem falhar. No Windows, carrega com o botão direito no ficheiro e escolhe a opção de extrair. No Mac, faz duplo clique. O que deves ver: uma pasta `epms-2627-1ds-da-main`, com `01-frontend`, `exemplos` e `projeto` lá dentro. No Windows, pode haver outra pasta com o mesmo nome dentro da primeira.

3. Abre no VS Code a pasta que tem `01-frontend` lá dentro. No menu File, escolhe Open Folder... e depois a pasta. Se o VS Code perguntar se confias nos autores dos ficheiros, carrega em "Yes, I trust the authors", porque são os ficheiros da disciplina. O que deves ver: à esquerda, o painel Explorer, com as pastas.

4. Cria o `registo.md`, um ficheiro de texto simples, onde vais escrever as observações. No painel Explorer, carrega numa zona vazia. Depois carrega no ícone de ficheiro novo, New File..., no topo do painel, escreve `registo.md` e carrega em Enter. O que deves ver: o ficheiro na lista, ao lado das pastas, e aberto no meio da janela. Sempre que escreveres nele, guarda com Ctrl+S, ou Cmd+S no Mac.

## Fase 1: Uma página do teu disco não vem de um servidor

Abres o Sobrevive à Noite a partir do teu disco e vês, pelo endereço, que nenhum servidor o enviou. Rever: [Uma página do teu disco não vem de um servidor](../01-web-e-planeamento.md#uma-página-do-teu-disco-não-vem-de-um-servidor).

1. No browser, carrega em Ctrl+O, ou Cmd+O no Mac. Na pasta da disciplina, abre `exemplos/frontend/sobrevive-a-noite-so-com-html/index.html`. O que deves ver: o título "Quem podes encontrar esta noite" e uma lista de mobs, em texto preto sobre fundo branco. Se aparecer outra coisa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Antes de olhares para a barra de endereço, prevê: o endereço começa por `https://` ou por outra coisa? Carrega uma vez na barra, porque o Chrome esconde o início. O que deves ver: `file:///`, seguido do caminho do ficheiro no teu disco. O browser leu-o de lá, sem o pedir a ninguém.

3. Carrega em "A primeira noite", no menu, e depois em "Mobs". O que deves ver: só muda o nome do ficheiro, no fim do endereço. As duas páginas estão na mesma pasta do teu disco.

### Paragem 1

O Sobrevive à Noite está aberto a partir do teu disco, e sabes em que pasta está.

## Fase 2: O browser constrói uma árvore, o DOM

Abres as ferramentas do programador e encontras, na árvore, cada parte da página. Rever: [O browser constrói uma árvore, o DOM](../01-web-e-planeamento.md#o-browser-constrói-uma-árvore-o-dom) e [As ferramentas do programador](../01-web-e-planeamento.md#as-ferramentas-do-programador).

1. Com a página dos mobs aberta, carrega em F12, ou Cmd+Option+I no Mac. O que deves ver: as ferramentas abrem-se à direita ou em baixo, com uma fila de separadores no topo. Se não estiverem em Elements, carrega nele. Em português, pode chamar-se Elementos. Se as ferramentas não abrirem, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Olha para a árvore. O que deves ver: o `html` e, lá dentro, o `head` e o `body`. As linhas entre `<!--` e `-->` são comentários, notas para quem lê o código. Os triângulos à esquerda abrem e fecham cada ramo. Dentro do `body`, abre o `main`.

3. Da árvore para a página. Passa o rato pelas linhas, sem carregar. O que deves ver: a parte da página que cada linha desenha fica pintada.

4. Da página para a árvore. Carrega com o botão direito no título grande e escolhe Inspecionar. O que deves ver: a linha dele, selecionada, a começar por `<h1`.

5. Também da página para a árvore, com outra ferramenta. No canto superior esquerdo das ferramentas, carrega no ícone com uma seta a apontar para um quadrado, e depois em "A primeira noite", no menu. O que deves ver: uma linha que começa por `<a`, o elemento de uma ligação.

6. Escolhe três coisas da página, que não sejam o título nem o menu, e descobre o elemento de cada uma. Escreve-as no `registo.md`, como observação 1. Para cada uma, diz também qual dos três caminhos usaste, e porquê.

### Paragem 2

Encontras na árvore qualquer parte da página, e a observação 1 tem três elementos que tu escolheste.

## Fase 3: Mudar o DOM não muda o ficheiro

Mudas o título da página no DOM e confirmas que o ficheiro fica igual. Rever: [Mudar o DOM não muda o ficheiro](../01-web-e-planeamento.md#mudar-o-dom-não-muda-o-ficheiro).

1. Na árvore, faz duplo clique no texto do título, entre `<h1>` e `</h1>`. Apaga-o, escreve `Hoje ninguém te ataca` e carrega em Enter. O que deves ver: o título mudou na página.

2. Carrega em Ctrl+U, ou Cmd+Option+U no Mac, que mostra o código-fonte, o texto do ficheiro, num separador novo. O que deves ver: o `h1` continua a dizer "Quem podes encontrar esta noite". Fecha esse separador.

3. Carrega em F5, ou Cmd+R no Mac, para recarregar a página. O que deves ver: o título antigo. O browser deitou fora o DOM que mudaste e construiu outro, a partir do ficheiro. A tua mudança só existia nesta cópia: num site a sério, mais ninguém a via.

4. No `registo.md`, escreve a observação 2: duas ou três frases a explicar esta experiência a quem não a viu. Tens de dizer o que mudou, o que ficou igual e porque é que a mudança desapareceu, com as palavras "ficheiro" e "DOM".

### Paragem 3

O título voltou ao que era, e a tua observação 2 explica porquê.

## Fase 4: O browser acrescenta o que falta no ficheiro

Abres uma cópia do primeiro site da Web, de 1992, e encontras no DOM elementos que o ficheiro não tem. Rever: [O browser acrescenta o que falta no ficheiro](../01-web-e-planeamento.md#o-browser-acrescenta-o-que-falta-no-ficheiro).

1. Num separador novo, abre este endereço, que é o de uma cópia guardada pelo W3C:

   ```text
   https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html
   ```

   O que deves ver: uma página em inglês, com o título "World Wide Web", só com texto e ligações. Se não abrir, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Abre o código-fonte e lê as primeiras cinco linhas. O que deves ver: os nomes em maiúsculas, como se escrevia nos anos 90, e nenhum `<!doctype html>`. No lugar do `head` de hoje está `<HEADER>`, com o `<TITLE>` lá dentro. Deixa este separador aberto.

3. Volta à página, abre as ferramentas em Elements e compara a árvore com o código-fonte. O que deves ver: o `html` e um `head` vazio, que não estão no ficheiro. Abre o `header`, dentro do `body`: o `title` foi lá parar.

   Para as regras de hoje, um `header` é um cabeçalho que se vê, e fica no `body`. O browser não adivinhou que o `HEADER` de 1992 era a cabeça da página.

4. Na mesma página, carrega na ligação "People" e faz a mesma comparação. No `registo.md`, escreve a observação 3. Diz o que o browser acrescentou nesta página e onde ficou o `title` desta vez. Explica porque é que ficou num sítio diferente.

### Paragem 4

Viste, em duas páginas verdadeiras, um DOM diferente do ficheiro.

## Fase 5: O endereço de uma página

Partes o endereço do primeiro site nas suas partes. Rever: [O endereço de uma página](../01-web-e-planeamento.md#o-endereço-de-uma-página).

1. Volta à página "World Wide Web", carrega na barra de endereço e lê o endereço por partes. O `https` é o protocolo, `www.w3.org` é o domínio, e o resto é o caminho. No caminho, `TheProject.html` é o ficheiro, e o que vem antes são pastas do servidor. A pasta `19921103-hypertext` tem no nome a data que o W3C deu à cópia.

2. No fim do endereço, troca `TheProject.html` por `WhatIs.html` e carrega em Enter. O que deves ver: a página "What is HyperText", que explica o que é o hipertexto. Mudaste o caminho, e o servidor enviou outro ficheiro da mesma pasta. Volta atrás.

### Paragem 5

Sabes ler um endereço, e já mudaste um à mão.

## Fase 6: O pedido diz o que o browser quer

Segues, no separador Network, os pedidos que o browser faz ao servidor. Rever: [O pedido diz o que o browser quer](../01-web-e-planeamento.md#o-pedido-diz-o-que-o-browser-quer).

1. Na página do primeiro site, com as ferramentas abertas, carrega no separador Network, em português Rede. O que deves ver: uma lista, vazia ou com poucas linhas. As ferramentas registam aqui os pedidos feitos enquanto estão abertas.

2. Na fila de cima do separador, marca a caixa Disable cache, em português Desativar cache. A cache é a cópia da página que o browser guardou na primeira visita. Com a caixa marcada, ele pede sempre a página ao servidor.

3. Recarrega. O que deves ver: duas linhas. O `TheProject.html` é a página. O `favicon.ico` é o ícone do separador, que o browser pede sozinho. A página de 1992 é só texto, e não pede mais nada.

4. Carrega na linha `TheProject.html` e, no painel que se abre, no separador Headers, em português Cabeçalhos. O que deves ver: em Request URL, o endereço da página, e em Request Method, `GET`. O browser pediu "dá-me este ficheiro".

5. Na página, carrega na ligação "People". Na lista aparece um pedido novo: abre-o e vê o método. O que deves ver: também `GET`. Carregar numa ligação é pedir outro ficheiro.

### Paragem 6

Sabes encontrar um pedido no separador Network e ler o endereço e o método.

## Fase 7: A resposta diz como correu o pedido

Lês o código de um pedido que correu bem e provocas um que corre mal. Rever: [A resposta diz como correu o pedido](../01-web-e-planeamento.md#a-resposta-diz-como-correu-o-pedido).

1. No separador Headers do pedido de `People.html`, procura Status Code. O que deves ver: `200`. O servidor encontrou o ficheiro e enviou-o. Fecha o painel, no X: o mesmo número está na coluna Status da lista.

   A lista limpa-se quando mudas de página. Por isso, escreve já no `registo.md` a primeira linha da observação 4. Leva o nome do ficheiro, o método, o código e o que o código quer dizer.

2. No fim do endereço, troca `People.html` por `NaoExiste.html` e carrega em Enter. O que deves ver: a página "Page Not Found" e, na lista, a linha `NaoExiste.html` com o código 404. Há mais linhas, porque a página de erro do W3C é de hoje e traz imagens e estilos. O servidor está bem e respondeu: o problema está no que pediste. Escreve a segunda linha da observação 4.

3. Volta atrás até à página "World Wide Web" e carrega noutra ligação, à tua escolha. Antes de olhares para a lista, prevê: que código vai dar? Escreve a terceira linha da observação 4, com o que viste.

### Paragem 7

A observação 4 tem três pedidos: um de `People.html`, um que falhou e um que tu escolheste.

## Fase 8: Uma página de hoje faz muitos pedidos

Contas os pedidos de duas páginas de hoje e comparas com os do primeiro site. Rever: [Uma página de hoje faz muitos pedidos](../01-web-e-planeamento.md#uma-página-de-hoje-faz-muitos-pedidos).

1. Abre um separador novo e, nele, as ferramentas em Network. Só depois abre a página da disciplina no GitHub:

   ```text
   https://github.com/NunoMACastro/epms-2627-1ds-da
   ```

   Antes de olhares para a barra de baixo das ferramentas, prevê: quantos pedidos fez esta página? O que deves ver: o número, antes da palavra `requests`. São dezenas, muitas vezes mais de cem, e o número muda de visita para visita.

2. Carrega no título da coluna Type, para juntar os ficheiros do mesmo tipo. O que deves ver: folhas de estilos, em `stylesheet`, JavaScript, em `script`, e imagens, em `png`, `jpeg` ou `svg+xml`. Cada ficheiro de que a página precisa é um pedido.

3. Faz o mesmo com a página inicial de um site que uses. No `registo.md`, escreve a observação 5: os pedidos do primeiro site, os do GitHub e os do site que escolheste. Diz também que tipo de ficheiro há mais na lista desse site.

### Paragem 8

O teu `registo.md` tem as cinco observações.

## Se alguma coisa falhar

1. As ferramentas do programador abriram? Se o F12 não abre nada, ou muda o volume do som, experimenta Fn+F12, Ctrl+Shift+I, ou Cmd+Option+I no Mac. Também podes usar o botão direito do rato e Inspecionar.
2. Os nomes estão em português? Elementos, Consola e Rede são Elements, Console e Network.
3. As ferramentas estão abertas no separador certo do browser? Cada separador tem as suas.
4. Tens Internet? As fases 4 a 8 precisam dela.

### O Edge pergunta se queres abrir as ferramentas do programador

Pede confirmação da primeira vez. Escolhe a opção de as abrir.

### As ferramentas do programador não abrem de maneira nenhuma

Podem estar desativadas nos computadores da escola. Avisa o professor.

### As ferramentas tapam a página

No canto superior direito das ferramentas há um botão com três pontos. Em Dock side, escolhe outra posição.

### As ligações do Sobrevive à Noite não abrem, ou os desenhos não aparecem

Abriste a página dentro do ZIP. Descompacta-o, como diz "Preparar o projeto", e abre a página a partir da pasta descompactada.

### Não consigo mudar o título no código-fonte

O código-fonte mostra o ficheiro e não deixa editar. O título muda-se no separador Elements, com duplo clique no texto do `h1`.

### O Ctrl+U não mostra nada

Carrega com o botão direito numa zona vazia da página e escolhe Ver código-fonte da página.

### O browser avisa que a ligação não é privada

Quer dizer que não consegue confirmar que o servidor é quem diz ser. Não avances. Confirma o endereço, letra a letra. Se estiver certo, avisa o professor.

### A página do primeiro site não abre

A rede da escola pode bloquear o endereço. Avisa o professor, que pode projetar o que se vê nas fases 4 a 7.

### O separador Network está vazio

As ferramentas só registam os pedidos feitos com elas abertas. Recarrega a página.

### Na coluna Status aparece 304, e não 200

O browser já tinha uma cópia da página e só perguntou ao servidor se tinha mudado. O 304 quer dizer "usa a cópia que tens". Marca a caixa Disable cache e recarrega.

## Desafios

Escreve as explicações dos desafios no fim do teu `registo.md`.

1. No Sobrevive à Noite, muda no DOM o texto da ligação "A primeira noite", do menu, para "Fugir", e depois carrega nela. A ligação leva à mesma página que antes? Na página a que chegas, o que diz o menu? Explica o que viste com as palavras "ficheiro" e "DOM". Pista: pensa no que o browser faz sempre que abre uma página.
2. No Sobrevive à Noite, o browser também acrescenta à árvore algum elemento, como fez com o primeiro site? Confirma nas três páginas, comparando o código-fonte com a árvore, e explica o que viste. Pista: procura no código-fonte as partes que faltavam ao ficheiro de 1992.
3. Na barra de endereço do Sobrevive à Noite, muda `index.html` para `naoexiste.html` e carrega em Enter. O que aparece? Porque é que não é um 404, como no primeiro site? Pista: pensa em quem responde ao pedido quando a página vem do teu disco.

## Antes de terminares

- [ ] O teu `registo.md` tem as cinco observações, escritas por ti, e está guardado.
- [ ] Sabes encontrar na árvore qualquer parte de uma página.
- [ ] Sabes encontrar um pedido no separador Network e ler o método e o código de resposta.
- [ ] Entregaste o `registo.md`, como o professor indicou.

![Rodapé](../../imagens/rodape.png)
