![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Formulários, validação e módulos

## O que vais construir

Acrescentas à página da equipa de criaturas um formulário para capturar uma criatura nova. O script confirma o nome antes de a aceitar e mostra a mensagem junto do campo. No fim, a regra do nome passa para um módulo, e o teu site ganha um formulário para acrescentar um item à coleção.

No fim da fase 6, com um nome repetido, o formulário fica assim:

![A página da equipa com o formulário da captura num cupão e a mensagem de erro por baixo do nome.](../../imagens/clube-das-criaturas-captura.png)

1. [Fase 1: O formulário junta os campos e o botão de enviar](#fase-1-o-formulário-junta-os-campos-e-o-botão-de-enviar)
2. [Fase 2: O preventDefault impede o envio de recarregar a página](#fase-2-o-preventdefault-impede-o-envio-de-recarregar-a-página)
3. [Fase 3: O que vem de um campo é sempre texto](#fase-3-o-que-vem-de-um-campo-é-sempre-texto)
4. [Fase 4: O HTML recusa o que pode, com required e maxlength](#fase-4-o-html-recusa-o-que-pode-com-required-e-maxlength)
5. [Fase 5: O script recusa o que o HTML não vê](#fase-5-o-script-recusa-o-que-o-html-não-vê)
6. [Fase 6: A mensagem fica junto do campo](#fase-6-a-mensagem-fica-junto-do-campo)
7. [Fase 7: Um módulo só abre por um servidor](#fase-7-um-módulo-só-abre-por-um-servidor)
8. [Fase 8: Um módulo exporta o que outros ficheiros importam](#fase-8-um-módulo-exporta-o-que-outros-ficheiros-importam)
9. [Fase 9: Um envio certo acrescenta um objeto à lista](#fase-9-um-envio-certo-acrescenta-um-objeto-à-lista)

## O que precisas

- O VS Code, e o Chrome ou o Edge com as ferramentas do programador abertas.
- O [código de partida](08-formularios-validacao-e-modulos-laboratorio/README.md), com a página da equipa de criaturas.
- O Python 3, de Fundamentos de Programação, para o servidor local da fase 7. Confirma-o no terminal com `python --version` (`py` no Windows, `python3` no macOS): a resposta começa por `Python 3.`.
- Na fase 9, a pasta do teu site, com o `site.js` da fase 10 do [laboratório 07](07-listas-e-eventos-laboratorio.md#fase-10-cada-cartão-pode-ser-diferente). Sem ela, faz primeiro essa fase.

## Preparar o projeto

1. Ao lado da pasta do teu site, e não dentro dela, cria a pasta `captura-de-criaturas`. Copia para lá o `index.html`, o `estilos.css`, o `equipa.js` e a pasta `imagens` do código de partida, como o README dele explica.

2. No VS Code, abre a pasta `captura-de-criaturas`. No painel Explorer, deves ver a pasta `imagens`, com sete ficheiros, e os três ficheiros do código de partida. Abre o `index.html` no browser como no laboratório 07, com duplo clique no Explorador de Ficheiros, ou no Finder do Mac. O que deves ver: a equipa das quatro criaturas, como no fim do laboratório 07. Por cima da lista, aparece a linha "Níveis das criaturas à vista, somados: 14.".

3. Abre as ferramentas do programador, no separador Console, e deixa-as abertas até ao fim do laboratório.

## Fase 1: O formulário junta os campos e o botão de enviar

Acrescentas o formulário da captura: um campo para o nome, uma lista para o tipo, um campo para o nível e o botão de enviar. Rever: [O formulário junta os campos e o botão de enviar](../08-formularios-validacao-e-modulos.md#o-formulário-junta-os-campos-e-o-botão-de-enviar).

1. No `index.html`, a seguir à mensagem `<p id="equipa-vazia" ...>`, e antes do `</main>`, acrescenta a secção da captura:

   ```html

         <!-- O formulário da captura: cada campo com o seu rótulo, e o botão de enviar. -->
         <section class="captura">
           <h2>Capturar uma criatura</h2>
           <form id="formulario-captura">
             <p>
               <label for="nome">Nome</label>
               <input type="text" id="nome">
             </p>
             <p>
               <label for="tipo">Tipo</label>
               <select id="tipo">
                 <option value="">Escolhe o tipo</option>
                 <option value="elétrico">elétrico</option>
                 <option value="água">água</option>
                 <option value="fogo">fogo</option>
                 <option value="planta">planta</option>
               </select>
             </p>
             <p>
               <label for="nivel">Nível, de 1 a 10</label>
               <input type="number" id="nivel">
             </p>
             <button type="submit">Capturar</button>
           </form>
           <!-- O resultado da captura, que o leitor de ecrã lê quando muda. -->
           <output id="confirmacao"></output>
         </section>
   ```

2. Guarda e recarrega. O que deves ver: por baixo da lista, o título "Capturar uma criatura", os três campos e o botão "Capturar". Cada campo tem o rótulo por cima, e o do nível tem setas para subir e descer.

3. Escreve "Pedrito" no nome, escolhe "planta", escreve 7 no nível e carrega em Enter. O que deves ver: a página pisca, os campos ficam vazios, e o endereço passa a acabar em `?`. Nenhuma criatura nova aparece. O browser enviou o formulário e carregou a página outra vez.

### Paragem 1

A página tem o formulário da captura, e o envio recarrega a página sem acrescentar nada.

Pensa antes de continuares: porque é que o Enter também enviou o formulário, se não carregaste no botão? A resposta: num formulário, o Enter num campo de uma linha faz o mesmo que o botão de enviar. Quem usa só o teclado não precisa de ir até ao botão.

## Fase 2: O `preventDefault` impede o envio de recarregar a página

O script passa a receber o envio, impede o browser de recarregar a página e lê o que está nos campos. Rever: [O preventDefault impede o envio de recarregar a página](../08-formularios-validacao-e-modulos.md#o-preventdefault-impede-o-envio-de-recarregar-a-página).

1. Em `equipa.js`, a seguir à linha `const totalDosNiveis = document.querySelector("#total");`, acrescenta os elementos do formulário:

   ```js

   // Os elementos do formulário da captura.
   const formulario = document.querySelector("#formulario-captura");
   const campoNome = document.querySelector("#nome");
   const campoTipo = document.querySelector("#tipo");
   const campoNivel = document.querySelector("#nivel");
   ```

2. A seguir à função `libertar`, e antes do comentário `// Quando a página abre, desenha-se a equipa toda.`, acrescenta a função do envio. Por agora, só escreve na consola o que está nos campos:

   ```js
   /**
    * Trata o envio do formulário da captura, sem recarregar a página.
    * Por agora, só escreve na consola o que está nos campos.
    * @param {SubmitEvent} evento o envio do formulário
    */
   function capturar(evento) {
     // Sem esta linha, o browser enviava o formulário e recarregava a página.
     evento.preventDefault();
     console.log(campoNome.value, campoTipo.value, campoNivel.value);
   }

   ```

3. No fim do ficheiro, liga a função ao envio do formulário:

   ```js

   // O formulário chama o capturar quando é enviado, com o botão ou com o Enter.
   formulario.addEventListener("submit", capturar);
   ```

4. Guarda. Na barra do endereço, apaga o `?` que ficou no fim e carrega em Enter, para abrires a página sem ele. Escreve "Pedrito", escolhe "planta", escreve 7 e carrega no botão "Capturar". O que deves ver: a consola mostra `Pedrito planta 7`, e a página fica como estava, com o endereço sem o `?` e os campos preenchidos. Se a página recarregar, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 2

O envio chega à função `capturar`, que impede o browser de recarregar a página e lê os três campos.

Pensa antes de continuares: porque é que o `addEventListener` está no formulário, com o `submit`, e não no botão, com o `click`? A resposta: o `submit` acontece com o botão e com o Enter. Um `click` no botão não apanhava o envio feito com o Enter.

## Fase 3: O que vem de um campo é sempre texto

A criatura nova entra na equipa, e a página desenha-se outra vez. Pelo caminho, o total dos níveis mostra que o valor de um campo é texto. Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista) e [O que vem de um campo é sempre texto](../08-formularios-validacao-e-modulos.md#o-que-vem-de-um-campo-é-sempre-texto).

1. A seguir à linha `const campoNivel = document.querySelector("#nivel");`, acrescenta o resultado da captura:

   ```js
   const confirmacao = document.querySelector("#confirmacao");
   ```

2. Substitui a função `capturar`, com o comentário de cima, por esta, que acrescenta a criatura à equipa:

   ```js
   /**
    * Trata o envio do formulário da captura: acrescenta a criatura à equipa,
    * desenha a página outra vez e limpa o formulário.
    * @param {SubmitEvent} evento o envio do formulário
    */
   function capturar(evento) {
     // Sem esta linha, o browser enviava o formulário e recarregava a página.
     evento.preventDefault();
     const nome = campoNome.value.trim();

     equipa.push({
       nome: nome,
       tipo: campoTipo.value,
       nivel: campoNivel.value
     });
     atualizar();

     formulario.reset();
     confirmacao.textContent = `${nome} juntou-se à equipa.`;
   }
   ```

3. Antes de experimentares, prevê: a equipa soma 14 níveis, e o Pedrito tem 7. Quanto diz o total depois da captura? Guarda, recarrega e captura o Pedrito, do tipo "planta", com o nível 7. O que deves ver: o cartão do Pedrito no fim da lista, a frase "Pedrito juntou-se à equipa." e os campos vazios. O objeto do Pedrito não tem a propriedade `imagem`, e o `criarCartao` do `equipa.js` dá-lhe a silhueta das criaturas por descobrir. Mas o total diz "Níveis das criaturas à vista, somados: 147.". A resposta à previsão: o `campoNivel.value` é o texto `"7"`, e o `14 + "7"` junta os dois, em vez de somar.

4. Confirma na consola. Escreve `equipa`, carrega em Enter e abre a lista no triângulo. O que deves ver: o nível do Pedrito entre aspas, porque é um texto, e o das outras criaturas sem aspas.

5. Na função `capturar`, substitui a linha `nivel: campoNivel.value` por estas duas:

   ```js
       // O value é sempre texto: o Number() passa-o a número, como os outros níveis.
       nivel: Number(campoNivel.value)
   ```

   Guarda, recarrega e captura outra vez o Pedrito, com o nível 7. O que deves ver: o total passa a 21. Se continuar a dizer 147, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 3

A captura acrescenta a criatura à equipa, com o nível em número, e a página desenha-se a partir da equipa.

Pensa antes de continuares: porque é que o cartão do Pedrito dizia "Nível 7" certo, mesmo com o nível em texto? A resposta: no cartão, o nível só entra num texto, e o `"7"` escreve-se igual ao `7`. A diferença só aparece nas contas.

## Fase 4: O HTML recusa o que pode, com `required` e `maxlength`

Os campos ganham as regras que o browser confirma sozinho. São obrigatórios, o nome tem um tamanho máximo e o nível fica entre 1 e 10. Rever: [O HTML recusa o que pode, com required e maxlength](../08-formularios-validacao-e-modulos.md#o-html-recusa-o-que-pode-com-required-e-maxlength).

1. Carrega em "Capturar" sem preencher nada. O que deves ver: um cartão sem nome, com "Tipo: . Nível 0.". O nível vazio deu 0 no `Number()`. Sem regras, o formulário aceita tudo.

2. No `index.html`, troca a linha do campo do nome por:

   ```html
               <input type="text" id="nome" required maxlength="20">
   ```

   Troca a linha `<select id="tipo">` por:

   ```html
               <select id="tipo" required>
   ```

   E troca a linha do campo do nível por:

   ```html
               <input type="number" id="nivel" required min="1" max="10">
   ```

3. Guarda e recarrega. Carrega em "Capturar" sem preencher nada. O que deves ver: nenhuma criatura nova, e um aviso do browser junto do campo do nome, com o foco nele. A função `capturar` nem chegou a correr.

4. Escreve um nome, deixa o tipo em "Escolhe o tipo" e carrega em "Capturar". O que deves ver: o aviso, agora junto do tipo. A opção "Escolhe o tipo" tem o valor vazio, e o `required` não a aceita.

5. Escolhe um tipo, escreve 11 no nível e carrega em "Capturar". O que deves ver: um aviso junto do nível, a dizer que o valor tem de ser 10 ou menos. Escreve 10: a criatura entra. O 10 é a fronteira, e o `max="10"` aceita-o.

### Paragem 4

O browser não deixa enviar o formulário com um campo vazio, sem tipo ou com o nível fora de 1 a 10.

Pensa antes de continuares: tenta escrever um nome com mais de 20 letras. O que acontece? A resposta: o campo para nas 20. O `maxlength` não espera pelo envio: não deixa sequer escrever mais.

## Fase 5: O script recusa o que o HTML não vê

O script passa a confirmar o que o HTML não consegue: um nome só com espaços e um nome que já está na equipa. Rever: [O script recusa o que o HTML não vê](../08-formularios-validacao-e-modulos.md#o-script-recusa-o-que-o-html-não-vê).

1. Recarrega a página. Escreve três espaços no nome, escolhe um tipo, um nível e carrega em "Capturar". O que deves ver: um cartão sem nome. O `required` aceitou, porque o campo não estava vazio.

2. Captura também uma criatura com o nome "Gotinha". O que deves ver: duas Gotinhas na equipa. Carrega no "Libertar" de uma delas: saem as duas, porque o "Libertar" se guia pelo nome. A equipa precisa de nomes únicos.

3. Em `equipa.js`, a seguir à função `libertar`, e antes da função `capturar`, acrescenta a função que verifica o nome. Recebe a lista onde procura, para servir para qualquer equipa:

   ```js
   /**
    * Diz o que está mal no nome de uma criatura nova, ou devolve "" se estiver certo.
    * O nome não pode ficar vazio e não pode repetir o de uma criatura da lista,
    * com maiúsculas ou sem elas: o botão Libertar guia-se pelo nome.
    * @param {string} nome o nome escrito, já sem os espaços das pontas
    * @param {object[]} lista a equipa, onde se procura um nome igual
    * @returns {string} a mensagem de erro, ou "" quando o nome serve
    */
   function verificarNome(nome, lista) {
     if (nome === "") {
       return "Escreve um nome: só espaços não chegam.";
     }

     for (const criatura of lista) {
       if (criatura.nome.toLowerCase() === nome.toLowerCase()) {
         return "Já há uma criatura com esse nome na equipa.";
       }
     }

     return "";
   }

   ```

4. Na função `capturar`, a seguir à linha `const nome = campoNome.value.trim();`, acrescenta a verificação. Por agora, a mensagem vai para a consola:

   ```js

     const mensagem = verificarNome(nome, equipa);
     if (mensagem !== "") {
       console.log(mensagem);
       return;
     }
   ```

   No comentário de cima da função `capturar`, a seguir à linha ` * desenha a página outra vez e limpa o formulário.`, acrescenta a linha ` * Se o nome não servir, não acrescenta nada.`.

5. Guarda e recarrega. Experimenta outra vez os três espaços e depois "gotinha", com minúscula. O que deves ver: nenhuma criatura nova, e na consola `Escreve um nome: só espaços não chegam.` e depois `Já há uma criatura com esse nome na equipa.`. O `return` sai da função antes do `push`, e a equipa fica igual.

### Paragem 5

O script recusa um nome só com espaços e um nome repetido, e a equipa só ganha criaturas com nomes únicos.

Pensa antes de continuares: o que devolve `verificarNome("Pedrito", equipa)`, se o Pedrito ainda não foi capturado? A resposta: `""`, o texto vazio, que quer dizer "sem erro". A captura continua.

## Fase 6: A mensagem fica junto do campo

A mensagem passa da consola para a página, por baixo do campo do nome, e o campo fica marcado como errado. Rever: [A mensagem fica junto do campo](../08-formularios-validacao-e-modulos.md#a-mensagem-fica-junto-do-campo).

1. No `index.html`, troca a linha do campo do nome por estas duas. O `aria-describedby` liga a mensagem ao campo, para o leitor de ecrã a ler com ele:

   ```html
               <input type="text" id="nome" required maxlength="20" aria-describedby="erro-nome">
               <span id="erro-nome" class="erro"></span>
   ```

2. Em `equipa.js`, a seguir à linha `const confirmacao = document.querySelector("#confirmacao");`, acrescenta o sítio da mensagem:

   ```js
   const erroNome = document.querySelector("#erro-nome");
   ```

3. Na função `capturar`, substitui as duas linhas `console.log(mensagem);` e `return;`, dentro do `if`, por estas:

   ```js
       // A mensagem fica junto do campo, que fica marcado e recebe o foco.
       erroNome.textContent = mensagem;
       campoNome.setAttribute("aria-invalid", "true");
       confirmacao.textContent = "";
       campoNome.focus();
       return;
   ```

4. Logo a seguir à chaveta que fecha esse `if`, acrescenta:

   ```js

     // Com o nome certo, a mensagem e a marca de erro saem.
     erroNome.textContent = "";
     campoNome.removeAttribute("aria-invalid");
   ```

5. Guarda e recarrega. Escreve "Gotinha", escolhe "água", escreve 4 e carrega em "Capturar". O que deves ver: por baixo do nome, a vermelho, "Já há uma criatura com esse nome na equipa.". A borda do campo fica vermelha, e o cursor fica no campo do nome. O tipo e o nível continuam preenchidos.

6. Muda o nome para "Gotão" e carrega em "Capturar". O que deves ver: a mensagem desaparece, a borda volta ao normal e o Gotão junta-se à equipa.

### Paragem 6

Um nome errado mostra a mensagem junto do campo, com o campo marcado e o foco nele, e o que estava escrito fica nos campos.

Pensa antes de continuares: no separador Elements, o que muda no `<input id="nome">` quando o nome está errado? A resposta: ganha o atributo `aria-invalid="true"`, que o leitor de ecrã anuncia e que a regra `.captura [aria-invalid="true"]` do CSS usa para a borda vermelha.

## Fase 7: Um módulo só abre por um servidor

A página passa a abrir-se pelo servidor local do Python, que a fase 8 vai precisar para os módulos. Rever: [Um módulo só abre por um servidor](../08-formularios-validacao-e-modulos.md#um-módulo-só-abre-por-um-servidor).

1. No VS Code, abre um terminal, no menu Terminal, com New Terminal. Confirma que está na pasta `captura-de-criaturas`: o caminho antes do cursor acaba nela. Liga o servidor local:

   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```

   No Windows, o comando pode ser `py`, e no macOS, `python3`. O terminal responde com `Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...`. Fica ocupado com o servidor: deixa-o assim até ao fim da fase 8. Se o terminal mostrar um erro, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Abre o endereço `http://127.0.0.1:8000` no browser. O que deves ver: a mesma página da equipa, agora com um endereço que começa por `http://`. Por cada ficheiro que o browser pede, o terminal mostra uma linha com `GET`.

3. Nas ferramentas do programador, no separador Network, marca a caixa Disable cache, e deixa as ferramentas abertas até ao fim da fase 8. Sem ela, um ficheiro que mudaste pode vir da cópia que o browser guardou, como o `regras.js` da fase 8.

### Paragem 7

A página da equipa chega ao browser pelo servidor local, e funciona como antes.

Pensa antes de continuares: o que acontece às criaturas que capturaste quando abres a página pelo servidor? A resposta: não estão lá. A página carregou outra vez, e a equipa volta às quatro do script, como sempre que se recarrega.

## Fase 8: Um módulo exporta o que outros ficheiros importam

A função que verifica o nome passa para um ficheiro próprio, um módulo, e o `equipa.js` importa-a. Rever: [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam).

1. Cria o ficheiro `regras.js`, na pasta `captura-de-criaturas`, só com este comentário do início:

   ```js
   // regras.js: as regras da captura de uma criatura.
   // É um módulo: a função verificarNome sai daqui com o export, e o
   // equipa.js recebe-a com o import. Recebe valores e devolve uma mensagem;
   // não mexe na página.

   ```

2. Em `equipa.js`, corta a função `verificarNome`, desde o comentário `/**` de cima até à chaveta que a fecha. Usa Ctrl+X, ou Cmd+X no Mac. Cola-a no fim do `regras.js`, com Ctrl+V, ou Cmd+V no Mac. No `regras.js`, escreve `export` antes da palavra `function`:

   ```js
   export function verificarNome(nome, lista) {
   ```

3. Em `equipa.js`, a seguir ao comentário do início, acrescenta o `import`:

   ```js

   // A regra do nome vem do módulo regras.js.
   import { verificarNome } from "./regras.js";
   ```

4. No `index.html`, troca a linha do script por esta, com o `type="module"` e sem o `defer`:

   ```html
       <script type="module" src="equipa.js"></script>
   ```

5. Guarda os três ficheiros e recarrega `http://127.0.0.1:8000`. O que deves ver: a equipa e o formulário a funcionar como na fase 6, com as mensagens do nome. No terminal, aparece agora também um `GET` para o `regras.js`, que o browser pediu por causa do `import`. Se a consola mostrar um erro a vermelho, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

6. Prevê: o que acontece se, no `index.html`, tirares o `type="module"`? Tira-o, guarda e recarrega. O que deves ver: nenhum cartão, e na consola `Uncaught SyntaxError: Cannot use import statement outside a module`. A resposta: sem o `type="module"`, o browser lê o `equipa.js` como um script normal, que não pode ter `import`. Volta a pôr o `type="module"`.

7. No fim, desliga o servidor: no terminal, carrega em Ctrl+C.

### Paragem 8

A regra do nome está no `regras.js`, e o `equipa.js` importa-a, com a página servida pelo servidor local.

Pensa antes de continuares: porque é que a lista da equipa ficou no `equipa.js`, e não foi para o módulo? A resposta: o `libertar` põe no nome `equipa` uma lista nova. Um nome importado não pode receber outro valor, e por isso a equipa fica no ficheiro que a muda. A função recebe a equipa como parâmetro.

## Fase 9: Um envio certo acrescenta um objeto à lista

O teu site ganha um formulário para acrescentar um item à coleção. Tem as regras do HTML, a verificação do nome e a mensagem junto do campo. Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista).

1. Numa janela nova do VS Code, abre a pasta do teu site. No `index.html`, a seguir à mensagem `<p id="sem-resultados" ...>`, acrescenta o formulário:

   ```html
   <section class="adicionar">
     <h2>Acrescentar um item</h2>
     <form id="formulario-item">
       <p>
         <label for="nome-item">Nome</label>
         <input type="text" id="nome-item" required maxlength="30" aria-describedby="erro-nome-item">
         <span id="erro-nome-item" class="erro"></span>
       </p>
       <p>
         <label for="descricao-item">Descrição</label>
         <textarea id="descricao-item" rows="3" required maxlength="120"></textarea>
       </p>
       <p>
         <label for="valor-item">Valor, de 1 a 10</label>
         <input type="number" id="valor-item" required min="1" max="10">
       </p>
       <button type="submit">Acrescentar</button>
     </form>
     <output id="confirmacao-item"></output>
   </section>
   ```

2. No fim do `estilos.css` do site, acrescenta as regras dos campos com erro e da mensagem:

   ```css
   /* Um campo com erro fica com a borda vermelha, pelo aria-invalid. */
   [aria-invalid="true"] {
     border: 2px solid #b00020;
   }

   /* A mensagem de erro, por baixo do campo, diz por palavras o que está mal. */
   .erro {
     display: block;
     color: #b00020;
   }
   ```

3. No `site.js`, a pesquisa tem de continuar a valer depois de um item novo. Substitui a função `filtrar`, com o comentário de cima, por esta, que lê o texto do próprio campo, como a fase 9 do laboratório 07:

   ```js
   /**
    * Desenha só os itens cujo nome tem o texto do campo de pesquisa, sem
    * distinguir as maiúsculas das minúsculas. É chamada quando se escreve na
    * pesquisa e depois de acrescentar um item.
    */
   function atualizar() {
     const texto = campoPesquisa.value.toLowerCase();
     const encontrados = [];

     for (const item of colecao) {
       if (item.nome.toLowerCase().includes(texto)) {
         encontrados.push(item);
       }
     }

     desenharColecao(encontrados);
   }
   ```

   No fim do ficheiro, troca `campoPesquisa.addEventListener("input", filtrar);` por `campoPesquisa.addEventListener("input", atualizar);`.

4. A seguir à função `atualizar`, e antes do comentário `// Quando a página abre, desenha-se a coleção toda.`, acrescenta os elementos do formulário, a verificação do nome e a função do envio:

   ```js
   // Os elementos do formulário do item novo.
   const formularioItem = document.querySelector("#formulario-item");
   const campoNomeItem = document.querySelector("#nome-item");
   const campoDescricaoItem = document.querySelector("#descricao-item");
   const campoValorItem = document.querySelector("#valor-item");
   const erroNomeItem = document.querySelector("#erro-nome-item");
   const confirmacaoItem = document.querySelector("#confirmacao-item");

   /**
    * Diz o que está mal no nome de um item novo, ou devolve "" se estiver certo.
    * @param {string} nome o nome escrito, já sem os espaços das pontas
    * @param {object[]} lista a coleção, onde se procura um nome igual
    * @returns {string} a mensagem de erro, ou "" quando o nome serve
    */
   function verificarNome(nome, lista) {
     if (nome === "") {
       return "Escreve um nome: só espaços não chegam.";
     }

     for (const item of lista) {
       if (item.nome.toLowerCase() === nome.toLowerCase()) {
         return "Já há um item com esse nome.";
       }
     }

     return "";
   }

   /**
    * Trata o envio do formulário do item novo: verifica o nome e, se estiver
    * certo, acrescenta o item à coleção, desenha-a e limpa o formulário.
    * @param {SubmitEvent} evento o envio do formulário
    */
   function acrescentar(evento) {
     evento.preventDefault();
     const nome = campoNomeItem.value.trim();

     const mensagem = verificarNome(nome, colecao);
     if (mensagem !== "") {
       erroNomeItem.textContent = mensagem;
       campoNomeItem.setAttribute("aria-invalid", "true");
       confirmacaoItem.textContent = "";
       campoNomeItem.focus();
       return;
     }

     erroNomeItem.textContent = "";
     campoNomeItem.removeAttribute("aria-invalid");

     colecao.push({
       nome: nome,
       descricao: campoDescricaoItem.value.trim(),
       valor: Number(campoValorItem.value)
     });
     atualizar();

     formularioItem.reset();
     confirmacaoItem.textContent = `${nome} foi acrescentado.`;
   }

   ```

   No fim do ficheiro, liga a função ao envio:

   ```js
   formularioItem.addEventListener("submit", acrescentar);
   ```

5. Guarda os três ficheiros e abre o `index.html` do site com duplo clique. O teu site não usa módulos, e por isso não precisa do servidor. Acrescenta um item com o valor 8. O que deves ver: o cartão novo no fim da lista, em destaque, e a frase da confirmação. Se o cartão não aparecer, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

6. Testa as regras, um caso de cada vez. Primeiro um nome só com espaços, depois o nome de um item que já existe e, por fim, um valor de 11. O que deves ver: as duas mensagens do script por baixo do nome, e o aviso do browser no valor. Com um texto escrito na pesquisa, um item novo que o tenha no nome aparece logo na lista filtrada.

### Paragem 9

O teu site acrescenta itens à coleção por um formulário, com as regras do HTML, a verificação do nome e a pesquisa a continuar certa. A consola não mostra erros.

Pensa antes de continuares: porque é que o valor do item novo fica em destaque sem uma linha nova para isso? A resposta: o `criarCartao` do laboratório 07 decide o destaque de cada cartão pelo valor dele. O item novo passa por ele quando a coleção se desenha outra vez.

## Se alguma coisa falhar

1. O ficheiro está guardado, e a página foi recarregada depois disso?
2. Há algum erro a vermelho na consola? Carrega no nome do ficheiro, à direita da mensagem, para ires à linha do erro.
3. Nas fases 7 e 8, o endereço do browser começa por `http://127.0.0.1:8000`, e o terminal do servidor ainda está aberto?

### A página recarrega ao capturar, e o endereço acaba em ?

Falta o `evento.preventDefault();` na primeira linha da função `capturar`, ou a função está ligada ao botão, e não ao formulário. A linha certa é `formulario.addEventListener("submit", capturar);`.

### O total diz 147, ou outro número esquisito

O nível entrou na equipa como texto. Na função `capturar`, o nível escreve-se `nivel: Number(campoNivel.value)`.

### Cannot use import statement outside a module

A linha do script no `index.html` não tem o `type="module"`. Escreve `<script type="module" src="equipa.js"></script>`.

### Failed to load resource, com o 404

O `import` aponta para um ficheiro com outro nome, ou sem o `.js`. Confirma que o ficheiro se chama `regras.js` e está na mesma pasta do `equipa.js`, e que o `import` diz `"./regras.js"`.

### A página fica sem cartões, e a consola fala de CORS policy

Abriste a página com duplo clique, e o browser não carrega módulos de uma página do disco. Liga o servidor, como na fase 7, e abre `http://127.0.0.1:8000`.

### Mudaste o regras.js, e a página continua igual

O browser usou a cópia antiga do `regras.js`, que tinha guardado. Pode acontecer com qualquer ficheiro que mudaste. Confirma que as ferramentas do programador estão abertas, com a caixa Disable cache do separador Network marcada, e recarrega a página.

### O servidor diz Address already in use

Outro programa já está a usar a porta 8000, talvez um servidor que ficou ligado noutro terminal. Liga este noutra porta, por exemplo `python -m http.server 8001 --bind 127.0.0.1`, e abre `http://127.0.0.1:8001`.

## Desafios

1. O nível ganha uma regra que o HTML não sabe confirmar. Uma criatura nova só pode entrar com um nível igual ou mais baixo do que o da mais forte da equipa. A mensagem aparece junto do campo do nível, como a do nome.
2. O módulo `regras.js` passa a exportar também a lista dos tipos. As opções do `select` deixam de estar escritas no HTML: o script cria-as a partir dessa lista, com o `createElement`.

## Antes de terminares

- [ ] O formulário da captura acrescenta uma criatura à equipa sem recarregar a página, com o nível em número e o total certo.
- [ ] O browser recusa um campo vazio, a opção "Escolhe o tipo" e um nível fora de 1 a 10.
- [ ] O script recusa um nome só com espaços e um nome repetido, com a mensagem junto do campo e o foco nele.
- [ ] A regra do nome está no `regras.js`, e a página funciona pelo servidor local, com o `type="module"`.
- [ ] O teu site acrescenta itens por um formulário, com a pesquisa a continuar certa.
- [ ] Nenhuma das duas páginas mostra erros na consola.

![Rodapé](../../imagens/rodape.png)
