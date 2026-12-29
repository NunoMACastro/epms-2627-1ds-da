![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Acessibilidade e frameworks de CSS

Nesta ficha, tiras as barreiras às páginas de um canal de clips e arrumas clips com o Bootstrap. Os exercícios 1 a 13 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-com-barreiras](../../exemplos/frontend/falhei-outra-vez-com-barreiras/README.md), fora do teu site, e põe as respostas escritas num `respostas.md` lá dentro. Para rever: o [guia do tema](../05-acessibilidade-e-frameworks-de-css.md) e o [laboratório](../laboratorios/05-acessibilidade-e-frameworks-de-css-laboratorio.md).

## Os nomes e o ARIA

### Exercício 1: O penso sem nome

No `index.html` e no `diretos.html`, o penso do cabeçalho é uma ligação para a página dos clips. É a única coisa dentro da ligação, e a ligação não tem nome. Dá-lhe um, nas duas páginas, e confirma-o na linha Name do separador Accessibility.

Rever: [Cada ligação e cada imagem têm um nome](../05-acessibilidade-e-frameworks-de-css.md#cada-ligação-e-cada-imagem-têm-um-nome).

### Exercício 2: O nome que se ouve

Estes pedaços são de outras páginas do canal. Para cada um, diz o nome acessível da ligação ou, quando não há ligação, da imagem. Diz também se é um problema e, quando for, reescreve o pedaço.

**a)** No menu, uma ligação para a página dos diretos:

```html
<a href="diretos.html"><img src="imagens/camara.svg" alt="Câmara com uma luz vermelha acesa" width="40" height="40"></a>
```

**b)** No rodapé, uma ligação para a página das regras da chamada de vídeo:

```html
<a href="regras.html"><img src="imagens/apito.svg" alt="" width="20" height="20"> Regras da chamada</a>
```

**c)** No fim da página, por baixo do último clip, um desenho que só serve para a acabar:

```html
<img src="imagens/confetes.svg" alt="Confetes de várias cores a cair" width="600" height="40">
```

Rever: [Cada ligação e cada imagem têm um nome](../05-acessibilidade-e-frameworks-de-css.md#cada-ligação-e-cada-imagem-têm-um-nome) e [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

### Exercício 3: Em que página estás

O menu do canal é igual nas duas páginas. Muda-o, para dizer em que página se está a quem ouve e a quem vê. No `estilos.css`, chega uma regra, sem classes novas.

| Página aberta | A ligação do menu com os dois sinais, um para quem ouve e o negrito para quem vê |
| --- | --- |
| `index.html` | Clips |
| `diretos.html` | Diretos |

Rever: [O ARIA só entra quando o HTML não chega](../05-acessibilidade-e-frameworks-de-css.md#o-aria-só-entra-quando-o-html-não-chega) e [O seletor de atributo escolhe pelo valor de um atributo](../05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo).

### Exercício 4: O ARIA certo e o ARIA a mais

Um colega quis ajudar e mandou estes pedaços para o `diretos.html`. Diz se o ARIA de cada um está certo, se está errado ou se está a mais, e porquê. Quando não estiver certo, escreve a correção.

**a)**

```html
<div role="button">Entrar na chamada</div>
```

**b)**

```html
<li><a href="index.html" aria-current="page">Clips</a></li>
<li><a href="diretos.html">Diretos</a></li>
```

**c)**

```html
<nav aria-hidden="true">
  <ul>
    <li><a href="index.html">Clips</a></li>
    <li><a href="diretos.html" aria-current="page">Diretos</a></li>
  </ul>
</nav>
```

**d)**

```html
<nav role="navigation">
  <ul>
    <li><a href="index.html">Clips</a></li>
    <li><a href="diretos.html" aria-current="page">Diretos</a></li>
  </ul>
</nav>
```

Rever: [O ARIA só entra quando o HTML não chega](../05-acessibilidade-e-frameworks-de-css.md#o-aria-só-entra-quando-o-html-não-chega), [Ligação ou botão](../02-html-e-semantica.md#ligação-ou-botão) e [Os pontos de referência](../02-html-e-semantica.md#os-pontos-de-referência).

### Exercício 5: As imagens que não se ouvem

O leitor de ecrã salta as imagens com o `alt` vazio. No `estilos.css`, escreve uma regra que as mostra: uma borda vermelha, de 6 píxeis, em todas essas imagens e em mais nenhuma. No `index.html`, já com o exercício 1 feito, ficam três com borda.

**a)** No `respostas.md`, escreve a regra e diz, para cada uma das três imagens, se o `alt` vazio está certo e porquê.

**b)** Corrige no `index.html` as que estiverem erradas. Depois, tira a regra do `estilos.css`, porque só servia para encontrar o problema.

Rever: [O seletor de atributo escolhe pelo valor de um atributo](../05-acessibilidade-e-frameworks-de-css.md#o-seletor-de-atributo-escolhe-pelo-valor-de-um-atributo) e [O texto alternativo](../02-html-e-semantica.md#o-texto-alternativo).

<details>
<summary>Pista</summary>

Imagina que descreves a página ao telefone. O que se perdia, se não falasses de cada uma destas imagens?

</details>

## A auditoria

### Exercício 6: A hora que não se lê

Numa versão antiga da página dos diretos, as horas estavam a amarelo, numa caixa branca. O browser media 1,67 de contraste. Regista o problema no `respostas.md`, com as quatro linhas do guia. Na quarta, escreve a correção que propões e como a confirmarias.

Rever: [Um problema regista-se pelo efeito em quem usa a página](../05-acessibilidade-e-frameworks-de-css.md#um-problema-regista-se-pelo-efeito-em-quem-usa-a-página).

### Exercício 7: Os diretos cancelados

O canal tem outra página, com o calendário dos diretos. Uma colega fez-lhe a auditoria e anotou isto: "Os diretos cancelados estão a vermelho, e os outros a preto. Uma frase por cima diz que os que estão a vermelho foram cancelados. O vermelho tem 5,69 de contraste com o fundo branco."

Regista o problema com as quatro linhas, com a correção que propões na quarta.

Rever: [Um problema regista-se pelo efeito em quem usa a página](../05-acessibilidade-e-frameworks-de-css.md#um-problema-regista-se-pelo-efeito-em-quem-usa-a-página) e [A auditoria faz-se à mão, com uma lista](../05-acessibilidade-e-frameworks-de-css.md#a-auditoria-faz-se-à-mão-com-uma-lista).

<details>
<summary>Pista</summary>

Há quem não distinga o vermelho do preto. O que é que essa pessoa deixa de saber?

</details>

### Exercício 8: O canal por HTTP

Serve a pasta do canal na porta 8001, de forma a que só o teu computador a consiga abrir. Abre a página dos diretos por esse servidor. No `respostas.md`, escreve:

**a)** o comando que usaste e o endereço completo da página;

**b)** como começa o endereço da mesma página, aberta com duplo clique, e porque é que o Lighthouse não a analisa assim.

Rever: [Um servidor local serve uma pasta por HTTP](../05-acessibilidade-e-frameworks-de-css.md#um-servidor-local-serve-uma-pasta-por-http).

### Exercício 9: A página dos diretos sem barreiras

O `diretos.html` ainda tem cinco problemas de acessibilidade, uns no HTML e outros no `estilos.css`. Faz a auditoria da página e corrige-os. No fim, a página passa nas oito verificações da lista do guia, em todas as ligações e em todos os fundos.

Num comentário no fim do `diretos.html`, antes de `</body>`, escreve os cinco problemas e, para cada um, a verificação que falhava.

Rever: [A auditoria faz-se à mão, com uma lista](../05-acessibilidade-e-frameworks-de-css.md#a-auditoria-faz-se-à-mão-com-uma-lista).

<details>
<summary>Pista</summary>

Faz as oito verificações por ordem e não saltes nenhuma.

</details>

## Os cartões do Bootstrap

Os exercícios 10 a 12 fazem-se no `clips-bootstrap.html`, que já está ligado ao Bootstrap. Precisas de Internet.

### Exercício 10: Os três mais vistos

Põe classes do Bootstrap na primeira lista e nos elementos dela, sem mudares mais nada. Os clips ficam em cartões, sem bolinhas, e os cartões da mesma linha têm todos a mesma altura.

| Largura do ecrã | Cartões por linha |
| ---: | ---: |
| 320 píxeis | 1 |
| 800 píxeis | 2 |
| 1280 píxeis | 3 |

Rever: [As classes do framework vêm da documentação](../05-acessibilidade-e-frameworks-de-css.md#as-classes-do-framework-vêm-da-documentação).

### Exercício 11: Os clips de menos de um minuto

A segunda lista tem sete clips curtos, que cabem em cartões mais estreitos. Só com classes do Bootstrap, arruma-os assim:

| Largura do ecrã | Cartões por linha |
| ---: | ---: |
| 320 píxeis | 1 |
| 768 píxeis | 3 |
| 1280 píxeis | 4 |

Em nenhuma largura aparece a barra horizontal. Num comentário por cima do `ul`, escreve as classes que puseste em cada `li` e a partir de que largura vale cada uma.

Rever: [As classes do framework vêm da documentação](../05-acessibilidade-e-frameworks-de-css.md#as-classes-do-framework-vêm-da-documentação).

<details>
<summary>Pista</summary>

Na documentação do Bootstrap, a página Grid system tem uma tabela, Grid options, com o nome e a largura de cada ponto de mudança.

</details>

### Exercício 12: As cores do canal

A página ainda não parece do canal. Liga-lhe o `estilos.css`, no sítio certo para as regras do canal ganharem às do Bootstrap. Depois, no `estilos.css`, muda as variáveis dos cartões do Bootstrap. A borda fica com 3 píxeis, na cor da tinta do canal, e o fundo fica amarelo, `#ffe27a`.

No fim, a página tem o fundo verde-claro, e os cartões das duas listas estão amarelos. O título da página e os das duas listas têm a letra grossa do canal.

Rever: [A ordem das folhas de estilos decide os conflitos](../05-acessibilidade-e-frameworks-de-css.md#a-ordem-das-folhas-de-estilos-decide-os-conflitos) e [Um framework tem vantagens e custos](../05-acessibilidade-e-frameworks-de-css.md#um-framework-tem-vantagens-e-custos).

### Exercício 13: Quem ganha quando o Bootstrap chega

Um colega fez outra página para o canal, com títulos `h2` dentro do `main` e cartões com a classe `card`. No `head`, as duas folhas estão por esta ordem:

```html
<link rel="stylesheet" href="estilos.css">
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-yEPZ7jP9S0QKiUQ0m3jjsO4ProIW7wvR9gXkI7JOGa2XVsw53Yke2bsdkBbjmmiX" crossorigin="anonymous">
```

E o `estilos.css` dele tem estas três regras:

```css
body {
  background-color: #bfe9da;
}

main h2 {
  color: #9c1420;
}

.card {
  --bs-card-border-color: #20263a;
}
```

No Bootstrap, a regra do fundo apanha o `body`, a da cor dos títulos apanha o `h2`, e a da borda apanha o `.card`.

**a)** Para cada uma das três regras do colega, diz se ela se vê na página ou não, e porquê.

**b)** Escreve a correção que faz as três regras verem-se na página.

Rever: [A ordem das folhas de estilos decide os conflitos](../05-acessibilidade-e-frameworks-de-css.md#a-ordem-das-folhas-de-estilos-decide-os-conflitos) e [A especificidade: o seletor mais preciso ganha](../03-css-e-flexbox.md#a-especificidade-o-seletor-mais-preciso-ganha).

## Desafios

1. No Windows, liga o Narrador, o leitor de ecrã do sistema, com Ctrl, a tecla do Windows e Enter, e usa auscultadores. No macOS, o leitor de ecrã é o VoiceOver, que se liga com Cmd e F5, em alguns teclados também com a tecla Fn. Abre a página dos diretos, já corrigida, e percorre as ligações com Tab. Escreve no `respostas.md` o que o leitor de ecrã diz em "Clips" e em "Diretos", no menu, e a diferença entre as duas. No fim, desliga o leitor de ecrã com o mesmo atalho.
2. Analisa com o Lighthouse a página dos diretos, antes e depois das tuas correções. Para teres a versão de antes, copia outra vez a pasta do canal, com o nome `canal-antes`, e serve-a na porta 8002. Escreve no `respostas.md` quais dos cinco problemas do exercício 9 o Lighthouse encontrou e quais não, e porquê.

## Critérios de conclusão

- O `respostas.md` tem as respostas dos exercícios 2, 4, 5, 6, 7, 8 e 13, com o número e a letra da alínea.
- O penso tem nome nas duas páginas, e o menu diz em que página se está.
- As imagens da página dos clips têm o `alt` certo.
- A página dos diretos passa nas oito verificações, e o comentário no fim tem os cinco problemas.
- As duas listas do `clips-bootstrap.html` cumprem as tabelas dos exercícios 10 e 11, e a página tem as cores do canal.
- A tua cópia da pasta do canal está entregue, como o professor indicar.

![Rodapé](../../imagens/rodape.png)
