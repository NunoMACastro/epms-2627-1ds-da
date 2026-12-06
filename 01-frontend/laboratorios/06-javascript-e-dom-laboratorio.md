![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: JavaScript e DOM

## O que vais construir

Fazes funcionar os três botões do cartão de uma criatura inventada, o Faíscão: mostrar o ataque, treinar e evoluir. Pelo caminho, provocas os erros mais comuns e segues o código com um ponto de paragem. No fim, o teu site ganha um botão e um destaque.

No fim da fase 6, o cartão fica assim, depois de evoluir:

![O cartão do Megafaíscão, um cromo com o retrato, a faixa violeta e o emblema do raio, com o ataque e os três botões.](../../imagens/clube-das-criaturas-faiscao.png)

1. [Fase 1: O script liga-se no head, com defer](#fase-1-o-script-liga-se-no-head-com-defer)
2. [Fase 2: O textContent muda o texto](#fase-2-o-textcontent-muda-o-texto)
3. [Fase 3: O addEventListener liga um clique a uma função](#fase-3-o-addeventlistener-liga-um-clique-a-uma-função)
4. [Fase 4: Mostrar e esconder é pôr e tirar uma classe](#fase-4-mostrar-e-esconder-é-pôr-e-tirar-uma-classe)
5. [Fase 5: O const não muda, o let muda](#fase-5-o-const-não-muda-o-let-muda)
6. [Fase 6: Um botão desligado não responde](#fase-6-um-botão-desligado-não-responde)
7. [Fase 7: A consola mostra as mensagens e os erros](#fase-7-a-consola-mostra-as-mensagens-e-os-erros)
8. [Fase 8: O ponto de paragem para o código a meio](#fase-8-o-ponto-de-paragem-para-o-código-a-meio)
9. [Fase 9: Uma condição decide se a página muda](#fase-9-uma-condição-decide-se-a-página-muda)

## O que precisas

- O VS Code, e o Chrome ou o Edge com as ferramentas do programador, que abrem com F12, ou Cmd+Option+I no Mac.
- Os dois ficheiros e a pasta `imagens` do [código de partida](06-javascript-e-dom-laboratorio/README.md): `index.html` e `estilos.css`.
- Na fase 9, a pasta do teu site, com o `index.html`, o `estilos.css` e a lista da classe `cartoes`. Se não a tiveres, copia a pasta da [Estante Digital acessível](../../exemplos/frontend/estante-digital-acessivel/README.md) dos exemplos e faz a fase 9 nessa cópia.

## Preparar o projeto

1. Ao lado da pasta do teu site, e não dentro dela, cria a pasta `clube-das-criaturas`. Copia para lá os dois ficheiros e a pasta `imagens` do código de partida, como diz o README dele.

2. No VS Code, no menu File, escolhe Open Folder e abre a pasta `clube-das-criaturas`. O que deves ver: no painel Explorer, a pasta `imagens`, com três ficheiros, e os ficheiros `estilos.css` e `index.html`.

3. Abre o `index.html` no browser, com duplo clique no Explorador de Ficheiros, ou no Finder do Mac. No VS Code, o duplo clique abria-o no editor. O que deves ver: o título "Clube das Criaturas" e o cartão do Faíscão, com o retrato, o tipo, o "Nível 1" e três botões. Ao lado, fica a casa vazia da caderneta. O "Evoluir" está mais claro, porque começa desligado. Os outros dois ainda não fazem nada.

4. Abre as ferramentas do programador, com F12, ou Cmd+Option+I no Mac, e escolhe o separador Console. Deixa-o aberto até ao fim do laboratório: é lá que vês o que o script diz.

## Fase 1: O script liga-se no head, com defer

Crias o ficheiro de JavaScript da página e ligas-te a ele. Confirmas na consola que o browser o correu. Rever: [O script liga-se no head, com defer](../06-javascript-e-dom.md#o-script-liga-se-no-head-com-defer) e [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros).

1. No `index.html`, a seguir à linha do `link` da folha de estilos, acrescenta a ligação ao script. O `defer` faz o browser correr o script só depois de ler a página toda, quando os botões já existem:

   ```html
   <script src="criaturas.js" defer></script>
   ```

2. Cria o ficheiro do script. No painel Explorer, carrega num espaço sem ficheiros, carrega em New File..., escreve `criaturas.js` e carrega em Enter. Escreve esta primeira versão, que só confirma que o script corre:

   ```js
   // criaturas.js: o comportamento do cartão do Faíscão, na página de treino.
   // Liga os três botões do cartão a três funções: mostrar o ataque, treinar e evoluir.
   console.log("O criaturas.js está a correr.");
   ```

3. Guarda os dois ficheiros, com Ctrl+S, ou Cmd+S no Mac, e recarrega a página, com F5, ou Cmd+R no Mac. O que deves ver: na consola, a linha `O criaturas.js está a correr.`, com `criaturas.js:3` à direita. Isto quer dizer que a página encontrou o script e o correu. Se a linha não aparecer, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 1

A página está ligada ao `criaturas.js`, e a consola mostra a mensagem dele.

Pensa antes de continuares: este `console.log` funcionava sem o `defer`. Então para que serve o `defer`? A resposta: o `console.log` não usa nenhum elemento da página. As linhas das fases seguintes procuram o título e os botões, e sem o `defer` corriam antes de eles existirem.

## Fase 2: O `textContent` muda o texto

Encontras o título da página e mudas o texto dele, com o teu nome. Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda), [O querySelector encontra um elemento](../06-javascript-e-dom.md#o-queryselector-encontra-um-elemento), [O textContent muda o texto](../06-javascript-e-dom.md#o-textcontent-muda-o-texto) e [Os textos juntam-se com o acento grave](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

1. Experimenta primeiro na consola. Escreve `document.querySelector("h1")` e carrega em Enter. O que deves ver: a resposta `<h1>Clube das Criaturas</h1>`. Passa o rato por cima dela: o título fica pintado na página.

2. Em `criaturas.js`, no fim do ficheiro, acrescenta estas linhas. Escreve o teu nome no lugar de `Rita`:

   ```js

   // O título da página, com o nome de quem treina a criatura.
   const treinador = "Rita";
   const titulo = document.querySelector("h1");
   titulo.textContent = `Clube das Criaturas: a equipa de ${treinador}`;
   ```

   O texto da última linha vai entre acentos graves, e não entre aspas. No Windows, o acento grave faz-se com Shift e a tecla do acento agudo, ao lado do `+`.

3. Guarda e recarrega. O que deves ver: o título "Clube das Criaturas: a equipa de Rita", com o teu nome.

4. No separador Elements, o `h1` mostra o texto novo. No VS Code, o `index.html` continua a dizer "Clube das Criaturas". O script mudou o DOM, e não o ficheiro.

### Paragem 2

O título mostra o teu nome, e o ficheiro HTML não mudou.

Pensa antes de continuares: se apagares a última linha, a do `textContent`, e recarregares, o que diz o título? A resposta: "Clube das Criaturas", porque o browser volta a construir o DOM a partir do ficheiro. Não a apagues: precisas dela.

## Fase 3: O `addEventListener` liga um clique a uma função

O botão "Mostrar ataque" passa a mostrar o ataque especial, com uma função que corre em cada clique. Rever: [O addEventListener liga um clique a uma função](../06-javascript-e-dom.md#o-addeventlistener-liga-um-clique-a-uma-função) e [O classList muda o aspeto, com as regras do CSS](../06-javascript-e-dom.md#o-classlist-muda-o-aspeto-com-as-regras-do-css).

1. Em `criaturas.js`, no fim do ficheiro, acrescenta:

   ```js

   // O ataque especial e o botão que o mostra e esconde.
   const ataque = document.querySelector("#ataque");
   const botaoAtaque = document.querySelector("#botao-ataque");

   /**
    * Mostra o ataque especial da criatura, tirando-lhe a classe "escondido".
    */
   function mostrarAtaque() {
     ataque.classList.remove("escondido");
   }

   // A função passa-se pelo nome, sem parênteses: o botão é que a chama, em cada clique.
   botaoAtaque.addEventListener("click", mostrarAtaque);
   ```

2. Guarda e recarrega. Antes de carregares no botão, prevê: o primeiro clique mostra o ataque, e o que faz o segundo? Carrega duas vezes em "Mostrar ataque". O que deves ver: no primeiro clique, aparece "Ataque especial: Trovão Faiscante". O segundo não muda nada. A resposta à previsão: o `remove` tira a classe, e no segundo clique a classe já não está lá para tirar.

### Paragem 3

O botão mostra o ataque, mas não o volta a esconder.

Pensa antes de continuares: porque é que a função se escreve sem parênteses no `addEventListener`? A resposta: com parênteses, `mostrarAtaque()`, a função corria logo, quando o script chegava a essa linha, e o ataque aparecia ao abrir a página. Sem parênteses, entregas a função ao botão, e é ele que a chama, em cada clique.

## Fase 4: Mostrar e esconder é pôr e tirar uma classe

O mesmo botão passa a mostrar e a esconder o ataque, e o texto dele diz o que faz o clique seguinte. Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe).

1. Em `criaturas.js`, substitui a função `mostrarAtaque`, com o comentário de cima, por esta função:

   ```js
   /**
    * Mostra o ataque especial, se estiver escondido, ou esconde-o, se estiver à vista.
    * Muda também o texto do botão, para dizer o que faz o clique seguinte.
    */
   function mostrarOuEsconderAtaque() {
     ataque.classList.toggle("escondido");

     if (ataque.classList.contains("escondido")) {
       botaoAtaque.textContent = "Mostrar ataque";
     } else {
       botaoAtaque.textContent = "Esconder ataque";
     }
   }
   ```

2. A função mudou de nome, e por isso a linha do `addEventListener` também tem de mudar. Substitui o comentário e a linha do fim por:

   ```js
   botaoAtaque.addEventListener("click", mostrarOuEsconderAtaque);
   ```

3. Guarda, recarrega e carrega três vezes no botão. O que deves ver: no primeiro clique, o ataque aparece e o botão diz "Esconder ataque". No segundo, o ataque desaparece e o botão volta a "Mostrar ataque". No terceiro, aparece outra vez.

4. Experimenta com o teclado. Carrega numa zona vazia da página e depois em Tab, até a moldura do foco chegar a "Mostrar ataque". Carrega em Enter, e depois na barra de espaços. O que deves ver: cada tecla mostra ou esconde o ataque, como o clique. Um `button` responde ao teclado sem uma linha a mais.

### Paragem 4

O botão mostra e esconde o ataque, com o rato e com o teclado, e o texto dele acompanha.

O ficheiro `criaturas.js` completo, como deve estar agora:

```js
// criaturas.js: o comportamento do cartão do Faíscão, na página de treino.
// Liga os três botões do cartão a três funções: mostrar o ataque, treinar e evoluir.
console.log("O criaturas.js está a correr.");

// O título da página, com o nome de quem treina a criatura.
const treinador = "Rita";
const titulo = document.querySelector("h1");
titulo.textContent = `Clube das Criaturas: a equipa de ${treinador}`;

// O ataque especial e o botão que o mostra e esconde.
const ataque = document.querySelector("#ataque");
const botaoAtaque = document.querySelector("#botao-ataque");

/**
 * Mostra o ataque especial, se estiver escondido, ou esconde-o, se estiver à vista.
 * Muda também o texto do botão, para dizer o que faz o clique seguinte.
 */
function mostrarOuEsconderAtaque() {
  ataque.classList.toggle("escondido");

  if (ataque.classList.contains("escondido")) {
    botaoAtaque.textContent = "Mostrar ataque";
  } else {
    botaoAtaque.textContent = "Esconder ataque";
  }
}

botaoAtaque.addEventListener("click", mostrarOuEsconderAtaque);
```

O ficheiro lê-se pela ordem em que corre quando a página abre: a mensagem, o título, os elementos do ataque e a ligação do botão. A função só corre mais tarde, em cada clique.

Pensa antes de continuares: porque é que o `if` vem depois do `toggle`, e não antes? A resposta: o `if` pergunta em que estado o ataque ficou, depois do clique. Antes do `toggle`, o estado era o contrário, e o botão ficava com o texto trocado.

## Fase 5: O `const` não muda, o `let` muda

O botão "Treinar" passa a subir o nível da criatura. O nível muda em cada clique, e por isso guarda-se num `let`. Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda).

1. No fim do `criaturas.js`, depois da linha do `addEventListener` do ataque, acrescenta o nível e o botão de treinar:

   ```js

   // O nível da criatura: começa em 1 e sobe um em cada treino.
   // É let, e não const, porque recebe outro valor em cada clique.
   let nivel = 1;
   const textoNivel = document.querySelector("#nivel");
   const botaoTreinar = document.querySelector("#botao-treinar");

   /**
    * Sobe a criatura um nível e mostra o nível novo no cartão.
    */
   function treinar() {
     nivel = nivel + 1;
     textoNivel.textContent = `Nível ${nivel}`;
   }

   botaoTreinar.addEventListener("click", treinar);
   ```

2. Guarda e recarrega. Carrega três vezes em "Treinar". O que deves ver: "Nível 2", "Nível 3" e "Nível 4". O nível começa em 1 e sobe um por clique.

3. Provoca um erro de propósito: na linha `let nivel = 1;`, troca o `let` por `const`. Guarda, recarrega e carrega em "Treinar". O que deves ver: o cartão continua em "Nível 1". A consola mostra, a vermelho, `Uncaught TypeError: Assignment to constant variable.`. À direita está o `criaturas.js`, com o número da linha `nivel = nivel + 1;`. Isto acontece porque um `const` não pode receber outro valor. Volta a escrever `let`, guarda e recarrega.

### Paragem 5

O "Treinar" sobe o nível, e o nível está num `let`.

Pensa antes de continuares: o `textoNivel` e o `botaoTreinar` também estão no ecrã e mudam. Porque é que são `const`? A resposta: o que muda é o texto do parágrafo, e não o parágrafo. O nome `textoNivel` aponta sempre para o mesmo elemento, e só o `textContent` dele recebe outro valor.

## Fase 6: Um botão desligado não responde

O botão "Evoluir" liga-se quando a criatura chega ao nível 5. Quando a criatura evolui, desliga-se outra vez. Rever: [Um botão desligado não responde](../06-javascript-e-dom.md#um-botão-desligado-não-responde) e [O JavaScript usa chavetas e ponto e vírgula](../06-javascript-e-dom.md#o-javascript-usa-chavetas-e-ponto-e-vírgula).

1. Carrega em "Evoluir". Não acontece nada, porque o botão começa desligado. No `index.html`, a etiqueta dele tem o atributo `disabled`: `<button id="botao-evoluir" disabled>Evoluir</button>`.

2. Em `criaturas.js`, a seguir à linha `const botaoTreinar = document.querySelector("#botao-treinar");`, acrescenta os dois elementos que o "Evoluir" vai mudar:

   ```js
   const botaoEvoluir = document.querySelector("#botao-evoluir");
   const nome = document.querySelector("#nome");
   ```

3. Substitui a função `treinar`, com o comentário de cima, por esta versão, que liga o botão a partir do nível 5:

   ```js
   /**
    * Sobe a criatura um nível e mostra o nível novo no cartão.
    * No nível 5, liga o botão "Evoluir".
    */
   function treinar() {
     nivel = nivel + 1;
     textoNivel.textContent = `Nível ${nivel}`;

     // A partir do nível 5, o botão Evoluir liga-se.
     if (nivel >= 5) {
       botaoEvoluir.disabled = false;
     }
   }
   ```

   Guarda, recarrega e carrega quatro vezes em "Treinar". O que deves ver: no "Nível 5", o "Evoluir" deixa de estar mais claro e já se pode carregar nele.

4. No fim do ficheiro, a seguir à linha `botaoTreinar.addEventListener("click", treinar);`, acrescenta a função da evolução e a ligação dela ao botão:

   ```js

   /**
    * Faz a criatura evoluir: muda o nome e a cor dele, e desliga o botão
    * "Evoluir", porque a criatura só evolui uma vez.
    */
   function evoluir() {
     nome.textContent = "Megafaíscão";
     nome.classList.add("evoluido");
     botaoEvoluir.textContent = "Já evoluiu";
     botaoEvoluir.disabled = true;
   }

   botaoEvoluir.addEventListener("click", evoluir);
   ```

5. Guarda, recarrega, treina até ao "Nível 5" e carrega em "Evoluir". O que deves ver: o nome passa a "Megafaíscão", amarelo-dourado, e o botão diz "Já evoluiu" e fica outra vez desligado.

6. Antes de carregares, prevê: depois de evoluir, o que acontece ao "Evoluir" se treinares mais uma vez? Carrega em "Treinar". O que deves ver: "Nível 6", e o "Já evoluiu" volta a ligar-se. A resposta: com o nível 6, a condição `nivel >= 5` continua a dar `true`, e o `treinar` liga o botão outra vez. A criatura podia evoluir duas vezes.

7. Corrige a condição, para o botão só se ligar no nível 5 exato. Na função `treinar`, substitui o comentário e a linha do `if` por:

   ```js
     // Só no nível 5 exato: com >= 5, o botão voltava a ligar-se no nível 6,
     // mesmo depois de a criatura evoluir.
     if (nivel === 5) {
   ```

   Guarda, recarrega, treina até ao 5, evolui e treina mais duas vezes. O que deves ver: "Nível 7", e o "Já evoluiu" continua desligado.

### Paragem 6

O "Evoluir" só se liga no nível 5, e a criatura só evolui uma vez.

O `criaturas.js` completo, no fim desta fase, para conferires o teu:

```js
// criaturas.js: o comportamento do cartão do Faíscão, na página de treino.
// Liga os três botões do cartão a três funções: mostrar o ataque, treinar e evoluir.
console.log("O criaturas.js está a correr.");

// O título da página, com o nome de quem treina a criatura.
const treinador = "Rita";
const titulo = document.querySelector("h1");
titulo.textContent = `Clube das Criaturas: a equipa de ${treinador}`;

// O ataque especial e o botão que o mostra e esconde.
const ataque = document.querySelector("#ataque");
const botaoAtaque = document.querySelector("#botao-ataque");

/**
 * Mostra o ataque especial, se estiver escondido, ou esconde-o, se estiver à vista.
 * Muda também o texto do botão, para dizer o que faz o clique seguinte.
 */
function mostrarOuEsconderAtaque() {
  ataque.classList.toggle("escondido");

  if (ataque.classList.contains("escondido")) {
    botaoAtaque.textContent = "Mostrar ataque";
  } else {
    botaoAtaque.textContent = "Esconder ataque";
  }
}

botaoAtaque.addEventListener("click", mostrarOuEsconderAtaque);

// O nível da criatura: começa em 1 e sobe um em cada treino.
// É let, e não const, porque recebe outro valor em cada clique.
let nivel = 1;
const textoNivel = document.querySelector("#nivel");
const botaoTreinar = document.querySelector("#botao-treinar");
const botaoEvoluir = document.querySelector("#botao-evoluir");
const nome = document.querySelector("#nome");

/**
 * Sobe a criatura um nível e mostra o nível novo no cartão.
 * No nível 5, liga o botão "Evoluir".
 */
function treinar() {
  nivel = nivel + 1;
  textoNivel.textContent = `Nível ${nivel}`;

  // Só no nível 5 exato: com >= 5, o botão voltava a ligar-se no nível 6,
  // mesmo depois de a criatura evoluir.
  if (nivel === 5) {
    botaoEvoluir.disabled = false;
  }
}

botaoTreinar.addEventListener("click", treinar);

/**
 * Faz a criatura evoluir: muda o nome e a cor dele, e desliga o botão
 * "Evoluir", porque a criatura só evolui uma vez.
 */
function evoluir() {
  nome.textContent = "Megafaíscão";
  nome.classList.add("evoluido");
  botaoEvoluir.textContent = "Já evoluiu";
  botaoEvoluir.disabled = true;
}

botaoEvoluir.addEventListener("click", evoluir);
```

Cada botão tem três partes no ficheiro: os elementos, a função e a linha que liga o botão à função. As funções só correm nos cliques. As linhas soltas correm uma vez, quando a página abre.

Pensa antes de continuares: se não evoluíres no nível 5 e continuares a treinar, o "Evoluir" desliga-se no nível 6? A resposta: não. Ligou-se no nível 5, e só a função `evoluir` o volta a desligar. O `===` serve só para ele não se voltar a ligar depois.

## Fase 7: A consola mostra as mensagens e os erros

Provocas os três erros mais comuns, um de cada vez, e lês o que a consola diz. Os números das linhas são os do ficheiro completo da paragem 6. Rever: [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros).

1. O script sem o `defer`. No `index.html`, apaga o ` defer` da linha do `script`, guarda e recarrega. O que deves ver: o título fica "Clube das Criaturas", sem o teu nome, e nenhum botão funciona. Na consola aparece `Uncaught TypeError: Cannot set properties of null (setting 'textContent')`, com `criaturas.js:8` à direita. Carrega em `criaturas.js:8`: o separador Sources abre o ficheiro nessa linha. Isto acontece porque o script correu no `head`, quando o `h1` ainda não existia. Na linha 7, o `querySelector` devolveu `null`, e na linha 8 o script tentou mudar o texto de "nada" e parou. Volta a pôr o `defer`, guarda e recarrega.

2. Um seletor errado. Na linha 12, troca `"#botao-ataque"` por `"#botao-atake"`. Guarda e recarrega. O que deves ver: o título já tem o teu nome, mas nenhum botão funciona, nem o "Treinar". A consola mostra `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')`, com `criaturas.js:28`. Isto acontece porque a linha 12 guardou `null`, e a linha 28 tentou ligar um clique a "nada". O script parou na linha 28, e as linhas que ligam o "Treinar" e o "Evoluir" nunca correram. Volta a escrever `"#botao-ataque"`.

3. Um nome mal escrito. Na linha 53, troca o `treinar` do `addEventListener` por `trenar`. Guarda e recarrega. O que deves ver: o "Mostrar ataque" funciona, mas o "Treinar" não. A consola mostra `Uncaught ReferenceError: trenar is not defined`, com `criaturas.js:53`. Isto quer dizer que o JavaScript não conhece nenhum `trenar`.

4. Na linha 53, volta a escrever `treinar`. Guarda, recarrega e experimenta os três botões outra vez, também os que já funcionavam. O que deves ver: os três funcionam, e a consola só mostra `O criaturas.js está a correr.`.

5. Regista este último erro com a rotina da depuração, num comentário no fim do `criaturas.js`, depois da última linha:

   ```js

   // Depuração do erro do Treinar.
   // O caso: carregar em Treinar. Esperado: Nível 2. Obtido: continua Nível 1,
   // e a consola diz "trenar is not defined", na linha 53.
   // O tipo de erro: de execução, porque o script parou a meio, na linha 53.
   // A hipótese: o nome da função está mal escrito na linha 53.
   // O que mudou: trenar passou a treinar, e os três botões voltaram a funcionar.
   ```

   O comentário fica no fim do ficheiro para os números das linhas de cima não mudarem.

### Paragem 7

O cartão funciona outra vez, e o fim do ficheiro tem o registo do erro do Treinar.

Pensa antes de continuares: no segundo erro, porque é que o "Treinar" também deixou de funcionar, se o erro era no botão do ataque? A resposta: um erro para o script na linha onde aconteceu. A linha que liga o "Treinar" vem depois, e não chegou a correr.

## Fase 8: O ponto de paragem para o código a meio

Paras a função `treinar` a meio de um clique e segues os valores, linha a linha. Rever: [O ponto de paragem para o código a meio](../06-javascript-e-dom.md#o-ponto-de-paragem-para-o-código-a-meio).

1. Recarrega a página, para o nível voltar a 1. Nas ferramentas do programador, abre o separador Sources. No painel da esquerda, abre o `criaturas.js`, que está dentro da pasta da página.

2. Carrega no número 43, à esquerda da linha `nivel = nivel + 1;`. O que deves ver: o número fica marcado a azul.

3. Na página, carrega em "Treinar". O que deves ver: a página mostra por cima `Paused in debugger`, e no Sources a linha 43 fica pintada. O código parou antes de correr essa linha. Passa o rato por cima de `nivel`: aparece o valor `1`.

4. Antes de avançares, prevê: depois de correres só a linha 43, o cartão já diz "Nível 2"? Carrega no botão Step over, com uma seta curva por cima de um ponto, ou em F10, ou Cmd+' no Mac. O que deves ver: a linha 44 fica pintada, e o `nivel` já vale `2`, mas o cartão ainda diz "Nível 1". A resposta: o nome mudou, mas o DOM só muda quando a linha 44, a do `textContent`, correr.

5. Carrega outra vez no Step over. O que deves ver: o cartão passa a "Nível 2".

6. Tira o ponto de paragem, carregando outra vez no número 43. Depois carrega no botão Resume, com o triângulo, ou em F8, ou Cmd+\ no Mac. O que deves ver: o `Paused in debugger` desaparece, e o "Treinar" volta a funcionar sem parar.

### Paragem 8

Paraste a função a meio, viste o `nivel` mudar antes do cartão e tiraste o ponto de paragem.

Pensa antes de continuares: para que serve o ponto de paragem, se a consola já mostra os erros? A resposta: a consola só mostra os erros que param o script. Há código que corre sem erros e faz outra coisa, como o "Evoluir" a ligar-se no nível 6. O ponto de paragem mostra os valores no momento em que a decisão se toma.

## Fase 9: Uma condição decide se a página muda

O teu site ganha um script, com um botão que mostra e esconde uma curiosidade e um destaque no primeiro cartão. O destaque depende de um número. Rever: [Uma condição decide se a página muda](../06-javascript-e-dom.md#uma-condição-decide-se-a-página-muda) e [O classList muda o aspeto, com as regras do CSS](../06-javascript-e-dom.md#o-classlist-muda-o-aspeto-com-as-regras-do-css).

1. Abre a pasta do teu site numa janela nova do VS Code: no menu File, escolhe New Window, e na janela nova, Open Folder. Cria o `site.js` ao lado do `index.html`, como fizeste com o `criaturas.js`, com esta primeira versão:

   ```js
   // site.js: o comportamento da página inicial do meu site.
   // Liga o botão da curiosidade e destaca o primeiro cartão, conforme o valor dele.
   console.log("O site.js está a correr.");
   ```

2. No `index.html` do site, a seguir à linha do `link` da folha de estilos, acrescenta `<script src="site.js" defer></script>`. Guarda os dois ficheiros e abre o `index.html` no browser, com a consola aberta. O que deves ver: `O site.js está a correr.`.

3. No `index.html`, a seguir ao primeiro parágrafo do `main`, acrescenta a curiosidade e o botão. Troca o texto do parágrafo por uma curiosidade sobre o tema do teu site, numa frase:

   ```html
   <p id="curiosidade" class="escondido">Uma curiosidade sobre o tema do teu site, numa frase.</p>
   <button id="botao-curiosidade">Mostrar uma curiosidade</button>
   ```

4. No fim do `estilos.css` do site, acrescenta as duas regras de que o script precisa. No destaque, usa duas variáveis do teu `:root`. A cor do texto vai para uma borda grossa, e a cor clara do fundo vai para o fundo do cartão. No clube de xadrez são a `--cor-tinta` e a `--cor-papel`; na Estante Digital, a `--cor-texto` e a `--cor-fundo`. No guia, o destaque da Estante é dourado, mas no teu site usa as tuas cores:

   ```css
   /* Um elemento com esta classe não aparece na página.
      O site.js põe-na e tira-a para mostrar e esconder a curiosidade. */
   .escondido {
     display: none;
   }

   /* O cartão em destaque: o site.js põe esta classe no primeiro cartão,
      quando o valor dele chega ao limite. O seletor tem duas classes
      para ganhar à regra .cartoes li, que dá a borda e o fundo a todos os cartões.
      As cores vêm das variáveis do site: a do texto na borda e a do fundo claro
      no fundo, e o texto e as ligações ficam com as cores de sempre. */
   .cartoes .destaque {
     border: 5px solid var(--cor-tinta);
     background-color: var(--cor-papel);
   }
   ```

   Troca os dois nomes pelos do teu `:root`. Se o destaque não aparecer no passo 6, vê [Nada muda, e a consola está limpa](#nada-muda-e-a-consola-está-limpa).

5. No `site.js`, no fim do ficheiro, acrescenta o botão da curiosidade. É o mesmo caminho do ataque do Faíscão:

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

6. Agora o destaque. Escolhe um número de 1 a 10 que o primeiro item do teu site tenha. Pode ser a raridade de uma carta, as estrelas de um carro ou a energia de um animal. No fim do `site.js`, acrescenta:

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

   Guarda e recarrega. O que deves ver: o primeiro cartão com a borda escura e grossa e o fundo claro. O texto e as ligações ficam como nos outros cartões. Mede o contraste do texto no fundo novo, como no laboratório 03: no clube de xadrez, 15,1.

7. Testa a fronteira. Troca o `8` por `4`, guarda e recarrega: o cartão fica como os outros. Troca por `5`: o cartão fica em destaque, por causa do `>=`. No fim, deixa o valor que o teu primeiro item tem mesmo.

### Paragem 9

O teu site tem um script, com um botão que mostra e esconde a curiosidade e um destaque que depende de um valor. A consola não mostra erros.

Pensa antes de continuares: porque é que testaste com o 5, se o 4 e o 8 já mostravam os dois resultados? A resposta: o 5 é a fronteira. Com `>` em vez de `>=`, o 4 e o 8 davam o mesmo, e só o 5 mostrava a diferença.

## Se alguma coisa falhar

1. Guardaste o ficheiro? No VS Code, um ficheiro por guardar tem uma bola no separador, no lugar do X.
2. Recarregaste a página depois de guardar?
3. A consola mostra algum erro a vermelho? Carrega no nome do ficheiro, à direita, para ires à linha.
4. O ficheiro `.js` está na mesma pasta do `index.html`, com o nome igual ao do `src`, letra a letra?

### A consola não mostra a mensagem do script

O `src` da linha do `script` não corresponde ao nome do ficheiro, como `criatura.js` em vez de `criaturas.js`, ou o ficheiro está noutra pasta. Corrige o nome no `src` ou o nome do ficheiro, para ficarem iguais.

### A página fica em branco

Falta a etiqueta de fecho, `</script>`, na linha do script. Sem ela, o browser trata o resto do ficheiro como se fosse JavaScript, e não desenha nada. Escreve a linha completa: `<script src="criaturas.js" defer></script>`.

### O cartão diz Nível ${nivel}

O texto do `textContent` está entre aspas, e não entre acentos graves. Só entre acentos graves o `${nivel}` é trocado pelo valor. Troca as aspas pelo acento grave, nos dois lados do texto.

### O acento grave não aparece

No teclado português, o acento grave espera pela letra seguinte. Carrega no acento e depois na barra de espaços. Se a consola mostrar `SyntaxError: Invalid or unexpected token`, escreveste o acento agudo, `´`, no lugar do grave.

### A página parece presa e mostra Paused in debugger

Ficou um ponto de paragem ligado. Carrega no botão Resume, ou em F8, ou Cmd+\ no Mac, para o código continuar. Depois, no separador Sources, carrega no número marcado a azul para o tirar.

### Nada muda, e a consola está limpa

Confirma, no separador Elements, se a classe muda no elemento quando carregas. Se muda, o problema está no CSS. Ou o nome da classe é diferente, com outras maiúsculas ou outra letra, ou uma regra mais específica ganha à tua. A `.cartoes li`, por exemplo, ganha a uma regra só com `.destaque`. Seleciona o elemento e vê, à direita, no separador Styles, que regra ficou riscada. Se o cartão em destaque fica sem borda nem fundo, os nomes das variáveis não existem no teu `estilos.css`: troca-os pelos do teu `:root`. Se a classe não muda, põe um `console.log` no início da função, para ver se ela corre.

## Desafios

1. Acrescenta à página do Faíscão um botão "Descansar", que baixa um nível em cada clique. O nível nunca desce do 1: no nível 1, o "Descansar" está desligado, e volta a ligar-se quando a criatura treina.
2. Depois de evoluir, o Megafaíscão treina mais depressa: cada clique em "Treinar" sobe dois níveis. Antes de evoluir, continua a subir um.

## Antes de terminares

- [ ] A página do Clube das Criaturas tem o título com o teu nome.
- [ ] O "Mostrar ataque" mostra e esconde o ataque, com o rato e com o teclado, e o texto do botão acompanha.
- [ ] O "Treinar" sobe o nível, e o "Evoluir" só se liga no nível 5 e só deixa evoluir uma vez.
- [ ] O fim do `criaturas.js` tem o registo do erro do Treinar.
- [ ] O teu site tem o `site.js`, com o botão da curiosidade e o destaque do primeiro cartão, testado com 4, 5 e outro valor.
- [ ] A consola das duas páginas não mostra erros.

![Rodapé](../../imagens/rodape.png)
