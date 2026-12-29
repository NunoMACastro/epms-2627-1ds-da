![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Formulários, validação e módulos

Nesta ficha, um canal de clips passa a receber ideias e inscrições. Escreves os formulários, confirmas o que lá se escreve e separas as regras em módulos. Os exercícios 1 a 15 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-com-formularios](../../exemplos/frontend/falhei-outra-vez-com-formularios/README.md), fora do teu site: cada página já está ligada ao seu script. Para rever: o [guia do tema](../08-formularios-validacao-e-modulos.md) e o [laboratório](../laboratorios/08-formularios-validacao-e-modulos-laboratorio.md).

## Só na consola

Estes dois exercícios fazem-se no `treino.js`, com o `treino.html` aberto.

### Exercício 1: Dois tempos que não somam

O que se escreve num campo chega ao script em texto. Escreve a função `somarMinutos(a, b)`, que recebe dois textos, como os que vêm de dois campos, e devolve a soma deles em número.

| Chamada | Devolve |
| --- | ---: |
| `somarMinutos("45", "15")` | 60 |
| `somarMinutos("2.5", "1")` | 3.5 |
| `somarMinutos("7", "")` | 7 |

Rever: [O que vem de um campo é sempre texto](../08-formularios-validacao-e-modulos.md#o-que-vem-de-um-campo-é-sempre-texto).

### Exercício 2: A ideia serve?

Escreve a função `verificarIdeia(ideia)`, que recebe uma ideia já sem os espaços das pontas. Devolve a mensagem de erro, ou um texto vazio quando a ideia serve.

| Chamada | Devolve |
| --- | --- |
| `verificarIdeia("   ".trim())` | `"Escreve uma ideia: só espaços não chegam."` |
| `verificarIdeia("Fritar gelo".trim())` | `""` |
| `verificarIdeia("  Fritar gelo  ".trim())` | `""` |

Rever: [O script recusa o que o HTML não vê](../08-formularios-validacao-e-modulos.md#o-script-recusa-o-que-o-html-não-vê).

## A caixa das ideias

Quem segue o canal sugere a próxima falha. Estes seis exercícios fazem-se no `ideias.html` e no `ideias.js`.

### Exercício 3: O formulário

No `ideias.html`, no lugar do comentário "O formulário entra aqui", escreve um formulário com o `id` `formulario-ideia`. Tem estes três campos, cada um com o seu rótulo, e o botão "Sugerir". Cada campo vai num `<p>`, com o rótulo antes.

| O rótulo | O campo | O `id` |
| --- | --- | --- |
| A tua ideia | Uma linha de texto | `ideia` |
| Onde | Uma lista para escolher: casa, rua ou escola. Abre em "Escolhe o sítio" | `onde` |
| Como vai correr mal | Um texto de várias linhas | `como` |

Confirma, por esta ordem:

- carregar em cada rótulo leva ao campo dele;
- com "Escolhe o sítio" à vista, `document.querySelector("#onde").value`, na consola, dá um texto vazio;
- um Enter no primeiro campo recarrega a página, e o endereço passa a acabar em `?`.

Rever: [O formulário junta os campos e o botão de enviar](../08-formularios-validacao-e-modulos.md#o-formulário-junta-os-campos-e-o-botão-de-enviar).

### Exercício 4: O envio

No `ideias.js`, trata o envio do formulário. A página deixa de recarregar, e a consola mostra a ideia e o sítio, como `Fritar gelo (casa)`. Testa com o botão e com o Enter, no campo da ideia. Antes, apaga o `?` que o exercício 3 deixou no fim do endereço: se ele voltar, a página recarregou.

Rever: [O `preventDefault` impede o envio de recarregar a página](../08-formularios-validacao-e-modulos.md#o-preventdefault-impede-o-envio-de-recarregar-a-página).

### Exercício 5: As ideias na página

Um envio guarda a ideia numa lista de objetos, no script, e a página mostra um item por ideia, por ordem de chegada. O formulário fica limpo. Por baixo do botão aparece "Ideia guardada. Boa sorte.", num elemento próprio para o resultado de uma ação.

| Envias | A lista na página |
| --- | --- |
| Fritar gelo, casa, "Salta tudo." | Fritar gelo (casa): Salta tudo. |
| Lavar o cão, rua, "Fujo eu." | O item de cima e, por baixo, Lavar o cão (rua): Fujo eu. |

Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista).

### Exercício 6: As regras no HTML

Só com atributos do HTML, os três campos passam a ser obrigatórios, e a ideia tem, no máximo, 40 caracteres.

| O que fazes | O que deves ver |
| --- | --- |
| Carregas em "Sugerir" com tudo vazio | O browser não envia e avisa na ideia |
| Escreves a ideia e deixas "Escolhe o sítio" | O browser avisa no sítio |
| Escreves uma ideia com mais de 40 caracteres | O 41.º já não entra |
| Escreves três espaços na ideia e preenches o resto | O browser envia, e aparece uma ideia sem texto |

O último caso resolve-se no exercício 7.

Rever: [O HTML recusa o que pode, com `required` e `maxlength`](../08-formularios-validacao-e-modulos.md#o-html-recusa-o-que-pode-com-required-e-maxlength).

### Exercício 7: A mensagem junto do campo

Copia para o `ideias.js` a função `verificarIdeia` do exercício 2 e usa-a no envio. Com uma ideia só com espaços, nada entra na lista, e a mensagem aparece por baixo do campo. O campo fica ligado à mensagem e marcado como errado, e recebe o foco. A confirmação da ideia anterior desaparece.

| Envias, pela ordem | O que deves ver |
| --- | --- |
| Três espaços, casa, "Salta tudo." | A mensagem, a borda vermelha e o foco na ideia. O sítio e o resto continuam preenchidos |
| Fritar gelo, casa, "Salta tudo." | A ideia na lista, sem mensagem e sem borda vermelha |

O `estilos.css` já tem as regras da classe `erro` e do campo marcado.

Rever: [A mensagem fica junto do campo](../08-formularios-validacao-e-modulos.md#a-mensagem-fica-junto-do-campo).

### Exercício 8: A regra num módulo

A função `verificarIdeia` sai do `ideias.js` e passa para um ficheiro novo, o `regras-ideias.js`. O `ideias.js` importa-a, e a página liga-se a ele como módulo.

Liga o servidor local na pasta do canal e abre `http://127.0.0.1:8000/ideias.html`, com as ferramentas do programador abertas e a caixa Disable cache marcada. Os casos do exercício 7 dão o mesmo que antes.

Rever: [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam) e [Um módulo só abre por um servidor](../08-formularios-validacao-e-modulos.md#um-módulo-só-abre-por-um-servidor).

## A inscrição no direto

Quem quer falhar em direto inscreve-se. Há cinco lugares na cozinha e uma só câmara. Estes exercícios fazem-se no `inscricoes.html`, que já tem o princípio do formulário, e no `inscricoes.js`.

### Exercício 9: Os campos que faltam

O formulário da inscrição só tem o nome e o botão. No lugar do comentário "Os outros campos entram aqui", escreve os dois campos que faltam, cada um no seu `<p>`, com o rótulo antes:

| O rótulo | O campo | O `id` |
| --- | --- | --- |
| O que vais fazer | Uma lista para escolher: cozinhar, provar, filmar ou limpar. Abre em "Escolhe uma tarefa" | `tarefa` |
| A tua idade | Um número | `idade` |

Carregar em cada rótulo leva ao campo dele.

Rever: [O formulário junta os campos e o botão de enviar](../08-formularios-validacao-e-modulos.md#o-formulário-junta-os-campos-e-o-botão-de-enviar).

### Exercício 10: As regras da inscrição

Só com atributos do HTML:

- o nome é obrigatório e tem, no máximo, 40 caracteres;
- a tarefa é obrigatória, e "Escolhe uma tarefa" não conta como escolha;
- a idade é obrigatória, de 12 a 18 anos.

| O que fazes | O que deves ver |
| --- | --- |
| Carregas em "Inscrever" com tudo vazio | O browser não envia e avisa no nome |
| Escreves o nome e deixas "Escolhe uma tarefa" | O browser avisa na tarefa |
| Escolhes a tarefa e escreves 11 na idade, e depois 19 | O browser avisa na idade |
| Escreves Rita, escolhes cozinhar e escreves 12 | O browser envia: a página recarrega, e o endereço acaba em `?` |

Experimenta também a idade 18, que o browser aceita.

Rever: [O HTML recusa o que pode, com `required` e `maxlength`](../08-formularios-validacao-e-modulos.md#o-html-recusa-o-que-pode-com-required-e-maxlength).

<details>
<summary>Pista</summary>

Se o browser aceitar o "Escolhe uma tarefa", vê o que um script leria nesse campo. Com essa opção escolhida, escreve na consola `document.querySelector("#tarefa").value`.

</details>

### Exercício 11: Os inscritos e a idade média

Com tudo certo, a pessoa entra no fim da lista, como "Rita, cozinhar, 15 anos", e o formulário fica limpo. Por baixo do botão aparece "Rita vai falhar em direto.". O parágrafo por cima da lista diz quantos são os inscritos e a idade média deles, calculada pelo script.

| Inscreves | O parágrafo |
| --- | --- |
| Ninguém, ao abrir a página | Ainda não há inscritos. |
| Rita, cozinhar, 15 | Inscritos: 1 de 5. Idade média: 15 anos. |
| Tomás, filmar, 13 | Inscritos: 2 de 5. Idade média: 14 anos. |
| Inês, provar, 17 | Inscritos: 3 de 5. Idade média: 15 anos. |

Com outras idades, a média pode ter casas decimais, como 14.25, e está certo. Inscreve também uma pessoa com o nome `<b>Rui</b>`: aparece na lista tal e qual, com os sinais, e não a negrito.

Rever: [Um envio certo acrescenta um objeto à lista](../08-formularios-validacao-e-modulos.md#um-envio-certo-acrescenta-um-objeto-à-lista) e [O que vem de um campo é sempre texto](../08-formularios-validacao-e-modulos.md#o-que-vem-de-um-campo-é-sempre-texto).

<details>
<summary>Pista</summary>

A média é a soma das idades a dividir pelo número de inscritos. A soma pode fazer-se no mesmo ciclo que desenha a lista, como a duração da compilação, na ficha 07.

</details>

### Exercício 12: As mensagens junto dos campos

O script passa a confirmar duas regras que o HTML não vê. O nome não pode ter só espaços, nem repetir o de um inscrito, com maiúsculas ou sem elas. E só uma pessoa pode filmar, porque há uma só câmara. Cada regra fica numa função, que recebe o que se escreveu e a lista dos inscritos. Devolve a mensagem de erro, ou `""` quando está tudo certo. O nome já tem o sítio da mensagem no HTML. O da tarefa escreves tu.

Para testar, recarrega e inscreve outra vez a Rita, cozinhar, 15, e o Tomás, filmar, 13. Depois, sem recarregar:

| Escreves e escolhes | O que deves ver |
| --- | --- |
| Três espaços no nome, provar, 16 | Por baixo do nome: "Escreve o teu nome: só espaços não chegam." |
| rita, provar, 16 | Por baixo do nome: "Esse nome já está na lista." |
| RITA, com dois espaços antes e dois depois, provar, 16 | Por baixo do nome: "Esse nome já está na lista." |
| Inês, filmar, 17 | Por baixo da tarefa: "A câmara já tem dono: escolhe outra tarefa." |
| tomás, filmar, 17 | As duas mensagens, e o foco no nome |
| Inês, cozinhar, 17 | Nenhuma mensagem: a Inês entra na lista |

Com uma mensagem, ninguém entra na lista. O campo com erro fica com a borda vermelha e recebe o foco, e o que estava escrito fica nos campos. A confirmação da inscrição anterior também desaparece. Depois de uma inscrição certa, as mensagens e as bordas de erro desaparecem.

Rever: [O script recusa o que o HTML não vê](../08-formularios-validacao-e-modulos.md#o-script-recusa-o-que-o-html-não-vê) e [A mensagem fica junto do campo](../08-formularios-validacao-e-modulos.md#a-mensagem-fica-junto-do-campo).

<details>
<summary>Pista</summary>

Experimenta cada função na consola antes de a ligares ao formulário. Chama-a com a lista dos inscritos e também com uma lista vazia, `[]`.

</details>

### Exercício 13: Os lugares acabam

Há cinco lugares. Quando o último fica ocupado, o botão "Inscrever" fica desativado, e o parágrafo acaba com "Já não cabe ninguém.". Para não preencheres o formulário cinco vezes, o número de lugares fica num só sítio do script. Testa com 3, mudando só esse sítio, e no fim volta a pôr 5.

Com 3 lugares, e as inscrições da Rita, cozinhar, 15, do Tomás, filmar, 13, e da Inês, provar, 17:

| Inscritos | O parágrafo | O botão |
| --- | --- | --- |
| A Rita e o Tomás | Inscritos: 2 de 3. Idade média: 14 anos. | Ativo |
| A Rita, o Tomás e a Inês | Inscritos: 3 de 3. Idade média: 15 anos. Já não cabe ninguém. | Desativado |

Com o botão desativado, o Enter no campo do nome também já não inscreve ninguém.

Rever: [Um botão desativado não responde](../06-javascript-e-dom.md#um-botão-desativado-não-responde).

### Exercício 14: As regras da inscrição num módulo

O número de lugares e as duas funções do exercício 12 passam para um módulo, o `regras-inscricoes.js`. O que mexe na página fica no `inscricoes.js`.

Abre a página pelo servidor local. Os casos dos exercícios 11 a 13 dão o mesmo que antes. Muda o número de lugares para 3, só no módulo: a primeira inscrição diz "Inscritos: 1 de 3.", e as inscrições fecham à terceira. No fim, volta a pôr 5.

Rever: [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam).

<details>
<summary>Pista</summary>

Se, ao inscrever, a consola disser que um nome "is not defined", vê em que ficheiro está a linha do erro. Esse ficheiro só conhece os seus nomes e os que importa.

</details>

### Exercício 15: Os três erros do colega

Um colega fez a página do direto das panquecas, o `colega.html`, com o `colega.js` e o `regras-colega.js`. Os dois scripts têm, ao todo, três erros de propósito. Abre a página pelo servidor local.

A página devia mostrar os quatro inscritos, com "(traz um adulto)" na Leonor, e "Lugares livres: 2.". Uma inscrição nova de 12 anos também leva "(traz um adulto)". Com os seis lugares ocupados, o parágrafo diz "Lugares livres: 0.", e o botão fica desativado.

Encontra e corrige os três, um de cada vez, e deixa o resto como está. Depois, escreve três linhas sobre o erro da pessoa de 12 anos que se inscreve e aparece sem o adulto. São o caso, a causa e o que mudaste, num comentário no fim do `colega.js`.

Rever: [Um ponto de paragem faz o código parar a meio](../06-javascript-e-dom.md#um-ponto-de-paragem-faz-o-código-parar-a-meio) e [Um módulo exporta o que outros ficheiros importam](../08-formularios-validacao-e-modulos.md#um-módulo-exporta-o-que-outros-ficheiros-importam).

<details>
<summary>Pista</summary>

Só um dos erros aparece na consola, e esse impede o resto do script de correr: lê a mensagem até ao fim. Para os outros dois, reproduz cada caso que falha, com um ponto de paragem dentro do `desenharInscritos`.

</details>

## Desafios

1. Cada inscrito no direto ganha um botão "Desistir", que o tira da lista. A idade média acompanha, e um lugar que fica livre volta a ativar o botão "Inscrever". Sem inscritos, o parágrafo volta a dizer "Ainda não há inscritos.".
2. Com os lugares todos ocupados, o botão "Inscrever" não fica desativado: passa a dizer "Entrar na lista de espera". Quem se inscreve a seguir vai para uma segunda lista, por baixo, com o título "A lista de espera". O mesmo nome não se repete em nenhuma das listas, nem de uma para a outra. Na lista de espera, a regra da câmara não conta.

## Critérios de conclusão

- O `treino.js` tem as duas funções, que dão os valores das tabelas.
- A caixa das ideias tem o formulário, com um rótulo em cada campo, e a mensagem junto da ideia. A regra está no `regras-ideias.js`.
- A inscrição tem os três campos, cada um com o seu rótulo.
- O browser recusa o que o exercício 10 manda recusar, e os casos dos exercícios 11 a 13 passam. Com 3 lugares, mudados só no módulo, as inscrições fecham à terceira.
- A página do colega põe o adulto em todas as pessoas de 12 anos e fecha com os seis lugares ocupados. O `colega.js` tem no fim as três linhas.
- Todas as páginas funcionam pelo servidor local, e a consola não mostra erros, além do 404 do `favicon.ico`.
- A tua cópia da pasta do canal está pronta a entregar, como o professor combinar.

![Rodapé](../../imagens/rodape.png)
