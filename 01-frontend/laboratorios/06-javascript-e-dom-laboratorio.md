![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: JavaScript e DOM

## O que vais construir

Uma tier list arruma coisas por níveis, do S, o melhor, ao D, o pior. Esta é do que levas para a primeira noite no Minecraft, e a cama está a votos. Fazes funcionar os três botões dela. Pelo caminho, provocas os erros mais comuns. No fim, o teu site ganha um botão e um destaque.

No fim da fase 6, a votação fica assim, com a cama já no S:

![A tier list com a cama no S: a letra S num quadrado vermelho, a cama com 5 votos e a razão à vista, e o botão Já está no S desativado.](../../imagens/tier-list-cama-no-s.png)

1. [Fase 1: O script liga-se no head, com defer](#fase-1-o-script-liga-se-no-head-com-defer)
2. [Fase 2: O textContent muda o texto](#fase-2-o-textcontent-muda-o-texto)
3. [Fase 3: O addEventListener liga um clique a uma função](#fase-3-o-addeventlistener-liga-um-clique-a-uma-função)
4. [Fase 4: Mostrar e esconder é pôr e tirar uma classe](#fase-4-mostrar-e-esconder-é-pôr-e-tirar-uma-classe)
5. [Fase 5: O const não muda, o let muda](#fase-5-o-const-não-muda-o-let-muda)
6. [Fase 6: Um botão desativado não responde](#fase-6-um-botão-desativado-não-responde)
7. [Fase 7: A consola mostra as mensagens e os erros](#fase-7-a-consola-mostra-as-mensagens-e-os-erros)
8. [Fase 8: Um ponto de paragem faz o código parar a meio](#fase-8-um-ponto-de-paragem-faz-o-código-parar-a-meio)
9. [Fase 9: Uma condição decide se a página muda](#fase-9-uma-condição-decide-se-a-página-muda)

## O que precisas

- O VS Code, e o Chrome ou o Edge.
- A pasta com o [código de partida](06-javascript-e-dom-laboratorio/README.md), que tem o `index.html`, o `estilos.css` e a pasta `imagens`.
- Na fase 9, a pasta do teu site, com o `index.html`, o `estilos.css` e a lista da classe `cartoes`. Se não a tiveres, copia a pasta do [Sobrevive à Noite](../../exemplos/frontend/sobrevive-a-noite-com-javascript/README.md) dos exemplos e faz a fase 9 nessa cópia.

## Preparar o projeto

1. Copia a pasta do código de partida para o lado da pasta do teu site, e não para dentro dela, com o nome `tier-list`. Abre-a no VS Code.

2. Abre o `index.html` dessa pasta no browser. O que deves ver: a letra A, a cama com "Votos: 0" e três botões. O "Subir para o S" está cinzento, porque começa desativado. Os outros dois ainda não fazem nada.

3. Abre a consola, nas ferramentas do programador, e deixa-a aberta até ao fim do laboratório. É lá que vês o que o script diz.

## Fase 1: O script liga-se no head, com defer

Crias o ficheiro de JavaScript da página, ligas a página a ele e confirmas na consola que o browser o correu. Rever: [O script liga-se no head, com defer](../06-javascript-e-dom.md#o-script-liga-se-no-head-com-defer) e [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros).

1. No `index.html`, a seguir à linha do `link` da folha de estilos, acrescenta a ligação ao script:

   ```html
   <script src="tier-list.js" defer></script>
   ```

2. Cria o `tier-list.js` ao lado do `index.html`, com esta primeira versão, que só confirma que o script corre:

   ```js
   // tier-list.js: o comportamento da tier list da primeira noite.
   // Liga os três botões da cama a três funções: mostrar a razão, votar e subir para o S.
   console.log("O tier-list.js está a correr.");
   ```

3. Guarda tudo e recarrega a página. O que deves ver: na consola, a linha `O tier-list.js está a correr.`, com `tier-list.js:3` à direita. A página encontrou o script e correu-o. Se a linha não aparecer, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

   Esta mensagem aparecia mesmo sem o `defer`, porque não usa nenhum elemento da página. As linhas das fases seguintes procuram o título e os botões, e sem ele corriam antes de eles existirem.

### Paragem 1

A página está ligada ao `tier-list.js`, e a consola mostra a mensagem dele.

## Fase 2: O `textContent` muda o texto

Encontras o título da página e mudas o texto dele, com o teu nome. Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda), [O querySelector encontra um elemento](../06-javascript-e-dom.md#o-queryselector-encontra-um-elemento), [O textContent muda o texto](../06-javascript-e-dom.md#o-textcontent-muda-o-texto) e [Os textos juntam-se com o acento grave](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

1. Experimenta primeiro na consola. Escreve `document.querySelector("h1")` e carrega em Enter. O que deves ver: a resposta `<h1>O que levas para a primeira noite</h1>`. Passa o rato por cima dela: o título fica pintado na página.

2. Em `tier-list.js`, no fim do ficheiro, acrescenta estas linhas, com o teu nome no lugar de `Rita`:

   ```js

   // O título da página, com o nome de quem faz a tier list.
   const nome = "Rita";
   const titulo = document.querySelector("h1");
   titulo.textContent = `A tier list de ${nome}: o que levas para a primeira noite`;
   ```

   O texto da última linha vai entre acentos graves, e não entre aspas. No Windows, o acento grave faz-se com Shift e a tecla do acento agudo, ao lado do `+`.

3. Guarda e recarrega. O que deves ver: o título "A tier list de Rita: o que levas para a primeira noite", com o teu nome.

4. No separador Elements, o `h1` mostra o texto novo. No VS Code, o `index.html` continua com o antigo. O script mudou o DOM, e não o ficheiro. Em cada recarga, o browser volta a ler o título do ficheiro, e o script volta a mudá-lo.

### Paragem 2

O título mostra o teu nome, e o ficheiro HTML não mudou.

## Fase 3: O `addEventListener` liga um clique a uma função

O botão "Mostrar a razão" passa a mostrar porque é que a cama merece os votos, com uma função que corre em cada clique. Rever: [Uma função com nome guarda um bloco de código](../06-javascript-e-dom.md#uma-função-com-nome-guarda-um-bloco-de-código) e [O addEventListener liga um clique a uma função](../06-javascript-e-dom.md#o-addeventlistener-liga-um-clique-a-uma-função).

1. Em `tier-list.js`, no fim do ficheiro, acrescenta:

   ```js

   // A razão do voto e o botão que a mostra e esconde.
   const razao = document.querySelector("#razao");
   const botaoRazao = document.querySelector("#botao-razao");

   /**
    * Mostra a razão, tirando-lhe a classe "escondido".
    */
   function mostrarRazao() {
     razao.classList.remove("escondido");
   }

   // Dá-se só o nome da função, sem parênteses: quem a chama é o botão, em cada clique.
   botaoRazao.addEventListener("click", mostrarRazao);
   ```

2. Guarda e recarrega. Antes de carregares no botão, prevê: o primeiro clique mostra a razão, e o que faz o segundo? Carrega duas vezes em "Mostrar a razão". O que deves ver: no primeiro clique, aparece "Cinco segundos deitado, e já é de manhã." O segundo não muda nada, porque a classe já lá não está para tirar.

3. Vê o que acontece quando a função leva parênteses. Na última linha, troca `mostrarRazao` por `mostrarRazao()`. Guarda e recarrega, sem carregares em nada. O que deves ver: a razão já está à vista. Assim, a função corre ao abrir a página, e o botão fica sem nada para chamar. Tira os parênteses, guarda e recarrega.

### Paragem 3

O botão mostra a razão, mas não a volta a esconder.

## Fase 4: Mostrar e esconder é pôr e tirar uma classe

O mesmo botão passa a mostrar e a esconder a razão, e o texto dele diz o que faz o clique seguinte. Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe) e [O JavaScript usa chavetas e ponto e vírgula](../06-javascript-e-dom.md#o-javascript-usa-chavetas-e-ponto-e-vírgula).

1. Em `tier-list.js`, substitui a função `mostrarRazao`, com o comentário de cima, por esta:

   ```js
   /**
    * Mostra a razão, se estiver escondida, ou esconde-a, se estiver à vista.
    * Muda também o texto do botão, para dizer o que faz o clique seguinte.
    */
   function mostrarOuEsconderRazao() {
     razao.classList.toggle("escondido");

     if (razao.classList.contains("escondido")) {
       botaoRazao.textContent = "Mostrar a razão";
     } else {
       botaoRazao.textContent = "Esconder a razão";
     }
   }
   ```

   O `if` vem depois do `toggle`, porque pergunta em que estado a razão ficou. Antes do `toggle`, o estado era o contrário, e o botão ficava com os textos trocados.

2. A função mudou de nome, e por isso a linha do `addEventListener` também tem de mudar. Substitui o comentário e a linha do fim por:

   ```js
   botaoRazao.addEventListener("click", mostrarOuEsconderRazao);
   ```

3. Guarda, recarrega e carrega três vezes no botão. O que deves ver: no primeiro clique, a razão aparece e o botão diz "Esconder a razão". No segundo, a razão desaparece e o botão volta a "Mostrar a razão". No terceiro, aparece outra vez.

4. Experimenta com o teclado. Carrega numa zona vazia da página e depois em Tab, até a moldura do foco chegar ao botão. Carrega em Enter, e depois na barra de espaços. O que deves ver: cada tecla mostra ou esconde a razão, como o clique. Um `button` responde ao teclado sem uma linha a mais.

### Paragem 4

O botão mostra e esconde a razão, com o rato e com o teclado, e o texto dele acompanha.

O ficheiro `tier-list.js` completo, como deve estar agora:

```js
// tier-list.js: o comportamento da tier list da primeira noite.
// Liga os três botões da cama a três funções: mostrar a razão, votar e subir para o S.
console.log("O tier-list.js está a correr.");

// O título da página, com o nome de quem faz a tier list.
const nome = "Rita";
const titulo = document.querySelector("h1");
titulo.textContent = `A tier list de ${nome}: o que levas para a primeira noite`;

// A razão do voto e o botão que a mostra e esconde.
const razao = document.querySelector("#razao");
const botaoRazao = document.querySelector("#botao-razao");

/**
 * Mostra a razão, se estiver escondida, ou esconde-a, se estiver à vista.
 * Muda também o texto do botão, para dizer o que faz o clique seguinte.
 */
function mostrarOuEsconderRazao() {
  razao.classList.toggle("escondido");

  if (razao.classList.contains("escondido")) {
    botaoRazao.textContent = "Mostrar a razão";
  } else {
    botaoRazao.textContent = "Esconder a razão";
  }
}

botaoRazao.addEventListener("click", mostrarOuEsconderRazao);
```

O ficheiro lê-se pela ordem em que corre quando a página abre: a mensagem, o título, os elementos da razão e a ligação do botão. A função só corre mais tarde, em cada clique.

## Fase 5: O `const` não muda, o `let` muda

O botão "Votar" passa a contar votos. O número muda em cada clique, e a página tem de se lembrar dele: guarda-se num `let`, fora da função. Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda) e [A função muda um let criado fora dela](../06-javascript-e-dom.md#a-função-muda-um-let-criado-fora-dela).

1. No fim do `tier-list.js`, depois da linha do `addEventListener` da razão, acrescenta os votos e o botão de votar:

   ```js

   // Os votos da cama: começam em 0 e sobem um em cada clique.
   // É let, e não const, porque recebe outro valor em cada clique.
   let votos = 0;
   const textoVotos = document.querySelector("#votos");
   const botaoVotar = document.querySelector("#botao-votar");

   /**
    * Conta mais um voto e mostra o total na página.
    */
   function votar() {
     votos = votos + 1;
     textoVotos.textContent = `Votos: ${votos}`;
   }

   botaoVotar.addEventListener("click", votar);
   ```

   O `textoVotos` é `const`, apesar de o texto dele mudar. O nome aponta sempre para o mesmo parágrafo, e só o `textContent` do parágrafo recebe outro valor.

2. Guarda e recarrega. Carrega três vezes em "Votar". O que deves ver: "Votos: 1", "Votos: 2" e "Votos: 3".

3. Provoca um erro de propósito: na linha `let votos = 0;`, troca o `let` por `const`. Guarda, recarrega e carrega em "Votar". O que deves ver: a página continua em "Votos: 0". A consola mostra, a vermelho, `Uncaught TypeError: Assignment to constant variable.`. À direita está o `tier-list.js`, com o número da linha `votos = votos + 1;`. Um `const` não pode receber outro valor. Volta a escrever `let`.

4. Agora um erro que a consola não mostra. Corta a linha `let votos = 0;` e cola-a dentro da função `votar`, antes de `votos = votos + 1;`. Guarda, recarrega e vota três vezes. O que deves ver: "Votos: 1", das três vezes, e a consola limpa. Cada clique cria um `votos` novo, a 0, e conta só o seu. Volta a pôr a linha onde estava, fora da função, guarda e confirma que os três cliques dão 1, 2 e 3.

### Paragem 5

O "Votar" conta os votos, e o `votos` está num `let`, fora da função.

## Fase 6: Um botão desativado não responde

O botão "Subir para o S" fica ativo quando a cama chega aos 5 votos. Quando a cama sobe, desativa-se outra vez. Rever: [Um botão desativado não responde](../06-javascript-e-dom.md#um-botão-desativado-não-responde).

1. Carrega em "Subir para o S". Não acontece nada, porque o botão começa desativado. No `index.html`, a etiqueta dele tem o atributo `disabled`: `<button id="botao-subir" disabled>Subir para o S</button>`.

2. Em `tier-list.js`, a seguir à linha `const botaoVotar = document.querySelector("#botao-votar");`, acrescenta os dois elementos que a subida vai mudar:

   ```js
   const botaoSubir = document.querySelector("#botao-subir");
   const letra = document.querySelector("#letra");
   ```

3. Substitui a função `votar`, com o comentário de cima, por esta versão, que ativa o botão a partir de 5 votos:

   ```js
   /**
    * Conta mais um voto e mostra o total na página.
    * Com 5 votos, ativa o botão "Subir para o S".
    */
   function votar() {
     votos = votos + 1;
     textoVotos.textContent = `Votos: ${votos}`;

     // A partir de 5 votos, o botão Subir fica ativo.
     if (votos >= 5) {
       botaoSubir.disabled = false;
     }
   }
   ```

   Guarda, recarrega e vota cinco vezes. O que deves ver: em "Votos: 5", o "Subir para o S" deixa de estar cinzento.

4. No fim do ficheiro, a seguir à linha `botaoVotar.addEventListener("click", votar);`, acrescenta a função da subida e a ligação dela ao botão:

   ```js

   /**
    * Sobe a cama para o S: muda a letra e a cor dela, e desativa o botão
    * "Subir para o S", porque a cama só sobe uma vez.
    */
   function subir() {
     letra.textContent = "S";
     letra.classList.add("tier-s");
     botaoSubir.textContent = "Já está no S";
     botaoSubir.disabled = true;
   }

   botaoSubir.addEventListener("click", subir);
   ```

5. Guarda, recarrega, vota cinco vezes e carrega em "Subir para o S". O que deves ver: a letra passa a S, num quadrado vermelho, e o botão diz "Já está no S" e fica outra vez cinzento.

6. Antes de carregares, prevê: com a cama já no S, o que acontece ao "Já está no S" se votares mais uma vez? Carrega em "Votar". O que deves ver: "Votos: 6", e o botão volta a ficar ativo. Com 6 votos, a condição `votos >= 5` continua a dar `true`, e a função `votar` ativa o botão outra vez. A cama podia subir duas vezes.

7. Corrige a condição, para o botão só ficar ativo no quinto voto. Na função `votar`, substitui o comentário e a linha do `if` por:

   ```js
     // Só no quinto voto: com >= 5, o botão voltava a ficar ativo no sexto,
     // mesmo depois de a cama já ter subido.
     if (votos === 5) {
   ```

   Guarda, recarrega, vota cinco vezes, sobe a cama e vota mais duas. O que deves ver: "Votos: 7", e o "Já está no S" continua desativado.

8. Falta um caso, o de ninguém subir a cama aos 5 votos. Recarrega e vota sete vezes, sem carregares em "Subir para o S". O que deves ver: o botão fica ativo no quinto voto e continua ativo nos outros. O `===` serve só para ele não voltar a ficar ativo depois de a cama subir. Quem o desativa é a função `subir`.

### Paragem 6

O "Subir para o S" só fica ativo com 5 votos, e a cama só sobe uma vez.

O `tier-list.js` completo, no fim desta fase, para conferires o teu:

```js
// tier-list.js: o comportamento da tier list da primeira noite.
// Liga os três botões da cama a três funções: mostrar a razão, votar e subir para o S.
console.log("O tier-list.js está a correr.");

// O título da página, com o nome de quem faz a tier list.
const nome = "Rita";
const titulo = document.querySelector("h1");
titulo.textContent = `A tier list de ${nome}: o que levas para a primeira noite`;

// A razão do voto e o botão que a mostra e esconde.
const razao = document.querySelector("#razao");
const botaoRazao = document.querySelector("#botao-razao");

/**
 * Mostra a razão, se estiver escondida, ou esconde-a, se estiver à vista.
 * Muda também o texto do botão, para dizer o que faz o clique seguinte.
 */
function mostrarOuEsconderRazao() {
  razao.classList.toggle("escondido");

  if (razao.classList.contains("escondido")) {
    botaoRazao.textContent = "Mostrar a razão";
  } else {
    botaoRazao.textContent = "Esconder a razão";
  }
}

botaoRazao.addEventListener("click", mostrarOuEsconderRazao);

// Os votos da cama: começam em 0 e sobem um em cada clique.
// É let, e não const, porque recebe outro valor em cada clique.
let votos = 0;
const textoVotos = document.querySelector("#votos");
const botaoVotar = document.querySelector("#botao-votar");
const botaoSubir = document.querySelector("#botao-subir");
const letra = document.querySelector("#letra");

/**
 * Conta mais um voto e mostra o total na página.
 * Com 5 votos, ativa o botão "Subir para o S".
 */
function votar() {
  votos = votos + 1;
  textoVotos.textContent = `Votos: ${votos}`;

  // Só no quinto voto: com >= 5, o botão voltava a ficar ativo no sexto,
  // mesmo depois de a cama já ter subido.
  if (votos === 5) {
    botaoSubir.disabled = false;
  }
}

botaoVotar.addEventListener("click", votar);

/**
 * Sobe a cama para o S: muda a letra e a cor dela, e desativa o botão
 * "Subir para o S", porque a cama só sobe uma vez.
 */
function subir() {
  letra.textContent = "S";
  letra.classList.add("tier-s");
  botaoSubir.textContent = "Já está no S";
  botaoSubir.disabled = true;
}

botaoSubir.addEventListener("click", subir);
```

Cada botão tem três partes no ficheiro: os elementos, a função e a linha que liga o botão à função. As funções só correm nos cliques. As linhas soltas correm uma vez, quando a página abre.

## Fase 7: A consola mostra as mensagens e os erros

Provocas os três erros mais comuns, um de cada vez, e lês o que a consola diz. Os números das linhas são os do ficheiro completo da paragem 6. Rever: [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros).

1. Se o teu ficheiro não tem as mesmas linhas, copia o da paragem 6 para o lugar dele. Depois, tira o `defer`: no `index.html`, apaga ` defer` da linha do `script`, guarda e recarrega. O que deves ver: o título fica como está no ficheiro, sem o teu nome, e nenhum botão funciona. Na consola aparece `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, com `tier-list.js:8` à direita.

2. Carrega em `tier-list.js:8`. O que deves ver: o separador Sources abre o ficheiro nessa linha. O script correu no `head`, quando o `h1` ainda não existia. Na linha 7, o `querySelector` devolveu `null`, e na linha 8 o script tentou mudar o texto de "nada" e parou. Volta a pôr o `defer`, guarda e recarrega.

3. Um seletor errado. Na linha 12, troca `"#botao-razao"` por `"#botao-rasao"`. Guarda e recarrega. O que deves ver: o título já tem o teu nome, mas nenhum botão funciona, nem o "Votar". A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, com `tier-list.js:28`. A linha 12 guardou `null`, e a linha 28 tentou ligar um clique a "nada". O script parou aí. As linhas de baixo, que dão uma função aos outros dois botões, nunca correram. Volta a escrever `"#botao-razao"`.

4. Um nome mal escrito. Na linha 53, troca o `votar` do `addEventListener` por `vottar`. Guarda e recarrega. O que deves ver: o "Mostrar a razão" funciona, mas o "Votar" não. A consola mostra `Uncaught ReferenceError: vottar is not defined`, com `tier-list.js:53`. O JavaScript não conhece nenhum `vottar`.

5. Na linha 53, volta a escrever `votar`. Guarda, recarrega e experimenta os três botões outra vez, também os que já funcionavam. O que deves ver: os três funcionam, e a consola só mostra `O tier-list.js está a correr.`.

6. Regista este último erro em três linhas, num comentário no fim do `tier-list.js`:

   ```js

   // Caso: um clique em Votar devia dar "Votos: 1", e continuava em "Votos: 0".
   // Causa: vottar, na linha 53, é um nome que não existe, e o script parou aí.
   // Mudei: vottar passou a votar.
   ```

   O comentário fica no fim do ficheiro para os números das linhas de cima não mudarem.

### Paragem 7

A votação funciona outra vez, e o fim do ficheiro tem o registo do erro do "Votar".

## Fase 8: Um ponto de paragem faz o código parar a meio

Paras a função `votar` a meio de um clique e segues os valores, linha a linha. Serve para os erros que a consola não mostra, como o do sexto voto. Rever: [Um ponto de paragem faz o código parar a meio](../06-javascript-e-dom.md#um-ponto-de-paragem-faz-o-código-parar-a-meio).

1. Recarrega a página, para os votos voltarem a 0. Nas ferramentas do programador, abre o separador Sources. No painel da esquerda, abre o `tier-list.js`.

2. Carrega no número 43, à esquerda da linha `votos = votos + 1;`. O que deves ver: o número fica marcado a azul.

3. Na página, carrega em "Votar". O que deves ver: a página mostra por cima `Paused in debugger`, e no Sources a linha 43 fica pintada. O código parou antes de correr essa linha. Passa o rato por cima de `votos`: aparece o valor `0`.

4. Antes de avançares, prevê: depois de correres só a linha 43, a página já diz "Votos: 1"? Carrega no botão Step over, com uma seta curva por cima de um ponto, ou em F10, ou Cmd+' no Mac. O que deves ver: a linha 44 fica pintada, e o `votos` já vale `1`, mas a página ainda diz "Votos: 0". O nome mudou, mas o DOM só muda quando a linha 44, a do `textContent`, correr.

5. Carrega outra vez no Step over. O que deves ver: a página passa a "Votos: 1".

6. Tira o ponto de paragem, carregando outra vez no número 43. Depois carrega no botão Resume, com o triângulo, ou em F8, ou Cmd+\ no Mac. O que deves ver: o `Paused in debugger` desaparece, e o "Votar" volta a funcionar sem parar.

### Paragem 8

Paraste a função a meio, viste o `votos` mudar antes da página e tiraste o ponto de paragem.

## Fase 9: Uma condição decide se a página muda

O teu site ganha um script. Põe em destaque o primeiro cartão, conforme um número, e mostra e esconde uma curiosidade. Rever: [Uma condição decide se a página muda](../06-javascript-e-dom.md#uma-condição-decide-se-a-página-muda) e [O classList muda o aspeto, com as regras do CSS](../06-javascript-e-dom.md#o-classlist-muda-o-aspeto-com-as-regras-do-css).

1. Abre a pasta do teu site no VS Code. Cria o `site.js` ao lado do `index.html`, com esta primeira versão:

   ```js
   // site.js: o comportamento da página inicial do meu site.
   // Destaca o primeiro cartão, conforme o valor dele, e mostra e esconde a curiosidade.
   console.log("O site.js está a correr.");
   ```

2. No `index.html` do site, a seguir à linha do `link` da folha de estilos, acrescenta `<script src="site.js" defer></script>`. Guarda os dois ficheiros e abre o `index.html` no browser, com a consola aberta. O que deves ver: `O site.js está a correr.`.

3. No fim do `estilos.css` do site, acrescenta a regra do destaque. Usa duas cores que já estão no teu `:root`, a do texto na borda e a clara no fundo:

   ```css
   /* O cartão em destaque: o site.js põe esta classe no primeiro cartão,
      quando o valor dele chega ao limite. O seletor tem duas classes
      para ganhar à regra .cartoes li, que dá a borda e o fundo a todos os cartões. */
   .cartoes .destaque {
     border: 5px solid var(--cor-tinta);
     background-color: var(--cor-papel);
   }
   ```

   A `--cor-tinta` e a `--cor-papel` são as variáveis do laboratório 03. Se lhes deste outros nomes, usa os teus. Numa cópia do Sobrevive à Noite, são a `--cor-texto` e a `--cor-luz`.

4. Escolhe um número de 1 a 10 que o primeiro item do teu site tenha. Pode ser a raridade de uma carta, a velocidade de um carro ou o nível de uma personagem. No fim do `site.js`, acrescenta:

   ```js

   // O valor do primeiro item do site. O primeiro cartão fica em destaque
   // quando o valor chega a 5.
   const valorDoPrimeiro = 8;
   const primeiroCartao = document.querySelector(".cartoes li");

   // A condição decide se o DOM muda. Com menos de 5, o cartão fica como estava.
   if (valorDoPrimeiro >= 5) {
     primeiroCartao.classList.add("destaque");
   }
   ```

   Guarda e recarrega. O que deves ver: o primeiro cartão com uma borda grossa e o fundo claro. O texto e as ligações ficam como nos outros cartões.

5. Testa a fronteira. Troca o `8` por `4`, guarda e recarrega: o cartão fica como os outros. Troca por `5`: o cartão fica em destaque, por causa do `>=`. Com `>` no lugar do `>=`, o 4 e o 8 ficavam na mesma, e só o 5 mudava. É por isso que se testa a fronteira. No fim, deixa o valor que o teu primeiro item tem mesmo.

6. Agora uma curiosidade que se mostra e esconde. No `index.html`, a seguir ao primeiro parágrafo do `main`, acrescenta o parágrafo e o botão. Troca o texto do parágrafo por uma curiosidade sobre o tema do teu site, numa frase:

   ```html
   <p id="curiosidade" class="escondido">Uma curiosidade sobre o tema do teu site, numa frase.</p>
   <button id="botao-curiosidade">Mostrar uma curiosidade</button>
   ```

   No fim do `estilos.css`, acrescenta a regra que a esconde:

   ```css
   /* Um elemento com esta classe não aparece na página.
      O site.js põe-na e tira-a para mostrar e esconder a curiosidade. */
   .escondido {
     display: none;
   }
   ```

7. No `site.js`, no fim do ficheiro, acrescenta a função e a ligação dela ao botão. É o mesmo caminho da razão da cama:

   ```js

   // A curiosidade e o botão que a mostra e esconde.
   const curiosidade = document.querySelector("#curiosidade");
   const botaoCuriosidade = document.querySelector("#botao-curiosidade");

   /**
    * Mostra a curiosidade, se estiver escondida, ou esconde-a, se estiver à vista.
    * Muda também o texto do botão, para dizer o que faz o clique seguinte.
    */
   function mostrarOuEsconderCuriosidade() {
     curiosidade.classList.toggle("escondido");

     if (curiosidade.classList.contains("escondido")) {
       botaoCuriosidade.textContent = "Mostrar uma curiosidade";
     } else {
       botaoCuriosidade.textContent = "Esconder a curiosidade";
     }
   }

   botaoCuriosidade.addEventListener("click", mostrarOuEsconderCuriosidade);
   ```

   Guarda, recarrega e carrega duas vezes no botão. O que deves ver: a curiosidade aparece, com o botão a dizer "Esconder a curiosidade", e depois desaparece.

### Paragem 9

O teu site tem um script, com um destaque que depende de um valor e um botão que mostra e esconde a curiosidade. A consola não mostra erros.

## Se alguma coisa falhar

1. Guardaste o ficheiro? No VS Code, um ficheiro por guardar tem uma bola no separador, no lugar do X.
2. Recarregaste a página depois de guardar?
3. A consola mostra algum erro a vermelho? Carrega no nome do ficheiro, à direita, para ires à linha.
4. O ficheiro `.js` está na mesma pasta do `index.html`, com o nome igual ao do `src`, letra a letra?
5. Não te lembras de como se abre uma pasta no VS Code ou se cria um ficheiro? Está em [Preparar o projeto](01-web-e-planeamento-laboratorio.md#preparar-o-projeto), no laboratório 01. As ferramentas do programador abrem com F12, ou Cmd+Option+I no Mac.

### A consola não mostra a mensagem do script

Há duas causas, e a consola distingue-as:

- com um erro que começa por `Uncaught SyntaxError`, há um erro de escrita no ficheiro, e o browser não corre nada dele. Vê as chavetas, os parênteses e as aspas da última parte que escreveste. Os casos mais comuns estão em [SyntaxError, e nada do script corre](../06-javascript-e-dom.md#syntaxerror-e-nada-do-script-corre), no guia;
- sem esse erro, o browser não encontrou o ficheiro. O nome no `src` é diferente, como `tierlist.js` em vez de `tier-list.js`, ou o ficheiro está noutra pasta. Corrige um dos dois, para ficarem iguais.

### A página fica em branco

Falta a etiqueta de fecho, `</script>`, na linha do script. Sem ela, o browser trata o resto do ficheiro como se fosse JavaScript, e não desenha nada. Escreve a linha completa: `<script src="tier-list.js" defer></script>`.

### A página diz Votos: ${votos}

O texto do `textContent` está entre aspas, e não entre acentos graves. Só entre acentos graves o `${votos}` é trocado pelo valor. Troca as aspas pelo acento grave, nos dois lados do texto.

### O acento grave não aparece

No teclado português, o acento grave espera pela letra seguinte. Carrega no acento e depois na barra de espaços. Se a consola mostrar `SyntaxError: Invalid or unexpected token`, escreveste o acento agudo, `´`, no lugar do grave.

### A página parece presa e mostra Paused in debugger

Ficou um ponto de paragem ligado. Carrega no botão Resume, ou em F8, ou Cmd+\ no Mac, para o código continuar. Depois, no separador Sources, carrega no número marcado a azul para o tirar.

### Nada muda, e a consola está limpa

Confirma, no separador Elements, se a classe muda no elemento quando carregas. Se não muda, põe um `console.log` no início da função, para ver se ela corre. Se muda, o problema está no CSS, e há três causas:

- o nome da classe é diferente, com outras maiúsculas ou outra letra;
- uma regra mais específica ganha à tua, como a `.cartoes li` contra uma regra só com `.destaque`. No separador Styles, à direita, a regra que perde aparece riscada;
- no destaque do teu site, os nomes das variáveis não existem no teu `estilos.css`. Troca-os pelos do teu `:root`.

## Desafios

1. Acrescenta à votação um botão "Tirar voto", que tira um voto em cada clique. Os votos nunca descem do 0: com 0 votos, o "Tirar voto" está desativado, e volta a ficar ativo quando alguém vota. O resto continua a valer: com menos de 5 votos, o "Subir para o S" está desativado, e a cama só sobe uma vez.
2. Com a cama no S, cada voto vale a dobrar: um clique em "Votar" conta dois votos. Antes de a cama subir, continua a contar um.

## Antes de terminares

- [ ] A tier list tem o título com o teu nome.
- [ ] O "Mostrar a razão" mostra e esconde a razão, com o rato e com o teclado, e o texto do botão acompanha.
- [ ] O "Votar" conta os votos, e o "Subir para o S" só fica ativo com 5 votos e só deixa subir uma vez.
- [ ] O fim do `tier-list.js` tem o registo do erro do "Votar", em três linhas.
- [ ] O teu site tem o `site.js`, com o destaque do primeiro cartão, testado com 4, 5 e outro valor, e o botão da curiosidade.
- [ ] A consola das duas páginas não mostra erros.

![Rodapé](../../imagens/rodape.png)
