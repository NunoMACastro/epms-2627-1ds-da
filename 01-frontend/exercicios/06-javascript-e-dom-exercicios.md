![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: JavaScript e DOM

Nesta ficha, passas código de Python para JavaScript e pões a funcionar os botões de um canal de clips. Os exercícios 1 a 15 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-sem-javascript](../../exemplos/frontend/falhei-outra-vez-sem-javascript/README.md), fora do teu site, e põe as respostas escritas num `respostas.md` lá dentro. Para rever: o [guia do tema](../06-javascript-e-dom.md) e o [laboratório](../laboratorios/06-javascript-e-dom-laboratorio.md).

## Só na consola

Estes quatro exercícios fazem-se com o `treino.html`, uma página quase vazia. O que interessa aparece na consola.

### Exercício 1: Um script na página de treino

Liga o `treino.html` a um ficheiro novo, `treino.js`, na mesma pasta. Quando a página abre, a consola mostra `O treino.js está a correr.`.

Rever: [O script liga-se no head, com defer](../06-javascript-e-dom.md#o-script-liga-se-no-head-com-defer) e [A consola mostra as mensagens e os erros](../06-javascript-e-dom.md#a-consola-mostra-as-mensagens-e-os-erros).

### Exercício 2: O que a consola mostra

Sem correres este código, responde no `respostas.md`:

```js
const canal = "Falhei Outra Vez";
let falhas = 3;
console.log("3" + 4);
console.log(falhas + 4);
falhas = falhas + 1;
console.log(`${canal}: ${falhas} falhas hoje`);
console.log("4" === falhas);
canal = "Acertei à Primeira";
console.log("Fim");
```

**a)** O que aparece na consola, uma linha de cada vez?

**b)** Em que linha é que o script deixa de correr, e porquê?

Depois confirma: põe estas linhas no `treino.js`, no lugar das que lá estão.

Rever: [O const não muda, o let muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda) e [Os textos juntam-se com o acento grave](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

### Exercício 3: Uma decisão, de Python para JavaScript

Passa este código para JavaScript, no `treino.js`, já sem as linhas do exercício 2:

```python
minutos = 95
if minutos < 10:
    print("Caí logo do skate")
elif minutos < 60:
    print("Aguentei um bocado")
else:
    print("Recorde pessoal")
```

| `minutos` | A consola mostra |
| --- | --- |
| 5 | Caí logo do skate |
| 10 | Aguentei um bocado |
| 60 | Recorde pessoal |
| 95 | Recorde pessoal |

Rever: [O JavaScript usa chavetas e ponto e vírgula](../06-javascript-e-dom.md#o-javascript-usa-chavetas-e-ponto-e-vírgula).

### Exercício 4: Uma função, de Python para JavaScript

Um clip só vai para o canal se tiver 60 segundos, ou menos, e se tiver som. Passa esta função para JavaScript, com o nome `podePublicar`, e escreve o comentário dela, com os parâmetros e o que devolve:

```python
def pode_publicar(segundos, tem_som):
    """Diz se um clip pode ir para o canal: até 60 segundos e com som."""
    return segundos <= 60 and tem_som
```

| Chamada | Devolve |
| --- | --- |
| `podePublicar(45, true)` | `true` |
| `podePublicar(60, true)` | `true` |
| `podePublicar(61, true)` | `false` |
| `podePublicar(45, false)` | `false` |

Rever: [Uma função com nome guarda um bloco de código](../06-javascript-e-dom.md#uma-função-com-nome-guarda-um-bloco-de-código).

## Na página do canal

O `index.html` é a página do canal Falhei Outra Vez. Tem o HTML e o CSS, e nenhum botão funciona. O JavaScript dela vai todo para um ficheiro novo, `canal.js`. Os `id` de que precisas estão no HTML.

### Exercício 5: A saudação

Liga o `index.html` ao `canal.js` e guarda o teu nome numa constante. Quando a página abre, o parágrafo com o `id` `ola` passa a dizer "Olá, Rita. Hoje também vai correr mal.", com o nome tirado da constante.

Rever: [O `querySelector` encontra um elemento](../06-javascript-e-dom.md#o-queryselector-encontra-um-elemento) e [O `textContent` muda o texto](../06-javascript-e-dom.md#o-textcontent-muda-o-texto).

### Exercício 6: O título com o número de clips

Guarda o número de clips numa constante, `totalDeClips`. Quando a página abre, o título "Os clips" fica com o texto que já tem, seguido do número. O script não escreve outra vez as palavras do título: lê-as da página e junta-lhes o número.

| `totalDeClips` | O título |
| --- | --- |
| 6 | Os clips (6) |
| 7 | Os clips (7) |

No fim, deixa o 6.

Rever: [O `textContent` muda o texto](../06-javascript-e-dom.md#o-textcontent-muda-o-texto) e [Os textos juntam-se com o acento grave](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

### Exercício 7: O clip novo

O clip do computador acabou de sair. Quando a página abre, o script põe-lhe a classe `novo`, que já tem regras no `estilos.css`. O elemento tem o `id` `clip-computador`. A miniatura fica com a borda vermelha, e o título começa por "Novo:".

Rever: [O `classList` muda o aspeto, com as regras do CSS](../06-javascript-e-dom.md#o-classlist-muda-o-aspeto-com-as-regras-do-css).

### Exercício 8: Passou um dia

Os dias sem falhar começam em 4. Cada clique em "Passou um dia" soma 1 e mostra o número novo no quadro.

| Cliques | O quadro mostra |
| --- | --- |
| 0 | 4 |
| 1 | 5 |
| 3 | 7 |

Rever: [O `addEventListener` liga um clique a uma função](../06-javascript-e-dom.md#o-addeventlistener-liga-um-clique-a-uma-função) e [A função muda um `let` criado fora dela](../06-javascript-e-dom.md#a-função-muda-um-let-criado-fora-dela).

### Exercício 9: Falhei outra vez

Um clique em "Falhei outra vez" põe os dias a 0. O recorde começa em 6. Se os dias antes de falhar eram mais do que o recorde, esse número passa a ser o recorde, e o parágrafo diz `Recorde novo: 7 dias`. Se não eram, o recorde fica igual, e o parágrafo diz `Recorde: 6 dias`.

Em cada caso, começa com a página acabada de abrir:

| O que fazes | Os dias, antes de falhar | O quadro, no fim | O parágrafo, no fim |
| --- | --- | --- | --- |
| 1 dia e falhar | 5 | 0 | Recorde: 6 dias |
| 2 dias e falhar | 6 | 0 | Recorde: 6 dias |
| 3 dias e falhar | 7 | 0 | Recorde novo: 7 dias |
| 3 dias, falhar e falhar outra vez | 7 e depois 0 | 0 | Recorde: 7 dias |

Rever: [A função muda um `let` criado fora dela](../06-javascript-e-dom.md#a-função-muda-um-let-criado-fora-dela).

<details>
<summary>Pista</summary>

A ordem das linhas conta. Quando comparas os dias com o recorde, os dias ainda têm de lá estar.

</details>

### Exercício 10: O final do clip

O botão "Mostrar o final", no clip do gato, mostra o parágrafo que está escondido por baixo dele. No mesmo clique, o botão passa a dizer "Já viste" e fica desativado, porque um final não se desvê.

Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe) e [Um botão desativado não responde](../06-javascript-e-dom.md#um-botão-desativado-não-responde).

### Exercício 11: As regras da chamada

Na caixa do direto, o botão "Regras da chamada" mostra a lista de regras que está escondida por baixo dele. Outro clique volta a escondê-la. O texto do botão não muda.

Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe).

### Exercício 12: Seguir

Quem segue o canal vê uma frase secreta, que está escondida por baixo do botão "Seguir". Um clique mostra-a, e o botão passa a dizer quantas pessoas já seguem, com o número tirado de uma constante com o valor 1240. Outro clique deixa de seguir.

| Clique | A frase secreta | O botão diz |
| --- | --- | --- |
| A página abre | Escondida | Seguir |
| 1.º | À vista | A seguir, com mais 1240 |
| 2.º | Escondida | Seguir |

Confirma que o botão funciona com Enter e com a barra de espaços.

Rever: [Mostrar e esconder é pôr e tirar uma classe](../06-javascript-e-dom.md#mostrar-e-esconder-é-pôr-e-tirar-uma-classe).

### Exercício 13: A chamada do direto

Nos diretos, quem quer falhar com o canal entra numa chamada de vídeo com 5 lugares, guardados na constante `lugaresNaChamada`. Quando a página abre, o parágrafo da chamada mostra o total, tirado da constante. Cada clique em "Entrou mais um" conta mais uma pessoa e atualiza o parágrafo. Quando se ocupa o último lugar, o botão passa a dizer "Chamada cheia" e fica desativado.

| Cliques | O parágrafo | O botão |
| --- | --- | --- |
| 0 | Na chamada: 0 de 5 | Entrou mais um, ativo |
| 4 | Na chamada: 4 de 5 | Entrou mais um, ativo |
| 5 | Na chamada: 5 de 5 | Chamada cheia, desativado |

Testa também com a constante a 6: o parágrafo começa em "Na chamada: 0 de 6", e o botão só se desativa no sexto clique. Depois, volta a pôr 5.

Rever: [Um botão desativado não responde](../06-javascript-e-dom.md#um-botão-desativado-não-responde) e [O `const` não muda, o `let` muda](../06-javascript-e-dom.md#o-const-não-muda-o-let-muda).

### Exercício 14: Quanto falta para o direto

Guarda numa constante quantos minutos faltam para o direto. Quando a página abre, o parágrafo com o `id` `direto` muda conforme esse número. Com 10 minutos, ou menos, fica com a classe `quase`. Com mais de 10, fica sem ela. O texto também muda:

| Minutos | O texto | A classe `quase` |
| --- | --- | --- |
| 3 | Está quase: faltam 3 minutos. | Sim |
| 10 | Está quase: faltam 10 minutos. | Sim |
| 35 | Ainda dá para lanchar: faltam 35 minutos. | Não |

O texto vem de uma função tua, `textoDoDireto(minutos)`, que o devolve e não muda a página. Assim, podes testá-la na consola com os três valores. Para veres a classe, muda a constante e recarrega. No fim, deixa os 35 minutos.

Rever: [Uma condição decide se a página muda](../06-javascript-e-dom.md#uma-condição-decide-se-a-página-muda) e [Uma função com nome guarda um bloco de código](../06-javascript-e-dom.md#uma-função-com-nome-guarda-um-bloco-de-código).

### Exercício 15: Os três erros do colega

Um colega fez outra versão, só com o final do clip e com os dias, e a página não funciona como devia. Faz uma cópia do `index.html` com o nome `erros.html`. Na linha do `script` da cópia, troca `canal.js` por `erros.js`, para a página ter um só script. Cria o `erros.js` com este código, que tem três erros de propósito:

```js
// erros.js: a versão do colega, com três erros de propósito.
const finalDoClip = document.querySelector("#final");
const botaoFinal = document.querySelector("#botao-final");
const textoDias = document.querySelector("#dias");
const botaoDia = document.querySelector("#botao-dia");
let dias = textoDias.textContent;

/**
 * Mostra o final do clip do gato.
 */
function mostrarFinal() {
  finalDoClip.classList.remove(".escondido");
}

/**
 * Conta mais um dia sem falhar. Ao fim de uma semana, desativa o botão.
 */
function passarUmDia() {
  dias = dias + 1;
  textoDias.textContent = dias;

  if (dias = 7) {
    botaoDia.textContent = "Uma semana!";
    botaoDia.disabled = true;
  }
}

botaoFinal.addEventListener("click", mostrarFinal);
botaoDia.addEventListener("click", passarUmDia);
```

A página devia fazer isto. "Mostrar o final" mostra o parágrafo escondido. Cada clique em "Passou um dia" soma 1 aos dias, que começam em 4. Quando chegam a 7, o botão diz "Uma semana!" e fica desativado.

Corrige os três erros, um de cada vez, sem mudar o resto. Depois, escreve três linhas sobre o erro que põe um número errado no quadro: o caso, a causa e o que mudaste. Ficam num comentário, no fim do `erros.js`.

Rever: [O `classList` muda o aspeto, com as regras do CSS](../06-javascript-e-dom.md#o-classlist-muda-o-aspeto-com-as-regras-do-css) e [O JavaScript usa chavetas e ponto e vírgula](../06-javascript-e-dom.md#o-javascript-usa-chavetas-e-ponto-e-vírgula).

<details>
<summary>Pista</summary>

A consola não mostra nenhum dos três erros, porque o script corre até ao fim sem parar. No final do clip, vê no separador Elements que classes tem o parágrafo depois do clique. Nos dias, põe um [ponto de paragem](../06-javascript-e-dom.md#um-ponto-de-paragem-faz-o-código-parar-a-meio) dentro da função `passarUmDia` e segue o valor de `dias`. Se o valor aparecer entre aspas, revê [como se juntam os textos](../06-javascript-e-dom.md#os-textos-juntam-se-com-o-acento-grave).

</details>

## Desafios

1. Quando a chamada enche, aparece por baixo do botão a frase "Já não cabe ninguém. Vê a gravação.", que até aí está escondida.
2. Um botão "Pausa", na caixa do direto, esconde a lista dos clips e passa a dizer "Voltar". Durante a pausa, o "Entrou mais um" fica desativado. No fim da pausa, tudo volta ao que estava, mas o "Entrou mais um" continua desativado se a chamada já estiver cheia.

## Critérios de conclusão

- O `respostas.md` tem as duas respostas do exercício 2, e o `treino.js` tem a decisão e a função dos exercícios 3 e 4.
- O `canal.js` faz os exercícios 5 a 14, e a consola não mostra erros.
- Todos os casos das tabelas foram testados, também com a constante do exercício 13 a 6.
- No `erros.html`, o final do clip aparece, os dias vão de 4 a 7, e o botão fica desativado no fim. O `erros.js` acaba com as três linhas sobre um dos erros.
- Entregas a pasta com a tua cópia do canal, como o professor indicar.

![Rodapé](../../imagens/rodape.png)
