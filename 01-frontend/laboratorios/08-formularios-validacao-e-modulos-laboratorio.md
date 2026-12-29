![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Formulários, validação e módulos

## O que vais construir

A tier list do laboratório 07 ganha um formulário, para acrescentares o que lá falta. O script confirma o nome antes de o aceitar e mostra a mensagem junto do campo. No fim, a regra do nome passa para um módulo, e o teu site ganha um formulário para acrescentar um item à coleção.

No fim da fase 6, com um nome repetido, o formulário fica assim:

![O formulário por baixo do quadro, com "cama" escrito no nome e a mensagem Isso já está no quadro por baixo do campo.](../../imagens/tier-list-nome-repetido.png)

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

- O VS Code, e um browser: o Chrome ou o Edge.
- A pasta com o [código de partida](08-formularios-validacao-e-modulos-laboratorio/README.md), a tier list completa.
- O Python 3, de Fundamentos de Programação, para o servidor local da fase 7.
- Na fase 9, a pasta do teu site, com o `site.js` da fase 10 do [laboratório 07](07-listas-e-eventos-laboratorio.md#fase-10-cada-cartão-pode-ser-diferente). Sem ela, faz primeiro essa fase.

## Preparar o projeto

1. Copia a pasta do código de partida para o lado da pasta do teu site, com o nome `tier-list-com-formulario`. Abre-a no VS Code.

2. Abre o `index.html` dela no browser, com a consola aberta. O que deves ver: as sete coisas no quadro e, por cima, "Votos à vista: 40.".

## Fase 1: O formulário junta os campos e o botão de enviar

Acrescentas o formulário, com um campo para o nome, uma lista para o tier, um campo para os votos e o botão de enviar. Rever: [O formulário junta os campos e o botão de enviar](../08-formularios-validacao-e-modulos.md#o-formulário-junta-os-campos-e-o-botão-de-enviar).

1. No `index.html`, a seguir à mensagem `<p id="quadro-vazio" ...>`, e antes do `</main>`, acrescenta o formulário, ainda sem o campo dos votos:

   ```html

         <!-- O formulário: cada campo com o seu rótulo, e o botão de enviar. -->
         <section class="falta">
           <h2>Falta alguma coisa?</h2>
           <form id="formulario-coisa">
             <p>
               <label for="nome">Nome</label>
               <input type="text" id="nome">
             </p>
             <p>
               <label for="tier">Tier</label>
               <select id="tier">
                 <option value="">Escolhe o tier</option>
                 <option value="S">S</option>
                 <option value="A">A</option>
                 <option value="B">B</option>
                 <option value="C">C</option>
                 <option value="D">D</option>
               </select>
             </p>
             <button type="submit">Acrescentar</button>
           </form>
           <!-- O resultado do envio, que o leitor de ecrã lê quando muda. -->
           <output id="confirmacao"></output>
         </section>
   ```

   Guarda e recarrega. O que deves ver: por baixo do quadro, o título "Falta alguma coisa?", os dois campos e o botão. Carrega no rótulo "Nome": o cursor vai para o campo.

2. O campo dos votos escreves tu, antes do botão. É como o do nome, dentro de um `<p>`. O rótulo diz "Votos, de 0 a 10", o tipo do campo é `number`, e o `id` é `votos`. No fim, compara com este:

   ```html
             <p>
               <label for="votos">Votos, de 0 a 10</label>
               <input type="number" id="votos">
             </p>
   ```

   Guarda e recarrega. O que deves ver: o terceiro campo, com setas para subir e descer. Se carregares no rótulo e o cursor não for para o campo, o `for` e o `id` estão diferentes.

3. Escreve "Balde" no nome, escolhe o A, escreve 7 nos votos e carrega em Enter, sem ires ao botão. O que deves ver: a página pisca, os campos ficam vazios, e o endereço passa a acabar em `?`. Nenhuma coisa nova aparece. O Enter num campo de uma linha envia o formulário, como o botão. O browser enviou-o e carregou a página outra vez.

### Paragem 1

A página tem o formulário, e o envio recarrega a página sem acrescentar nada.

## Fase 2: O `preventDefault` impede o envio de recarregar a página

O script passa a receber o envio, impede o browser de recarregar a página e lê o que está nos campos. Rever: [O preventDefault impede o envio de recarregar a página](../08-formularios-validacao-e-modulos.md#o-preventdefault-impede-o-envio-de-recarregar-a-página).

1. Em `quadro.js`, a seguir à linha do `const totalDosVotos`, acrescenta os elementos do formulário:

   ```js

   // Os elementos do formulário.
   const formulario = document.querySelector("#formulario-coisa");
   const campoNome = document.querySelector("#nome");
   const campoTier = document.querySelector("#tier");
   const campoVotos = document.querySelector("#votos");
   ```

2. A seguir à função `tirar`, e antes do comentário `// Quando a página abre, desenha-se o quadro todo.`, acrescenta a função do envio. Por agora, só escreve na consola o que está nos campos:

   ```js
   /**
    * Trata o envio do formulário, sem recarregar a página.
    * Por agora, só escreve na consola o que está nos campos.
    * @param {SubmitEvent} evento o envio do formulário
    */
   function acrescentar(evento) {
     // Sem esta linha, o browser enviava o formulário e recarregava a página.
     evento.preventDefault();
     console.log(campoNome.value, campoTier.value, campoVotos.value);
   }
   ```

3. No fim do ficheiro, liga a função ao envio do formulário. O evento é o `submit` do formulário, e não o `click` do botão, porque só acontece quando o browser aceita o que está nos campos:

   ```js

   // O formulário chama o acrescentar quando é enviado, com o botão ou com o Enter.
   formulario.addEventListener("submit", acrescentar);
   ```

4. Guarda. Na barra do endereço, apaga o `?` que ficou no fim e carrega em Enter. Preenche outra vez o Balde, com o A e 7 votos, e carrega no botão "Acrescentar". O que deves ver: a consola mostra `Balde A 7`, e a página fica como estava, com os campos preenchidos e o endereço sem o `?`.

### Paragem 2

O envio chega à função `acrescentar`, que impede o browser de recarregar a página e lê os três campos.

## Fase 3: O que vem de um campo é sempre texto

A coisa nova entra no quadro, e a página desenha-se outra vez. Pelo caminho, o total dos votos mostra que o valor de um campo é texto. Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista) e [O que vem de um campo é sempre texto](../08-formularios-validacao-e-modulos.md#o-que-vem-de-um-campo-é-sempre-texto).

1. A seguir à linha do `const campoVotos`, acrescenta o resultado do envio:

   ```js
   const confirmacao = document.querySelector("#confirmacao");
   ```

2. Substitui a função `acrescentar`, com o comentário de cima, por esta, que põe a coisa na lista:

   ```js
   /**
    * Trata o envio do formulário: acrescenta a coisa à lista, desenha a página
    * outra vez e limpa o formulário.
    * @param {SubmitEvent} evento o envio do formulário
    */
   function acrescentar(evento) {
     // Sem esta linha, o browser enviava o formulário e recarregava a página.
     evento.preventDefault();
     const nome = campoNome.value.trim();

     coisas.push({
       nome: nome,
       tipo: "novidade",
       tier: campoTier.value,
       votos: campoVotos.value
     });
     atualizar();

     formulario.reset();
     confirmacao.textContent = `${nome} está no quadro.`;
   }
   ```

   O `trim()` tira os espaços do princípio e do fim do nome. O formulário não pergunta o tipo, e tudo o que entra por ele é uma "novidade".

3. Antes de experimentares, prevê: o quadro tem 40 votos, e o Balde traz 7. Quanto diz o total? Guarda, recarrega e acrescenta o Balde, com o A e 7 votos. O que deves ver: o Balde na linha do A, com um ponto de interrogação no lugar do desenho. Os campos ficam vazios, e aparece "Balde está no quadro.". Mas o total diz "Votos à vista: 407.". O `campoVotos.value` é o texto `"7"`, e o `40 + "7"` junta os dois, em vez de somar.

4. Confirma na consola. Escreve `coisas[7].votos` e depois `coisas[0].votos`. O que deves ver: o 7 do Balde entre aspas, porque é um texto, e o 9 da Cama sem elas. No cartão não se notava, porque o `"7"` e o `7` escrevem-se da mesma forma.

5. Na função `acrescentar`, substitui a linha `votos: campoVotos.value` por estas duas:

   ```js
       // O value é sempre texto: o Number() passa-o a número, como os outros votos.
       votos: Number(campoVotos.value)
   ```

   Guarda, recarrega e acrescenta outra vez o Balde, com 7 votos. O que deves ver: o total passa a 47.

### Paragem 3

O formulário acrescenta a coisa à lista, com os votos em número, e a página desenha-se a partir dela.

## Fase 4: O HTML recusa o que pode, com `required` e `maxlength`

Os campos ganham as regras que o browser confirma sozinho. São obrigatórios, o nome tem um tamanho máximo e os votos ficam entre 0 e 10. Rever: [O HTML recusa o que pode, com required e maxlength](../08-formularios-validacao-e-modulos.md#o-html-recusa-o-que-pode-com-required-e-maxlength).

1. Carrega em "Acrescentar" sem preencher nada. O que deves ver: nenhum cartão novo, e na consola `Uncaught TypeError: Cannot read properties of null (reading 'append')`. Entrou na lista uma coisa sem nome e sem tier, e não há nenhuma linha para ela. Sem regras, o formulário aceita tudo, e os dados estragam-se.

2. No `index.html`, troca a linha do campo do nome por:

   ```html
               <input type="text" id="nome" required maxlength="20">
   ```

   Troca a linha `<select id="tier">` por:

   ```html
               <select id="tier" required>
   ```

   E troca a linha do campo dos votos por:

   ```html
               <input type="number" id="votos" required min="0" max="10">
   ```

3. Guarda e recarrega. Carrega em "Acrescentar" sem preencher nada. O que deves ver: um aviso do browser junto do campo do nome, com o foco nele, e nada na consola. A função `acrescentar` nem chegou a correr.

4. Escreve um nome, deixa o tier em "Escolhe o tier" e carrega em "Acrescentar". O que deves ver: o aviso, agora junto do tier. A opção "Escolhe o tier" tem o valor vazio, e o `required` não a aceita.

5. Escolhe um tier, escreve 11 nos votos e carrega em "Acrescentar". O que deves ver: um aviso junto dos votos, a dizer que o valor tem de ser 10 ou menos. Escreve 10: a coisa entra. O 10 é a fronteira, e o `max="10"` aceita-o.

6. Tenta escrever um nome com mais de 20 letras. O que deves ver: o campo para nas 20. O `maxlength` não espera pelo envio.

### Paragem 4

O browser não deixa enviar o formulário com um campo vazio, sem tier ou com os votos fora de 0 a 10.

## Fase 5: O script recusa o que o HTML não vê

O script passa a confirmar o que o HTML não consegue: um nome só com espaços e um nome que já está no quadro. Rever: [O script recusa o que o HTML não vê](../08-formularios-validacao-e-modulos.md#o-script-recusa-o-que-o-html-não-vê).

1. Recarrega a página. Escreve três espaços no nome, escolhe um tier, escreve os votos e carrega em "Acrescentar". O que deves ver: um cartão sem nome. O `required` aceitou, porque o campo não estava vazio.

2. Acrescenta também uma coisa com o nome "Cama", no D. O que deves ver: duas Camas no quadro. Carrega no "Tirar" de uma delas: saem as duas, porque o "Tirar" se guia pelo nome. O quadro precisa de nomes únicos.

3. Em `quadro.js`, a seguir à função `tirar`, e antes da função `acrescentar`, acrescenta a função que verifica o nome:

   ```js
   /**
    * Diz o que está mal no nome de uma coisa nova, ou devolve "" se estiver certo.
    * O nome não pode ficar vazio nem repetir o de uma coisa da lista, com
    * maiúsculas ou sem elas: o botão Tirar guia-se pelo nome.
    * @param {string} nome o nome escrito, já sem os espaços das pontas
    * @param {object[]} lista as coisas do quadro, onde se procura um nome igual
    * @returns {string} a mensagem de erro, ou "" quando o nome serve
    */
   function verificarNome(nome, lista) {
     if (nome === "") {
       return "Escreve um nome: só espaços não chegam.";
     }

     for (const coisa of lista) {
       if (coisa.nome.toLowerCase() === nome.toLowerCase()) {
         return "Isso já está no quadro.";
       }
     }

     return "";
   }
   ```

4. Guarda e recarrega. A função não mexe na página, e por isso testa-se na consola. Escreve estas chamadas uma de cada vez. Antes de cada Enter, prevê o que devolve:

   ```js
   verificarNome("   ".trim(), coisas)
   verificarNome("cama", coisas)
   verificarNome("Mapa", coisas)
   ```

   O que deves ver: `'Escreve um nome: só espaços não chegam.'`, depois `'Isso já está no quadro.'` e, para o Mapa, um texto vazio, que quer dizer "sem erro".

5. Na função `acrescentar`, a seguir à linha `const nome = campoNome.value.trim();`, acrescenta a verificação. Por agora, a mensagem vai para a consola:

   ```js

     const mensagem = verificarNome(nome, coisas);
     if (mensagem !== "") {
       console.log(mensagem);
       return;
     }
   ```

   No comentário de cima da função, a seguir à linha que acaba em `limpa o formulário.`, acrescenta a linha ` * Se o nome não servir, não acrescenta nada.`.

6. Guarda e recarrega. Experimenta outra vez os três espaços e depois "cama", com minúscula. O que deves ver: nenhuma coisa nova, e na consola as duas mensagens. O `return` sai da função antes do `push`, e a lista fica igual.

### Paragem 5

O script recusa um nome só com espaços e um nome repetido, e o quadro só ganha coisas com nomes únicos.

## Fase 6: A mensagem fica junto do campo

A mensagem passa da consola para a página, por baixo do campo do nome, e o campo fica marcado como errado. Rever: [A mensagem fica junto do campo](../08-formularios-validacao-e-modulos.md#a-mensagem-fica-junto-do-campo).

1. No `index.html`, troca a linha do campo do nome por estas duas. O `aria-describedby` liga a mensagem ao campo, para o leitor de ecrã a ler com ele:

   ```html
               <input type="text" id="nome" required maxlength="20" aria-describedby="erro-nome">
               <span id="erro-nome" class="erro"></span>
   ```

2. Em `quadro.js`, a seguir à linha do `const confirmacao`, acrescenta o sítio da mensagem:

   ```js
   const erroNome = document.querySelector("#erro-nome");
   ```

3. Na função `acrescentar`, substitui as duas linhas `console.log(mensagem);` e `return;`, dentro do `if`, por estas:

   ```js
       // A mensagem fica junto do campo, que fica marcado e recebe o foco.
       erroNome.textContent = mensagem;
       campoNome.setAttribute("aria-invalid", "true");
       confirmacao.textContent = "";
       campoNome.focus();
       return;
   ```

4. Guarda e recarrega. Escreve "cama", escolhe o B, escreve 4 e carrega em "Acrescentar". O que deves ver: por baixo do nome, "Isso já está no quadro.". A borda do campo fica vermelha, e o campo recebe o foco. O tier e os votos continuam preenchidos. No separador Elements, o `<input id="nome">` ganhou o `aria-invalid="true"`. O leitor de ecrã anuncia-o, e o CSS usa-o para a borda.

5. Antes de corrigires o nome, prevê: o que acontece à mensagem quando a coisa entrar? Muda o nome para "Mapa" e carrega em "Acrescentar". O que deves ver: o Mapa está no quadro, mas a mensagem e a borda vermelha continuam lá. Nenhuma linha as tira.

6. Logo a seguir à chaveta que fecha o `if` da mensagem, acrescenta:

   ```js

     // Com o nome certo, a mensagem e a marca de erro saem.
     erroNome.textContent = "";
     campoNome.removeAttribute("aria-invalid");
   ```

   Guarda, recarrega e repete: "cama" e depois "Mapa". O que deves ver: a mensagem aparece com a cama e desaparece com o Mapa.

### Paragem 6

Um nome errado mostra a mensagem junto do campo, com o campo marcado e o foco nele, e o que estava escrito fica nos campos. Com o nome certo, a mensagem sai.

## Fase 7: Um módulo só abre por um servidor

A página passa a abrir-se pelo servidor local do Python, que a fase 8 vai precisar para os módulos. Rever: [Um módulo só abre por um servidor](../08-formularios-validacao-e-modulos.md#um-módulo-só-abre-por-um-servidor).

1. No terminal do VS Code, na pasta `tier-list-com-formulario`, liga o servidor local. No Windows, o comando pode ser `py`, e no macOS, `python3`:

   ```bash
   python -m http.server 8000 --bind 127.0.0.1
   ```

   O terminal responde com `Serving HTTP on 127.0.0.1 port 8000 (http://127.0.0.1:8000/) ...` e fica ocupado: deixa-o assim até ao fim da fase 8.

2. Prevê: se acrescentaste o Mapa na fase 6, ele aparece quando abrires a página pelo servidor? Abre `http://127.0.0.1:8000` no browser. O que deves ver: o quadro com as sete coisas do script, sem o Mapa. A página carregou outra vez, e a lista volta ao que está no ficheiro. No terminal aparece uma linha com `GET` por cada ficheiro que o browser pediu. A do `favicon.ico`, o ícone do separador, acaba em 404, e pode aparecer também na consola: não é erro teu.

3. No separador Network, marca a caixa Disable cache, e deixa as ferramentas do programador abertas até ao fim da fase 8. Sem ela, um ficheiro que mudaste pode vir da cópia que o browser guardou.

### Paragem 7

O quadro chega ao browser pelo servidor local, e funciona como antes.

## Fase 8: Um módulo exporta o que outros ficheiros importam

A função que verifica o nome passa para um ficheiro próprio, um módulo, e o `quadro.js` importa-a. Rever: [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam).

1. Cria o ficheiro `regras.js`, na mesma pasta, com este comentário do início:

   ```js
   // regras.js: as regras de uma coisa nova no quadro.
   // É um módulo: a função verificarNome sai daqui com o export, e o quadro.js
   // recebe-a com o import. Recebe valores e devolve uma mensagem; não mexe na
   // página.
   ```

2. Passa a função `verificarNome`, com o comentário dela, do `quadro.js` para o fim do `regras.js`. No `quadro.js`, deixa de existir. No `regras.js`, escreve `export` antes da palavra `function`:

   ```js
   export function verificarNome(nome, lista) {
   ```

   A lista `coisas` fica no `quadro.js`. O `tirar` põe nesse nome uma lista nova, e um nome importado não pode receber outro valor. Por isso, a função recebe a lista como parâmetro.

3. Em `quadro.js`, a seguir ao comentário do início, acrescenta o `import`:

   ```js

   // A regra do nome vem do módulo regras.js.
   import { verificarNome } from "./regras.js";
   ```

4. No `index.html`, troca a linha do script por esta, com o `type="module"` e sem o `defer`:

   ```html
       <script type="module" src="quadro.js"></script>
   ```

5. Guarda os três ficheiros e recarrega `http://127.0.0.1:8000`. O que deves ver: o quadro e o formulário a funcionar como na fase 6, com as mensagens do nome. No terminal aparece agora também um `GET` para o `regras.js`, que o browser pediu por causa do `import`.

6. Escreve `coisas` na consola. O que deves ver: `Uncaught ReferenceError: coisas is not defined`. A página funciona, mas os nomes de um módulo só se veem lá dentro.

7. Prevê: o que acontece se, no `index.html`, tirares o `type="module"`? Tira-o, guarda e recarrega. O que deves ver: nenhum cartão, e na consola `Uncaught SyntaxError: Cannot use import statement outside a module`. Sem o `type="module"`, o browser lê o `quadro.js` como um script normal, que não pode ter `import`. Volta a pô-lo.

8. No fim, desliga o servidor: no terminal, carrega em Ctrl+C.

### Paragem 8

A regra do nome está no `regras.js`, e o `quadro.js` importa-a, com a página servida pelo servidor local.

## Fase 9: Um envio certo acrescenta um objeto à lista

O teu site ganha um formulário para acrescentar um item à coleção. Tem as regras do HTML, a verificação do nome e a mensagem junto do campo. Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista).

1. No `index.html` do teu site, a seguir à mensagem `<p id="sem-resultados" ...>`, acrescenta o formulário:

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
       <button type="submit">Acrescentar</button>
     </form>
     <output id="confirmacao-item"></output>
   </section>
   ```

   Falta o campo do valor, que escreves tu, antes do botão. O rótulo diz "Valor, de 1 a 10", o tipo é `number` e o `id` é `valor-item`. É obrigatório, e o browser recusa os números fora de 1 a 10. No fim, compara:

   ```html
       <p>
         <label for="valor-item">Valor, de 1 a 10</label>
         <input type="number" id="valor-item" required min="1" max="10">
       </p>
   ```

2. No fim do `estilos.css` do site, acrescenta as regras dos campos com erro e da mensagem. Se o fundo do teu site for escuro, troca o `#b00020` por um vermelho claro, como o `#ffb3b3` do quadro, para a mensagem se ler:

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

3. No `site.js`, a pesquisa tem de continuar a valer depois de um item novo. Substitui a função `filtrar`, com o comentário de cima, por esta, que lê o texto do próprio campo:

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

4. Se os teus cartões têm imagem, um item novo não a vai ter. Na função `criarCartao`, substitui as linhas que criam a imagem, desde o `const imagem` até ao `cartao.append(imagem);`, por estas:

   ```js
     // Um item acrescentado pelo formulário não tem imagem.
     if (item.imagem !== undefined) {
       const imagem = document.createElement("img");
       imagem.src = item.imagem;
       imagem.alt = "";
       imagem.width = 64;
       imagem.height = 64;
       cartao.append(imagem);
     }
   ```

5. A seguir à função `atualizar`, e antes do comentário `// Quando a página abre, desenha-se a coleção toda.`, acrescenta os elementos do formulário, a verificação do nome e a função do envio:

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

6. Guarda os três ficheiros e abre o `index.html` do site com duplo clique. O teu site não usa módulos, e por isso não precisa do servidor. Acrescenta um item com o valor 8. O que deves ver: o cartão novo no fim da lista, em destaque, e a frase da confirmação. O destaque vem de graça, porque o `criarCartao` decide o de cada cartão pelo valor dele.

7. Testa as regras, um caso de cada vez. Primeiro um nome só com espaços e depois o nome de um item que já existe. O que deves ver: as duas mensagens do script, por baixo do nome. Recarrega a página e escreve um nome novo com o valor 11: o browser avisa no valor. Uma descrição só com espaços ainda passa, porque não lhe deste nenhuma regra no script. Com um texto escrito na pesquisa, um item novo que o tenha no nome aparece logo na lista filtrada.

### Paragem 9

O teu site acrescenta itens à coleção por um formulário, com as regras do HTML, a verificação do nome e a pesquisa a continuar certa. A consola não mostra erros.

## Se alguma coisa falhar

1. O ficheiro está guardado, e a página foi recarregada depois disso?
2. Há algum erro a vermelho na consola? Carrega no nome do ficheiro, à direita da mensagem, para ires à linha do erro.
3. Nas fases 7 e 8, o endereço do browser começa por `http://127.0.0.1:8000`, e o terminal do servidor ainda está aberto?
4. Falta-te um gesto? O terminal está no [laboratório 01 do Git](../../02-git/laboratorios/01-guardar-versoes-com-o-git-laboratorio.md#fase-1-o-terminal-recebe-comandos), e o servidor local no [laboratório 05](05-acessibilidade-e-frameworks-de-css-laboratorio.md#fase-1-as-ferramentas-automáticas-só-ajudam).

### A página recarrega ao enviar, e o endereço acaba em ?

Falta o `evento.preventDefault();` na primeira linha da função `acrescentar`, ou a função não está ligada ao formulário. A linha certa é `formulario.addEventListener("submit", acrescentar);`.

### O total diz 407, ou outro número esquisito

Os votos entraram na lista como texto. Na função `acrescentar`, a linha certa é `votos: Number(campoVotos.value)`.

### Cannot use import statement outside a module

A linha do script no `index.html` não tem o `type="module"`. Escreve `<script type="module" src="quadro.js"></script>`.

### Failed to load resource, com o 404

Se o ficheiro for o `favicon.ico`, ignora: é o ícone do separador. Se for outro, o `import` aponta para um ficheiro com outro nome, ou sem o `.js`. Confirma que o ficheiro se chama `regras.js` e está na mesma pasta do `quadro.js`, e que o `import` diz `"./regras.js"`.

### A página fica sem cartões, e a consola fala de CORS policy

Abriste a página com duplo clique, e o browser não carrega módulos de uma página do disco. Liga o servidor, como na fase 7, e abre `http://127.0.0.1:8000`.

### Mudaste o regras.js, e a página continua igual

O browser usou a cópia antiga do `regras.js`, que tinha guardado. Pode acontecer com qualquer ficheiro que mudaste. Confirma que as ferramentas do programador estão abertas, com a caixa Disable cache do separador Network marcada, e recarrega a página.

### O servidor diz Address already in use

Outro programa já está a usar a porta 8000, talvez um servidor que ficou ligado noutro terminal. Liga este noutra porta, por exemplo `python -m http.server 8001 --bind 127.0.0.1`, e abre `http://127.0.0.1:8001`.

## Desafios

1. Os votos ganham uma regra que o HTML não sabe confirmar. Uma coisa nova não pode entrar com mais votos do que a mais votada do quadro. A mensagem aparece junto do campo dos votos, como a do nome.
2. O módulo `regras.js` passa a exportar também a lista dos tiers. As opções do `select` deixam de estar escritas no HTML: o script cria-as a partir dessa lista, com o `createElement`.

## Antes de terminares

- [ ] O formulário acrescenta uma coisa ao quadro sem recarregar a página, com os votos em número e o total certo.
- [ ] O browser recusa um campo vazio, a opção "Escolhe o tier" e os votos fora de 0 a 10.
- [ ] O script recusa um nome só com espaços e um nome repetido, com a mensagem junto do campo e o foco nele.
- [ ] A regra do nome está no `regras.js`, e a página funciona pelo servidor local, com o `type="module"`.
- [ ] O teu site acrescenta itens por um formulário, com a pesquisa a continuar certa.
- [ ] Nenhuma das duas páginas mostra erros na consola, além do 404 do `favicon.ico`.

![Rodapé](../../imagens/rodape.png)
