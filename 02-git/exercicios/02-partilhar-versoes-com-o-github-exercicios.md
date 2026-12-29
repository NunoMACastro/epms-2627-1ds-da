![Cabeçalho](../../imagens/cabecalho.png)

# Ficha de exercícios: Partilhar versões com o GitHub

Nesta ficha, três pessoas trabalham no mesmo site, e tu fazes o papel das três. Os exercícios 1 a 20 são obrigatórios, e só os quatro últimos falam do GitHub verdadeiro. Trabalha numa pasta `ficha-github`, fora do teu site, com um `respostas.md` lá dentro. Para rever: o [guia do tema](../02-partilhar-versoes-com-o-github.md) e o [laboratório](../laboratorios/02-partilhar-versoes-com-o-github-laboratorio.md).

## O cenário

No Falhei Outra Vez, o canal inventado dos clips que correm mal, já não há uma pessoa só a mexer no site. A Bia e o Dinis mudam-no, cada um no seu computador, e a Rita entra a meio. Cada computador é uma pasta, e outra pasta faz de GitHub. No fim, tens isto:

```text
ficha-github/
├── canal-bia/              o computador da Bia
├── canal-dinis/            o computador do Dinis
├── canal-rita/             o computador da Rita
├── canal-no-github.git/    a pasta que faz de GitHub, já com o nome do exercício 15
└── respostas.md
```

A `canal-bia` é uma cópia da pasta [falhei-outra-vez-sem-css](../../exemplos/frontend/falhei-outra-vez-sem-css/README.md). As outras nascem nos exercícios. Abre cada computador numa janela do VS Code e, antes de cada comando, confirma na linha do terminal em qual estás.

## Perceber o remoto

### Exercício 1: Que comando usar

Para cada situação, escreve o comando, ou os comandos, e justifica numa frase.

**a)** A Bia tem um computador novo e quer lá o site, com o histórico inteiro.

**b)** O Dinis fez dois commits, e a Bia precisa deles.

**c)** A Bia quer saber se há commits novos no remoto, sem mexer ainda nos ficheiros dela.

**d)** Viu o que veio na alínea c), e quer os ficheiros dela iguais aos do remoto.

Rever: [Clonar copia um repositório inteiro](../02-partilhar-versoes-com-o-github.md#clonar-copia-um-repositório-inteiro) e [Parte 2: Enviar e receber commits](../02-partilhar-versoes-com-o-github.md#parte-2-enviar-e-receber-commits).

### Exercício 2: Ler o git status com um remoto

Estas são três respostas do `git status` no computador do Dinis, em três dias diferentes:

A:

```text
On branch main
Your branch is ahead of 'origin/main' by 2 commits.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
```

B:

```text
On branch main
Your branch is behind 'origin/main' by 2 commits, and can be fast-forwarded.
  (use "git pull" to update your local branch)

nothing to commit, working tree clean
```

C:

```text
On branch main
Your branch and 'origin/main' have diverged,
and have 1 and 2 different commits each, respectively.
  (use "git pull" if you want to integrate the remote branch with yours)

nothing to commit, working tree clean
```

**a)** Para cada resposta, diz quantos commits tem cada lado que o outro não tem, e o que ele corre a seguir.

**b)** Num quarto dia, o `git status` diz `Your branch is up to date with 'origin/main'.`. Isso garante que ele tem tudo o que está no remoto? Explica porquê.

Rever: [Antes de começar, pull; no fim, push](../02-partilhar-versoes-com-o-github.md#antes-de-começar-pull-no-fim-push) e [O git fetch traz os commits sem mexer nos teus ficheiros](../02-partilhar-versoes-com-o-github.md#o-git-fetch-traz-os-commits-sem-mexer-nos-teus-ficheiros).

## Ligar, enviar e clonar

### Exercício 3: O canal tem um remoto

Põe a pasta `canal-bia` no Git, com um `.gitignore` e um commit com o site inteiro, assinado por Bia Exemplo, com o email `bia.exemplo@example.com`. Depois cria, dentro da `ficha-github`, um remoto de treino chamado `github-de-treino.git`, e liga-lhe o repositório da Bia. Cola no `respostas.md` a resposta do comando que mostra os remotos.

Rever: [Para treinar, uma pasta faz de GitHub](../02-partilhar-versoes-com-o-github.md#para-treinar-uma-pasta-faz-de-github), [O remoto tem um nome e um endereço](../02-partilhar-versoes-com-o-github.md#o-remoto-tem-um-nome-e-um-endereço) e [Exemplo guiado: o Sobrevive à Noite no Git](../01-guardar-versoes-com-o-git.md#exemplo-guiado-o-sobrevive-à-noite-no-git).

### Exercício 4: O primeiro envio

Envia o commit da Bia para o remoto. Cola no `respostas.md` o `git log --oneline` dela, e diz o que te garante, nessa linha, que o commit chegou ao remoto.

Rever: [O git push envia os commits](../02-partilhar-versoes-com-o-github.md#o-git-push-envia-os-commits).

### Exercício 5: O computador do Dinis

O Dinis quer uma cópia do site, na pasta `canal-dinis`. Cria-a a partir do remoto. Os commits dele são assinados por Dinis Exemplo, com o email `dinis.exemplo@example.com`.

No `respostas.md`, diz que commits já estavam no computador dele, quem os fez, e porque é que ele não precisou do `git remote add`.

Rever: [Clonar copia um repositório inteiro](../02-partilhar-versoes-com-o-github.md#clonar-copia-um-repositório-inteiro).

### Exercício 6: Dois commits, um envio

No computador do Dinis, o direto do sushi passa das 18h para as 19h. Na página dos recordes, entra um recorde novo, no fim da lista: "Mais vezes a dizer que é a última: 27." São dois commits, e um só envio.

Antes de enviares, confirma quantos commits vão sair. Cola no `respostas.md` a linha que o diz e a última linha da resposta do envio. Explica o que são os dois identificadores dessa linha.

Rever: [O git push envia os commits](../02-partilhar-versoes-com-o-github.md#o-git-push-envia-os-commits).

## Receber

### Exercício 7: O que mudou o Dinis?

A Bia quer saber o que o Dinis enviou, sem que nenhum ficheiro dela mude. Começa por correr o `git status` dela, e guarda a resposta. Depois descobre, no computador dela, quantos commits chegaram e que páginas mudam.

**a)** Escreve os comandos que usaste, por ordem.

**b)** O que dizia o `git status` do início, e o que diz agora? Porque mudou?

**c)** Abre o `diretos.html` da Bia. A que horas é o sushi? Porquê?

Rever: [O git fetch traz os commits sem mexer nos teus ficheiros](../02-partilhar-versoes-com-o-github.md#o-git-fetch-traz-os-commits-sem-mexer-nos-teus-ficheiros).

### Exercício 8: Agora sim

Junta os commits do Dinis aos ficheiros da Bia. No `respostas.md`, cola a palavra da resposta que diz que não foi preciso um commit de junção, e explica porque não foi.

Rever: [O git pull junta os commits do remoto aos teus](../02-partilhar-versoes-com-o-github.md#o-git-pull-junta-os-commits-do-remoto-aos-teus).

### Exercício 9: A Rita entra no canal

A Rita junta-se ao canal, na pasta `canal-rita`, como Rita Exemplo, com o email `rita.exemplo@example.com`. O primeiro trabalho dela é uma regra nova, na lista "Antes de comentares" do `index.html`: "Não contes o fim do clip." Envia-a.

Depois põe os outros dois computadores em dia. Na Bia, vê o que vem antes de o juntares. No Dinis, junta logo. No `respostas.md`, escreve os comandos de cada um.

Rever: [Clonar copia um repositório inteiro](../02-partilhar-versoes-com-o-github.md#clonar-copia-um-repositório-inteiro) e [O git pull junta os commits do remoto aos teus](../02-partilhar-versoes-com-o-github.md#o-git-pull-junta-os-commits-do-remoto-aos-teus).

## Envios recusados

### Exercício 10: Os dois ao mesmo tempo

Faz isto por esta ordem:

1. a Bia muda o direto da tenda de domingo para segunda, em `diretos.html`, e faz o commit, sem enviar;
2. o Dinis muda o título "Os clips" do `index.html` para "Os clips que correram mal", faz o commit e envia;
3. a Bia tenta enviar.

Resolve o que acontece, sem perder nenhum commit. Cola no `respostas.md` as quatro linhas mais recentes do `git log --oneline` da Bia. Diz qual é o commit de junção e que commits juntou.

Rever: [Antes de começar, pull; no fim, push](../02-partilhar-versoes-com-o-github.md#antes-de-começar-pull-no-fim-push).

### Exercício 11: A Rita não perguntou

A Rita não sabe de nada disto. No computador dela, sem o pores em dia, muda o recorde do grito para 13 segundos, em `recordes.html`, e faz o commit. Depois corre o `git fetch`.

**a)** Antes de correres o `git status`, prevê: quantos commits tem a Rita que o remoto não tem? E ao contrário? Confirma, e explica a diferença, se a houver.

**b)** Tenta enviar. O que está entre parênteses na recusa? Porque não é o mesmo que no exercício 10?

**c)** Resolve, e deixa os três computadores com o mesmo histórico.

**d)** Que passo da rotina faltou, e em que computador? No exercício 10 faltou o mesmo?

Rever: [Antes de começar, pull; no fim, push](../02-partilhar-versoes-com-o-github.md#antes-de-começar-pull-no-fim-push).

## Corrigir antes de enviar

### Exercício 12: A mensagem trocada

No computador do Dinis, o direto da franja passa das 16h para as 15h. Muda a hora e faz o commit com a mensagem "Muda a hora do direto do sushi", como se te enganasses no nome. Corrige a mensagem antes de enviares, e envia.

No `respostas.md`, cola a linha que te garantiu que ainda a podias corrigir, e o `git log --oneline -2` antes do envio.

Rever: [O git commit --amend substitui o último commit](../02-partilhar-versoes-com-o-github.md#o-git-commit---amend-substitui-o-último-commit).

### Exercício 13: O ficheiro que faltou

A Bia cria a página `convidados.html`, com o esqueleto e um título, e põe-na no menu do `index.html`, por agora só nesse. Começa pela rotina. Depois faz um commit que leve só o `index.html`, como quem se esquece da página nova.

**a)** Corrige o commit, para levar os dois ficheiros, e envia-o. O que diz a resposta que prova que os dois lá estão?

**b)** Se só desses pela falta depois do envio, o que fazias?

Rever: [O git commit --amend substitui o último commit](../02-partilhar-versoes-com-o-github.md#o-git-commit---amend-substitui-o-último-commit).

## No VS Code

### Exercício 14: Enviar e receber com o rato

Sem o terminal, só com o VS Code:

1. no computador do Dinis, recebe a página dos convidados;
2. muda o recorde das panquecas para 3, guarda-o num commit e envia-o;
3. no computador da Bia, recebe-o.

No `respostas.md`, diz que números e setas viste na barra do fundo do Dinis, antes e depois do envio.

Rever: [O painel Source Control com um remoto](../02-partilhar-versoes-com-o-github.md#o-painel-source-control-com-um-remoto).

## Enganos

### Exercício 15: O remoto mudou de nome

No GitHub, um repositório pode mudar de nome, e o endereço muda com ele. Repete isso aqui: muda o nome da pasta `github-de-treino.git` para `canal-no-github.git`. Depois corre o `git fetch` no computador da Bia.

Corrige o computador da Bia e o do Dinis, sem criares nem clonares nada. No fim, o `git fetch` não dá erro em nenhum. Cola no `respostas.md` a primeira linha do erro e o comando que o corrigiu.

Rever: [O remoto tem um nome e um endereço](../02-partilhar-versoes-com-o-github.md#o-remoto-tem-um-nome-e-um-endereço).

### Exercício 16: O recorde que não chegou

O Dinis diz que já enviou o recorde novo. A Bia diz que não recebeu nada. Este é o terminal dele, sem nenhum erro:

```text
PS C:\Users\dinis\Documents\ficha-github\canal-dinis> git add recordes.html
PS C:\Users\dinis\Documents\ficha-github\canal-dinis> git push
Everything up-to-date
```

Repete o que ele fez: muda o recorde sem telemóvel para 4 horas e corre os dois comandos. Confirma no computador da Bia que nada chega. Descobre porquê e corrige. No `respostas.md`, escreve três linhas:

```text
Caso: o que o Dinis esperava e o que aconteceu.
Causa: porque é que isso aconteceu, e o que o git status mostra.
Mudei: o que fizeste para o recorde chegar à Bia.
```

Rever: [O git push envia os commits](../02-partilhar-versoes-com-o-github.md#o-git-push-envia-os-commits).

<details>
<summary>Pista</summary>

O que é que o `git push` envia? O recorde novo já é uma dessas coisas?

</details>

## No GitHub

### Exercício 17: O email da Bia

A Bia criou uma conta no GitHub, com o nome de utilizador `falhei-bia`. O email privado que o GitHub lhe deu é o `87654321+falhei-bia@users.noreply.github.com`.

No computador dela, faz com que os próximos commits o levem. Muda a frase do rodapé, só no `index.html`, faz o commit e envia-o. No computador do Dinis, recebe-o com o painel do VS Code. Cola no `respostas.md` as linhas `Author` do commit novo e do primeiro commit do site. Porque é que o primeiro não mudou?

Rever: [A conta e o email privado](../02-partilhar-versoes-com-o-github.md#a-conta-e-o-email-privado).

### Exercício 18: O que pode ficar público

Para cada coisa, diz se pode ficar à vista de qualquer pessoa, e porquê, numa frase.

**a)** O nome de utilizador `falhei-bia`.

**b)** A palavra-passe da conta do GitHub, num ficheiro do repositório que "ninguém vai abrir".

**c)** O email `87654321+falhei-bia@users.noreply.github.com`.

**d)** Uma fotografia da turma, tirada na aula, no README do site.

**e)** Na página pessoal da Bia, a frase "Tenho 15 anos e ando na escola de Vila Nova".

Rever: [A conta e o email privado](../02-partilhar-versoes-com-o-github.md#a-conta-e-o-email-privado), [A página pessoal](../02-partilhar-versoes-com-o-github.md#a-página-pessoal) e [O inventário de conteúdos](../../01-frontend/01-web-e-planeamento.md#o-inventário-de-conteúdos).

### Exercício 19: Uma aula inteira

O site já está no GitHub. O repositório é da Bia, que autorizou o Dinis a enviar, e na véspera ela enviou dois commits. Hoje, o Dinis vai acrescentar o direto do bolo ao `diretos.html`, num portátil da escola. A pasta do site já lá está, com o nome e o email dele.

**a)** Escreve, por ordem, todos os comandos que ele corre nessa aula, do momento em que se senta ao momento em que se levanta. Marca também quando muda o ficheiro.

**b)** Na tua lista, há um comando que põe o site em dia antes da mudança, e outro que sai do GitHub. Diz o que acontecia se faltasse cada um.

**c)** O Dinis esqueceu-se de sair. O colega que usou o portátil a seguir correu o `gh auth status`. O que viu, e o que deve fazer?

Rever: [Entrar no GitHub no início da aula](../02-partilhar-versoes-com-o-github.md#entrar-no-github-no-início-da-aula) e [Sair do GitHub no fim da aula](../02-partilhar-versoes-com-o-github.md#sair-do-github-no-fim-da-aula).

### Exercício 20: Uma alteração feita no GitHub

Este faz-se no teu site. Numa janela privada, muda o `README.md` do teu repositório com o editor do GitHub. Na secção "O que ainda falta", escreve o que o teu site ainda não faz, no lugar do "Ainda por fazer.". A mensagem do commit é tua.

Depois, no portátil, entra no GitHub e põe a pasta do teu site igual ao repositório. Antes de mexeres nos ficheiros, vê o que vem. No `respostas.md`:

**a)** escreve os comandos que usaste, por ordem, do princípio ao fim;

**b)** cola a resposta do `git log --oneline -3`;

**c)** diz como sabes, pelo `git log`, que esse commit foi feito por ti, embora não tenha saído deste portátil.

Rever: [O primeiro envio para o GitHub](../02-partilhar-versoes-com-o-github.md#o-primeiro-envio-para-o-github) e [O git fetch traz os commits sem mexer nos teus ficheiros](../02-partilhar-versoes-com-o-github.md#o-git-fetch-traz-os-commits-sem-mexer-nos-teus-ficheiros).

## Desafios

1. No computador da Bia, corrige com o `--amend` a mensagem do commit do exercício 17, que já foi enviado, e tenta enviá-lo. Resolve a recusa sem perder nada. Quantos commits ficaram no histórico a dizer quase o mesmo? No fim, põe o computador do Dinis em dia. Pista: o `git log --oneline --graph` desenha o que aconteceu.
2. Um colega do Dinis guardou a palavra-passe do GitHub num ficheiro `notas.txt`, na pasta do site, fez o commit e enviou-o. Explica no `respostas.md` o que ele tem de fazer. Porque é que apagar o ficheiro num commit novo não chega?

## Critérios de conclusão

- O `respostas.md` tem as respostas de todos os exercícios.
- A `canal-bia` e a `canal-dinis` têm o mesmo histórico, e o `git status` das duas diz `up to date`.
- Cada commit é assinado por quem o fez, e nenhum tem o teu email verdadeiro.
- O README do teu site tem a frase do exercício 20, no GitHub e no portátil.
- Saíste do GitHub com o `gh auth logout`, fechaste todas as janelas privadas, e a tua palavra-passe não está em nenhum ficheiro.
- Entregaste a pasta `ficha-github`, como o professor indicou.

![Rodapé](../../imagens/rodape.png)
