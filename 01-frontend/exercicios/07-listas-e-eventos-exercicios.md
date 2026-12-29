![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Listas e eventos

Nesta ficha, os clips de um canal vivem em listas, no script. Desenhas a parede dos clips, com pesquisa, e uma compilação de onde se tiram clips. Os exercícios 1 a 16 são obrigatórios. Trabalha numa cópia da pasta [falhei-outra-vez-com-listas](../../exemplos/frontend/falhei-outra-vez-com-listas/README.md), fora do teu site: cada página já está ligada ao seu script. Para rever: o [guia do tema](../07-listas-e-eventos.md) e o [laboratório](../laboratorios/07-listas-e-eventos-laboratorio.md).

## Só na consola

Estes seis exercícios fazem-se no `treino.js`, com o `treino.html` aberto. O que interessa aparece na consola.

### Exercício 1: Um clip, num objeto

Cria um objeto `clip`, com o título "Fiz panquecas sem receita" e 48 segundos. A consola mostra `Fiz panquecas sem receita (48 s)`, com os dois valores lidos do objeto.

Rever: [Um objeto junta os dados de uma coisa](../07-listas-e-eventos.md#um-objeto-junta-os-dados-de-uma-coisa).

### Exercício 2: Os clips, numa lista

Cria uma lista `clips`, com estes três clips, cada um com o título e os segundos:

| Título | Segundos |
| --- | ---: |
| Acabei o nível às escuras | 35 |
| Fiz panquecas sem receita | 48 |
| Aprendi a andar de skate num dia | 60 |

A consola mostra quantos clips há e o título do último. O último encontra-se pelo tamanho da lista, e não com um número escrito à mão. Depois, com uma instrução, junta à lista o clip "O meu gato jogou por mim e ganhou", com 22 segundos. Mostra outra vez as mesmas duas coisas.

| Quando | Quantos | O último |
| --- | ---: | --- |
| No início | 3 | Aprendi a andar de skate num dia |
| Depois do clip novo | 4 | O meu gato jogou por mim e ganhou |

Rever: [Uma lista guarda vários objetos](../07-listas-e-eventos.md#uma-lista-guarda-vários-objetos).

### Exercício 3: Um por um

Com a lista do exercício 2, já com quatro clips, a consola mostra uma linha por clip, com o título e os segundos, como `Acabei o nível às escuras (35 s)`.

Rever: [O `for...of` percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista).

### Exercício 4: O tempo todo a falhar

Escreve a função `somarSegundos(lista)`, que devolve a soma dos segundos de todos os clips da lista que recebe.

| Chamada | Devolve |
| --- | ---: |
| `somarSegundos(clips)` | 165 |
| `somarSegundos([])` | 0 |

Rever: [O `for...of` percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista).

### Exercício 5: Procurar um clip

Escreve a função `procurarClips(lista, texto)`. Devolve uma lista nova, com os clips que têm o texto no título, com maiúsculas ou sem elas. A lista que recebe não muda.

| Chamada | O tamanho da lista devolvida |
| --- | ---: |
| `procurarClips(clips, "gato")` | 1 |
| `procurarClips(clips, "GATO")` | 1 |
| `procurarClips(clips, "fiz")` | 1 |
| `procurarClips(clips, "ei")` | 2 |
| `procurarClips(clips, "xyz")` | 0 |
| `procurarClips(clips, "")` | 4 |

Rever: [Procurar um texto dentro de outro](../07-listas-e-eventos.md#procurar-um-texto-dentro-de-outro).

### Exercício 6: Menos um clip

Escreve a função `tirarClip(lista, titulo)`. Devolve uma lista nova, com todos os clips menos o que tem esse título. A lista que recebe não muda.

| Chamada, pela ordem | Dá |
| --- | ---: |
| `tirarClip(clips, "Acabei o nível às escuras").length` | 3 |
| `tirarClip(clips, "Um clip que não existe").length` | 4 |
| `clips.length` | 4 |

Rever: [Os dados mudam primeiro, e a página desenha-se a partir deles](../07-listas-e-eventos.md#os-dados-mudam-primeiro-e-a-página-desenha-se-a-partir-deles).

## A parede dos clips

Estes cinco exercícios fazem-se no `clips.js`, que já tem a lista dos seis clips, com o `index.html` aberto. Procura no HTML os `id` que vais usar.

### Exercício 7: O primeiro clip

Quando a página abre, a parede mostra o primeiro clip da lista. É um `li` com a miniatura e, por baixo, o título num `h2`. O `alt` da miniatura é o texto que ela tem desenhado, que também está no objeto.

Rever: [O `createElement` cria um elemento novo](../07-listas-e-eventos.md#o-createelement-cria-um-elemento-novo).

### Exercício 8: A parede inteira

Transforma o código do exercício 7 em duas funções. A `criarClip(clip)` devolve o `li` de um clip, e a `desenharClips(lista)` desenha na parede os clips da lista que recebe. Quando a página abre, aparecem os seis.

Confirma na consola:

| Chamada, pela ordem | A parede mostra |
| --- | --- |
| `desenharClips(clips)` | Os seis clips, sem repetidos |
| `desenharClips([clips[2]])` | Só o do gato |
| `desenharClips([])` | Nenhum |

Rever: [Uma função desenha a lista toda](../07-listas-e-eventos.md#uma-função-desenha-a-lista-toda).

### Exercício 9: O que procuras

Enquanto se escreve no campo, o parágrafo por baixo dele diz o que se está a procurar:

| O campo | O parágrafo |
| --- | --- |
| Vazio | Escreve uma palavra do título. |
| g | À procura de: g |
| gato | À procura de: gato |
| SEM | À procura de: SEM |

Depois de apagares o texto todo, volta a frase do campo vazio.

Rever: [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

### Exercício 10: A pesquisa

Enquanto se escreve no campo, a parede mostra só os clips que têm esse texto no título. Quando não há nenhum, aparece a frase que está escondida por baixo da parede. O parágrafo do exercício 9 continua a funcionar.

| O campo | A parede | A frase |
| --- | --- | --- |
| gato | O do gato | Escondida |
| fiz | O das panquecas | Escondida |
| SEM | O do telemóvel e o das panquecas | Escondida |
| zzz | Nenhum | À vista |
| Vazio | Os seis | Escondida |

Rever: [Procurar um texto dentro de outro](../07-listas-e-eventos.md#procurar-um-texto-dentro-de-outro) e [A lista vazia tem uma mensagem](../07-listas-e-eventos.md#a-lista-vazia-tem-uma-mensagem).

### Exercício 11: Ver depois

Cada clip da parede ganha um botão "Ver depois". Um clique muda o parágrafo por cima da parede para o título desse clip, como "Para veres depois: O meu gato jogou por mim e ganhou". Com a parede filtrada, o título continua a ser o do clip em que carregaste.

Rever: [O botão de cada cartão sabe qual é o seu](../07-listas-e-eventos.md#o-botão-de-cada-cartão-sabe-qual-é-o-seu).

## A compilação

Uma compilação junta vários clips num só vídeo. Estes exercícios fazem-se no `compilacao.js`, que já tem a lista dos cinco clips, com o `compilacao.html` aberto.

### Exercício 12: Os clips por ordem

Quando a página abre, a lista numerada mostra um item por clip. Cada um tem o título e os minutos entre parênteses, como "Acabei o nível às escuras (3 min)". Os clips de 5 minutos ou mais levam também a palavra "longo": "O meu gato jogou por mim e ganhou (5 min, longo)".

Testa também com um sexto clip, de 6 minutos, à tua escolha, no fim da lista. Aparece com a palavra "longo", sem mudares mais nada no script. Depois tira-o.

Rever: [Uma função desenha a lista toda](../07-listas-e-eventos.md#uma-função-desenha-a-lista-toda) e [Cada cartão pode ser diferente](../07-listas-e-eventos.md#cada-cartão-pode-ser-diferente).

### Exercício 13: A duração total

O parágrafo da duração mostra a soma dos minutos dos clips, calculada pelo script a partir da lista.

| A lista | O parágrafo |
| --- | --- |
| Os cinco clips | Duração total: 18 minutos |
| Sem o clip do gato | Duração total: 13 minutos |

Para testares o segundo caso, tira o objeto da lista, recarrega e volta a pô-lo.

Rever: [O `for...of` percorre a lista](../07-listas-e-eventos.md#o-forof-percorre-a-lista).

### Exercício 14: Só os clips curtos

Com a caixa "Mostrar só os clips curtos" marcada, a lista mostra só os clips de 3 minutos ou menos. A duração passa a ser a desses. Quando se desmarca, volta tudo.

| A caixa | Os clips | O parágrafo |
| --- | --- | --- |
| Desmarcada | Os cinco | Duração total: 18 minutos |
| Marcada | O do nível às escuras e o das panquecas | Duração total: 5 minutos |

Confirma que a caixa também se marca com a barra de espaços.

Rever: [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

### Exercício 15: Tirar um clip

**a)** Cada clip ganha um botão "Tirar", que o tira da compilação, e a duração acompanha. Com a caixa desmarcada, tirar o clip do gato deixa os outros quatro e "Duração total: 13 minutos".

**b)** Depois de tirar um clip, a lista continua a respeitar a caixa dos curtos. Quando não há clips para mostrar, aparece a frase "Não há clips para mostrar.". Depois de mudares o código, recarrega a página e tira outra vez o clip do gato. A partir daí, segue a tabela sem recarregar:

| O que fazes | Os clips | O parágrafo |
| --- | --- | --- |
| Marcas a caixa e tiras o do nível às escuras | O das panquecas | Duração total: 2 minutos |
| Desmarcas a caixa | O do telemóvel, o das panquecas e o do skate | Duração total: 10 minutos |
| Tiras os três | Nenhum, com a frase | Duração total: 0 minutos |

Rever: [Parte 4: Mudar os dados](../07-listas-e-eventos.md#parte-4-mudar-os-dados) e [A lista vazia tem uma mensagem](../07-listas-e-eventos.md#a-lista-vazia-tem-uma-mensagem).

<details>
<summary>Pista</summary>

Depois de tirar um clip, a página desenha-se outra vez. Pensa em quem decide o que se desenha nesse momento: o botão sabe que clip tirou, mas não sabe se a caixa está marcada.

</details>

### Exercício 16: Os três erros do colega

Um colega fez a página dos bastidores, o `erros.html`, com outros clips, e marcou os que são novos. O `erros.js` tem três erros de propósito.

A página devia mostrar os quatro clips, como "O gato desligou a luz, 3 minutos", e "Duração total: 13 minutos". Com a caixa marcada, só os dois clips novos, com 5 minutos. Com ela desmarcada, os quatro outra vez.

Encontra e corrige os três, um de cada vez, e deixa o resto do ficheiro como está. Depois, escreve três linhas sobre o erro que só se nota quando se desmarca a caixa. São o caso, a causa e o que mudaste, num comentário no fim do ficheiro.

Rever: [Um ponto de paragem faz o código parar a meio](../06-javascript-e-dom.md#um-ponto-de-paragem-faz-o-código-parar-a-meio) e [O objeto do evento diz o que aconteceu](../07-listas-e-eventos.md#o-objeto-do-evento-diz-o-que-aconteceu).

<details>
<summary>Pista</summary>

A consola não mostra nenhum dos três erros. Põe um ponto de paragem dentro do ciclo do `desenharBastidores` e outro na linha do `if` do `mudarFiltro`. Um `if` aceita como verdadeiro qualquer texto que não esteja vazio.

</details>

## Desafios

1. A compilação ganha um botão "Desfazer", por cima da lista, que volta a pôr no fim o último clip tirado. Sem nada para desfazer, o botão está desativado. Depois de desfazer, volta a ficar desativado, até se tirar outro clip.
2. Cada clip da compilação, menos o primeiro, ganha um botão "Subir", que o troca com o clip de cima. Com a caixa dos curtos marcada, a troca faz-se na mesma na compilação toda, e veem-se só os curtos, pela ordem nova. Se o clip de cima estiver escondido, não se nota nada até desmarcares a caixa.

## Critérios de conclusão

- O `treino.js` faz os exercícios 1 a 6, e a consola mostra os valores das tabelas.
- A parede desenha os seis clips a partir da lista, e a pesquisa passa nos casos da tabela. O botão "Ver depois" escreve o título do clip dele.
- A compilação passa nos casos dos exercícios 12 a 15, e no 12 também com um clip de 6 minutos. Os da tabela do 15 fazem-se por ordem, sem recarregar.
- No `erros.html`, a duração é 13 minutos, e a caixa marcada deixa só os dois clips novos. No fim do `erros.js` estão as três linhas sobre o erro da caixa.
- A pasta com a tua cópia do canal está entregue, da forma que o professor indicar.

![Rodapé](../../imagens/rodape.png)
