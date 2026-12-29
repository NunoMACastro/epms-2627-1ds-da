![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Guardar versões com o Git

Nesta ficha, pões o site de um canal de clips no Git e resolves os enganos que aparecem pelo caminho. Os exercícios 1 a 18 são obrigatórios. Trabalha numa pasta `ficha-git`, fora do teu site: lá dentro ficam o repositório de treino e, ao lado dele, um `respostas.md`. Para rever: o [guia do tema](../01-guardar-versoes-com-o-git.md) e o [laboratório](../laboratorios/01-guardar-versoes-com-o-git-laboratorio.md).

## O cenário

O Falhei Outra Vez é um canal inventado, da Bia e do Dinis, com clips de coisas que correm mal. O site tem três páginas: os clips, os diretos e os recordes. Nenhuma está no Git, e a Bia já perdeu uma versão boa.

O repositório de treino é uma cópia da pasta [falhei-outra-vez-sem-css](../../exemplos/frontend/falhei-outra-vez-sem-css/README.md), com o nome `canal`:

```text
ficha-git/
├── canal/
│   ├── imagens/
│   ├── README.md
│   ├── diretos.html
│   ├── index.html
│   ├── recordes.css
│   └── recordes.html
└── respostas.md
```

No VS Code, abre a pasta `canal`, e não a `ficha-git`, porque é na `canal` que o Git vai trabalhar. O `respostas.md` abre-se com Open File..., no menu File.

## Perceber o Git

### Exercício 1: Git, GitHub ou cópia de segurança

Para cada situação, diz se é o Git, o GitHub ou uma cópia de segurança, e justifica numa frase.

**a)** A Bia copia a pasta do site para uma pen, antes das férias.

**b)** Na pasta do site, no computador dele, o Dinis vê quem mudou a hora do direto na semana passada, e quando.

**c)** A Rita abre no browser a página de um projeto de outra pessoa e descarrega-o em ZIP.

**d)** No comboio, sem Internet, a Bia guarda uma versão da página dos recordes, com a mensagem "Acrescenta o recorde do grito".

Rever: [Guardar cópias não chega](../01-guardar-versoes-com-o-git.md#guardar-cópias-não-chega) e [O Git e o GitHub não são a mesma coisa](../01-guardar-versoes-com-o-git.md#o-git-e-o-github-não-são-a-mesma-coisa).

### Exercício 2: Ler o git status

Esta é a resposta do `git status` no computador do Dinis, a meio de uma tarde:

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   diretos.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   index.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	convidados.html
```

**a)** Em que zona está a alteração de cada um dos três ficheiros?

**b)** Se ele fizer agora um commit, que ficheiros entram?

**c)** Escreve o comando que junta ao próximo commit a página dos convidados, sem o `index.html`.

Rever: [O comando git status diz em que zona está cada ficheiro](../01-guardar-versoes-com-o-git.md#o-comando-git-status-diz-em-que-zona-está-cada-ficheiro).

## Criar o repositório

### Exercício 3: O canal ganha memória

Transforma a pasta `canal` num repositório, com o histórico chamado `main`. Os commits são assinados por Bia Exemplo, com o email `bia.exemplo@example.com`, e só nesta pasta. Cola no `respostas.md` os comandos que usaste e a resposta do último, que mostra o nome guardado.

Rever: [Um repositório é uma pasta com memória](../01-guardar-versoes-com-o-git.md#um-repositório-é-uma-pasta-com-memória) e [A identidade do autor](../01-guardar-versoes-com-o-git.md#a-identidade-do-autor).

### Exercício 4: O que não entra

A Bia guarda na pasta do site um ficheiro `ideias.txt`, com ideias para clips que ainda são segredo. Cria-o, com uma linha qualquer. Faz com que o Git ignore esse ficheiro e os três do sistema operativo. No fim, o `git status` não mostra o `ideias.txt`, que continua na pasta.

Rever: [O .gitignore diz o que fica de fora](../01-guardar-versoes-com-o-git.md#o-gitignore-diz-o-que-fica-de-fora).

## Guardar versões

### Exercício 5: O primeiro commit

Faz o primeiro commit, só com o `.gitignore`, a página dos clips e a pasta `imagens`. A mensagem é tua. Depois do commit, o `git status` ainda mostra quatro ficheiros em `Untracked files`.

Rever: [O comando git add escolhe o que entra no commit](../01-guardar-versoes-com-o-git.md#o-comando-git-add-escolhe-o-que-entra-no-commit) e [Um commit guarda uma alteração com sentido](../01-guardar-versoes-com-o-git.md#um-commit-guarda-uma-alteração-com-sentido).

### Exercício 6: As outras páginas

Guarda a página dos diretos e a dos recordes. Decide em quantos commits, e que ficheiros vão em cada um. No fim, só o `README.md` fica por guardar. Cola no `respostas.md` o `git log --oneline` e justifica a divisão numa frase.

Rever: [Um commit guarda uma alteração com sentido](../01-guardar-versoes-com-o-git.md#um-commit-guarda-uma-alteração-com-sentido) e [O comando git log mostra o histórico](../01-guardar-versoes-com-o-git.md#o-comando-git-log-mostra-o-histórico).

### Exercício 7: Mensagens de commit

Para cada alteração, escreve a mensagem do commit no `respostas.md`. Se achares que devia ser dividida, escreve uma mensagem para cada commit e diz porquê.

**a)** Trocaste a miniatura do clip das panquecas por uma mais recente.

**b)** Nas três páginas, corrigiste "diretos" onde estava "directos".

**c)** Na página dos clips, tiraste um clip repetido e, já que lá estavas, acrescentaste ao rodapé o ano em que o canal começou.

**d)** O Dinis fez um commit com a mensagem "update". Diz o que falta a esta mensagem.

Rever: [Um commit guarda uma alteração com sentido](../01-guardar-versoes-com-o-git.md#um-commit-guarda-uma-alteração-com-sentido).

## Ver o que mudou

### Exercício 8: O direto mudou de hora

O direto do sushi passa das 18h para as 19h. Muda a hora em `diretos.html` e guarda o ficheiro, sem fazeres o `git add`. Cola no `respostas.md` as duas linhas do `git diff` que mostram a mudança, com os sinais.

Rever: [O comando git diff mostra o que mudou](../01-guardar-versoes-com-o-git.md#o-comando-git-diff-mostra-o-que-mudou).

### Exercício 9: Duas mudanças, dois commits

Sem fazeres ainda o commit da mudança da hora, muda também o recorde do grito, em `recordes.html`, para 13 segundos. As duas mudanças vão em commits separados. Antes do primeiro commit, corre os comandos que mostram o que vai entrar nele e o que fica de fora. Cola no `respostas.md` os comandos e o ficheiro que cada um mostrou.

Rever: [O comando git diff mostra o que mudou](../01-guardar-versoes-com-o-git.md#o-comando-git-diff-mostra-o-que-mudou).

### Exercício 10: O mesmo ficheiro, duas vezes

Em `index.html`, muda o título "Os clips" para "Os clips que correram mal", e faz o `git add`. Depois, muda o título "Antes de comentares" para "Antes de escreveres". Guarda o ficheiro e corre o `git status`.

**a)** Porque é que o `index.html` aparece em dois grupos?

**b)** Faz um commit sem mais nenhum `git add`. Que título ficou guardado? Como o confirmas, sem olhares para o ficheiro?

**c)** Guarda o outro título noutro commit.

Rever: [O comando git add escolhe o que entra no commit](../01-guardar-versoes-com-o-git.md#o-comando-git-add-escolhe-o-que-entra-no-commit).

### Exercício 11: Ler um git diff

No computador do Dinis, o `git diff` responde isto:

```text
diff --git a/recordes.html b/recordes.html
index 68e21ac..f59f7bd 100644
--- a/recordes.html
+++ b/recordes.html
@@ -15,8 +15,9 @@
       <ul class="recordes">
         <li>Mais quedas de skate num só clip: 14.</li>
         <li class="batido">Mais tempo sem telemóvel: 3 horas.</li>
-        <li>Panquecas coladas no teto: 2.</li>
+        <li>Panquecas coladas no teto: 3.</li>
         <li class="batido">Grito mais comprido: 11 segundos.</li>
+        <li>Mais vezes a dizer que é a última: 27.</li>
       </ul>
       <p><a href="index.html">Voltar aos clips</a></p>
     </main>
```

**a)** Quantas linhas foram apagadas, e quantas foram acrescentadas?

**b)** Diz por palavras tuas as duas coisas que mudaram na página.

**c)** Esta alteração já está na área de preparação? Como o sabes?

Rever: [O comando git diff mostra o que mudou](../01-guardar-versoes-com-o-git.md#o-comando-git-diff-mostra-o-que-mudou).

## Desfazer

### Exercício 12: Ainda não

Muda uma frase em `recordes.html` e faz o `git add`. Afinal, a mudança está boa, mas só a queres no commit de amanhã. Tira-a da área de preparação, sem a perder. No fim, o `git status` mostra o ficheiro em `Changes not staged for commit`.

Rever: [Desfazer antes do commit](../01-guardar-versoes-com-o-git.md#desfazer-antes-do-commit).

### Exercício 13: Metade da página

Afinal, a mudança do exercício 12 também não era boa. E entretanto apagaste sem querer metade do `recordes.html`, e guardaste. Põe a página como estava no último commit. Cola no `respostas.md` o que correste antes de deitares a alteração fora, e diz porque o correste.

Rever: [Desfazer antes do commit](../01-guardar-versoes-com-o-git.md#desfazer-antes-do-commit).

### Exercício 14: Só o estrago

Em `diretos.html`, muda o direto da tenda de domingo para segunda. Está certo, e fazes o `git add`. A seguir, apagas sem querer a lista dos diretos toda, e guardas. Recupera a lista sem perderes a segunda-feira. Depois, guarda a mudança num commit. No `respostas.md`, escreve o comando que recuperou a lista, e o que tinha acontecido se tivesses corrido primeiro o outro `git restore`.

Rever: [Desfazer antes do commit](../01-guardar-versoes-com-o-git.md#desfazer-antes-do-commit).

<details>
<summary>Pista</summary>

Onde está, neste momento, a versão que tem a segunda-feira e a lista?

</details>

## No VS Code

### Exercício 15: O README, com o rato

Guarda o `README.md` num commit, só com o painel Source Control. No fim, o `git status` diz `nothing to commit, working tree clean`.

Rever: [O painel Source Control](../01-guardar-versoes-com-o-git.md#o-painel-source-control).

### Exercício 16: Uma página nova e uma mudança

Cria uma página `sobre.html`, com o esqueleto e um título, e muda uma frase do rodapé do `index.html`. Só com o painel, guarda a página nova num commit e deita fora a mudança do rodapé. No `respostas.md`, diz que letra tinha cada ficheiro no painel, e porque é que não podias deitar fora os dois com o mesmo botão. Cola também o histórico do canal, com um commit por linha.

Rever: [O painel Source Control](../01-guardar-versoes-com-o-git.md#o-painel-source-control).

## Enganos que não dão erro

### Exercício 17: O ficheiro que entrou cedo demais

Um colega fez o primeiro commit do site sem `.gitignore`, e o `desktop.ini` entrou no histórico. Repete o engano numa pasta nova, `engano`, ao lado da `canal`:

1. um repositório de treino, com o autor que quiseres, inventado;
2. um `index.html` e um `desktop.ini`, com uma linha qualquer em cada um, no mesmo commit;
3. só depois, um `.gitignore` com o `desktop.ini` lá escrito;
4. uma mudança na linha do `desktop.ini`.

Agora o Git ignora o `desktop.ini`? Mostra-o com a resposta do `git status`, explica porquê e diz quando é que o colega devia ter criado o `.gitignore`.

Rever: [O .gitignore diz o que fica de fora](../01-guardar-versoes-com-o-git.md#o-gitignore-diz-o-que-fica-de-fora).

### Exercício 18: O commit que levou a mais

A Bia queria guardar só a mudança da hora de um direto. Este é o terminal dela. Não apareceu nenhum erro, mas o commit não ficou como ela queria:

```text
PS C:\Users\bia\Documents\canal> git add diretos.html
PS C:\Users\bia\Documents\canal> git commit -m "Muda a hora do direto do sushi"
[main 042e2e3] Muda a hora do direto do sushi
 2 files changed, 2 insertions(+), 2 deletions(-)
PS C:\Users\bia\Documents\canal> git status
On branch main
nothing to commit, working tree clean
```

No `respostas.md`, escreve três linhas:

```text
Caso: o que o commit devia ter e o que tem.
Causa: porque é que isso aconteceu.
Mudava: os comandos que a Bia devia ter corrido antes do commit, um para ver o engano e outro para o desfazer.
```

Depois, na pasta `engano`, muda o `index.html` e junta-o à área de preparação, com o `.gitignore`. Com os dois comandos que escreveste, faz um commit que leve só o `index.html`. Cola a resposta do commit no `respostas.md`.

Rever: [A pasta de trabalho, a área de preparação e o histórico](../01-guardar-versoes-com-o-git.md#a-pasta-de-trabalho-a-área-de-preparação-e-o-histórico).

<details>
<summary>Pista</summary>

Compara o número de ficheiros da resposta do commit com o que ela juntou nesse dia.

</details>

## Desafios

1. Na pasta `engano`, faz com que o Git deixe de seguir o `desktop.ini`, sem o apagares da pasta. Pista: antes do primeiro commit, o `git status` sugere um comando que tira ficheiros da área de preparação. Experimenta-o agora.
2. No repositório `canal`, descobre em que commit entrou a hora 19h, sem abrires nenhuma página. Pista: o `git log` aceita a opção `-p`, que mostra o `git diff` de cada commit, e o nome de um ficheiro no fim.

## Critérios de conclusão

- O `respostas.md` tem as respostas de todos os exercícios, menos o 4, o 5, o 12 e o 15, que se veem no repositório `canal`.
- O repositório `canal` tem um histórico em que cada commit leva uma só alteração, com mensagens que dizem o que mudou.
- O `git status` diz `nothing to commit, working tree clean`, e o `ideias.txt` nunca entrou num commit.
- Nenhum commit tem o teu email verdadeiro.
- Entregaste a pasta `ficha-git`, como o professor indicou.

![Rodapé](../../imagens/rodape.png)
