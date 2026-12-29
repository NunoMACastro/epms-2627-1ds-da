![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Guardar versões com o Git

## O que vais construir

Pões o teu site no Git, com os primeiros commits do histórico. Primeiro treinas todos os comandos numa cópia da pasta do site, que podes estragar à vontade. No fim, fazes o mesmo na pasta verdadeira. O exemplo é a tier list da primeira noite, do laboratório de HTML: os teus nomes e as tuas mensagens são outros. No fim, ficas com isto:

```text
tier-list-da-primeira-noite/   o teu site, agora um repositório
├── .git/                      escondida
├── .gitignore
├── README.md
├── index.html
├── duelo.html
└── imagens/
treino-git/                    a cópia de treino, com o histórico do treino
registo.md
```

1. [Fase 1: O terminal recebe comandos](#fase-1-o-terminal-recebe-comandos)
2. [Fase 2: Um repositório é uma pasta com memória](#fase-2-um-repositório-é-uma-pasta-com-memória)
3. [Fase 3: A identidade do autor](#fase-3-a-identidade-do-autor)
4. [Fase 4: O .gitignore diz o que fica de fora](#fase-4-o-gitignore-diz-o-que-fica-de-fora)
5. [Fase 5: O comando git add escolhe o que entra no commit](#fase-5-o-comando-git-add-escolhe-o-que-entra-no-commit)
6. [Fase 6: Um commit guarda uma alteração com sentido](#fase-6-um-commit-guarda-uma-alteração-com-sentido)
7. [Fase 7: O comando git diff mostra o que mudou](#fase-7-o-comando-git-diff-mostra-o-que-mudou)
8. [Fase 8: O comando git log mostra o histórico](#fase-8-o-comando-git-log-mostra-o-histórico)
9. [Fase 9: Desfazer antes do commit](#fase-9-desfazer-antes-do-commit)
10. [Fase 10: O painel Source Control](#fase-10-o-painel-source-control)
11. [Fase 11: O teu site no Git](#fase-11-o-teu-site-no-git)

## O que precisas

- O VS Code e o Git. Na fase 1, confirmas que o Git está instalado.
- A pasta do teu site, do [laboratório de HTML](../../01-frontend/laboratorios/02-html-e-semantica-laboratorio.md), com as páginas e o plano, e o `registo.md` ao lado dela. Se não a tens, copia a pasta `tier-list-da-primeira-noite` do [material de apoio do laboratório 03](../../01-frontend/laboratorios/03-css-e-flexbox-laboratorio/README.md). Põe lá dentro uma cópia do [modelo do brief](../../projeto/modelos/brief-e-wireframe.md) e cria um `registo.md` ao lado dela.

## Preparar o projeto

1. Confirma os nomes dos ficheiros da pasta do teu site, também as fotografias do plano e a cópia do brief. Todos têm de estar em minúsculas, sem espaços e sem acentos, porque os vais escrever nos comandos do Git. Um nome como `Foto do mapa (1).jpg` muda-se para `mapa.jpg`.

2. Faz uma cópia da pasta do teu site, ao lado dela, e dá-lhe o nome `treino-git`. É nela que vais trabalhar até à fase 10.

3. Abre a pasta `treino-git` no VS Code. O que deves ver: no painel Explorer, o nome `TREINO-GIT`, com as tuas páginas e a pasta `imagens`.

## Fase 1: O terminal recebe comandos

Abres o terminal dentro da cópia de treino e confirmas que o Git está instalado. Rever: [O terminal recebe comandos](../01-guardar-versoes-com-o-git.md#o-terminal-recebe-comandos).

1. No menu Terminal, escolhe New Terminal. O que deves ver: um painel em baixo, com uma linha que acaba no caminho da pasta, como `PS C:\Users\aluno\Documents\treino-git>`. No Mac, acaba em `treino-git %`. Os comandos do Git mexem na pasta que está no fim desta linha, e por isso olha para ela antes de cada um. Se acabar noutra pasta, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Escreve este comando e carrega em Enter:

   ```bash
   git --version
   ```

   O que deves ver: uma linha como `git version 2.51.0.windows.1`. O Git está instalado.

### Paragem 1

O terminal está aberto na pasta `treino-git` e responde ao `git --version`.

## Fase 2: Um repositório é uma pasta com memória

Transformas a cópia num repositório e vês o que o Git encontra lá dentro. Rever: [Um repositório é uma pasta com memória](../01-guardar-versoes-com-o-git.md#um-repositório-é-uma-pasta-com-memória).

1. Pergunta ao Git o estado de uma pasta que ainda não é um repositório:

   ```bash
   git status
   ```

   O que deves ver: `fatal: not a git repository (or any of the parent directories): .git`. O Git não tem nada para dizer sobre esta pasta.

2. Cria o repositório:

   ```bash
   git init -b main
   ```

   O que deves ver: `Initialized empty Git repository in` e o caminho da pasta, acabado em `treino-git/.git/`.

3. Corre outra vez o `git status`. O que deves ver, no exemplo:

   ```text
   On branch main
   
   No commits yet
   
   Untracked files:
     (use "git add <file>..." to include in what will be committed)
   	duelo.html
   	imagens/
   	index.html
   
   nothing added to commit but untracked files present (use "git add" to track)
   ```

   Os teus ficheiros estão todos em `Untracked files`: o Git viu-os, mas ainda não os segue. No teu site, a lista tem também os ficheiros do plano.

### Paragem 2

A cópia é um repositório, ainda sem commits.

## Fase 3: A identidade do autor

Dizes ao Git quem assina os commits desta pasta, com uma identidade inventada, porque é um repositório de treino. Rever: [A identidade do autor](../01-guardar-versoes-com-o-git.md#a-identidade-do-autor).

1. Vê se já há um nome guardado:

   ```bash
   git config user.name
   ```

   O que deves ver: nada. Se aparecer um nome, alguém o guardou para o portátil inteiro, com o `--global`. Avisa o professor e continua: a identidade desta pasta vale mais do que a do portátil.

2. Guarda a identidade inventada, só nesta pasta, e confirma-a:

   ```bash
   git config user.name "Aluno de Treino"
   git config user.email "aluno.treino@example.com"
   git config user.name
   ```

   O que deves ver: os dois primeiros não respondem nada, e o terceiro responde `Aluno de Treino`.

### Paragem 3

Os commits da pasta `treino-git` vão ser assinados por `Aluno de Treino`.

## Fase 4: O .gitignore diz o que fica de fora

Crias o `.gitignore` antes do primeiro commit e confirmas que ele funciona. Rever: [O .gitignore diz o que fica de fora](../01-guardar-versoes-com-o-git.md#o-gitignore-diz-o-que-fica-de-fora).

1. Cria `.gitignore` na pasta `treino-git`, e não dentro de `imagens`, com este conteúdo:

   ```text
   # Ficheiros que o sistema operativo cria sozinho e que não fazem parte do site.
   .DS_Store
   Thumbs.db
   desktop.ini
   ```

2. Para o pôr à prova, cria ao lado dele um ficheiro vazio chamado `desktop.ini`. Prevê: vai aparecer no `git status`? Corre o `git status`. O que deves ver: em `Untracked files` está o `.gitignore`, e não o `desktop.ini`. O ficheiro existe na pasta, e o Git está a ignorá-lo.

3. Apaga o `desktop.ini`, que só servia para o teste.

### Paragem 4

O `.gitignore` está na pasta e funciona, e ainda não há nenhum commit.

## Fase 5: O comando git add escolhe o que entra no commit

Pões ficheiros na área de preparação, em duas vezes, e vês o `git status` mudar. Rever: [O comando git add escolhe o que entra no commit](../01-guardar-versoes-com-o-git.md#o-comando-git-add-escolhe-o-que-entra-no-commit).

1. Junta só o `.gitignore` e a página inicial:

   ```bash
   git add .gitignore index.html
   git status
   ```

   O que deves ver, no exemplo:

   ```text
   On branch main
   
   No commits yet
   
   Changes to be committed:
     (use "git rm --cached <file>..." to unstage)
   	new file:   .gitignore
   	new file:   index.html
   
   Untracked files:
     (use "git add <file>..." to include in what will be committed)
   	duelo.html
   	imagens/
   ```

   Os dois ficheiros passaram para a área de preparação, e os outros ficaram onde estavam.

2. Junta agora o resto: escreve `git add` seguido dos nomes que ainda aparecem em `Untracked files`. No exemplo:

   ```bash
   git add duelo.html imagens
   git status
   ```

   O que deves ver: todos os ficheiros em `Changes to be committed`, com `new file` à frente. A pasta `imagens` deu lugar aos ficheiros que tem. Se aparecer um aviso ou um erro, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

### Paragem 5

Tudo está na área de preparação, e ainda nada está no histórico.

## Fase 6: Um commit guarda uma alteração com sentido

Fazes o primeiro commit e confirmas que a pasta ficou igual ao que guardaste. Rever: [Um commit guarda uma alteração com sentido](../01-guardar-versoes-com-o-git.md#um-commit-guarda-uma-alteração-com-sentido).

1. Faz o commit:

   ```bash
   git commit -m "Guarda a primeira versão do site"
   ```

   O que deves ver, no exemplo:

   ```text
   [main (root-commit) 8b216b2] Guarda a primeira versão do site
    4 files changed, 82 insertions(+)
    create mode 100644 .gitignore
    create mode 100644 duelo.html
    create mode 100644 imagens/imagem-provisoria.svg
    create mode 100644 index.html
   ```

   O teu código e os teus números vão ser outros. Se aparecer `Author identity unknown`, ou um ecrã com linhas começadas por `~`, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Corre o `git status`. O que deves ver: `nothing to commit, working tree clean`. A pasta de trabalho é igual ao último commit. Este commit já não muda: o que fizeres a seguir fica na pasta de trabalho, até ao próximo.

### Paragem 6

O histórico tem um commit, com todos os ficheiros da cópia.

## Fase 7: O comando git diff mostra o que mudou

Mudas o título da página inicial, vês a mudança com o `git diff` e guarda-la num commit. Rever: [O comando git diff mostra o que mudou](../01-guardar-versoes-com-o-git.md#o-comando-git-diff-mostra-o-que-mudou).

1. Em `index.html`, muda o texto do `h1` e guarda. No exemplo, passa a "O que levas para sobreviver à primeira noite".

2. Prevê: em que grupo do `git status` aparece agora o `index.html`? Corre-o. O que deves ver: em `Changes not staged for commit`, com `modified` à frente.

3. Vê o que mudou:

   ```bash
   git diff
   ```

   O que deves ver, no exemplo:

   ```text
   diff --git a/index.html b/index.html
   index d4ae66c..736740d 100644
   --- a/index.html
   +++ b/index.html
   @@ -16,7 +16,7 @@
          </nav>
        </header>
        <main>
   -      <h1>O que levas para a primeira noite</h1>
   +      <h1>O que levas para sobreviver à primeira noite</h1>
          <p>Da que não largas à que fica para depois.</p>
    
          <section>
   ```

   A linha antiga aparece com `-` e a nova com `+`. Se a última linha do terminal for `:` ou `(END)`, sai com a tecla `q`.

4. Prepara a mudança e compara as duas formas do comando:

   ```bash
   git add index.html
   git diff
   git diff --staged
   ```

   O que deves ver: o `git diff` não mostra nada, porque já não há nada por preparar. O `git diff --staged` mostra a mudança do passo 3, agora na área de preparação.

5. Faz o commit:

   ```bash
   git commit -m "Muda o título da página inicial"
   ```

   O que deves ver: `1 file changed, 1 insertion(+), 1 deletion(-)`. Uma linha alterada conta como uma apagada e uma acrescentada.

### Paragem 7

O histórico tem dois commits, e o `git status` diz `nothing to commit, working tree clean`.

## Fase 8: O comando git log mostra o histórico

Lês o histórico da cópia e guardas a versão curta no `registo.md`. Rever: [O comando git log mostra o histórico](../01-guardar-versoes-com-o-git.md#o-comando-git-log-mostra-o-histórico).

1. Corre o `git log`. O que deves ver: os dois commits, do mais recente para o mais antigo. Cada um tem o identificador, o autor `Aluno de Treino <aluno.treino@example.com>`, a data e a mensagem.

2. Corre a versão curta:

   ```bash
   git log --oneline
   ```

   O que deves ver, no exemplo:

   ```text
   6702f83 (HEAD -> main) Muda o título da página inicial
   8b216b2 Guarda a primeira versão do site
   ```

3. Abre o `registo.md`, com Open File..., no menu File. Está ao lado da pasta do teu site: confirma o caminho, porque o portátil pode mostrar o de outro colega. No fim, escreve o título `## Laboratório do Git` e cola as duas linhas do `git log --oneline`. É a versão curta que se cola, porque cabe um commit em cada linha e não mostra o email do autor.

### Paragem 8

O `registo.md` tem o histórico curto da cópia de treino.

## Fase 9: Desfazer antes do commit

Estragas uma página de propósito e desfazes o engano, em dois passos. Rever: [Desfazer antes do commit](../01-guardar-versoes-com-o-git.md#desfazer-antes-do-commit).

1. Em `duelo.html`, apaga o rodapé inteiro, do `<footer>` ao `</footer>`, e guarda. Depois junta o engano à área de preparação, como se não tivesses reparado:

   ```bash
   git add duelo.html
   git status
   ```

   O que deves ver: o `duelo.html` em `Changes to be committed`, com `modified` à frente.

2. Tira-o da área de preparação:

   ```bash
   git restore --staged duelo.html
   git status
   ```

   O que deves ver: o `duelo.html` voltou a `Changes not staged for commit`. O rodapé continua apagado, porque este comando não mexe no ficheiro.

3. Antes de deitares fora a alteração, vê com o `git diff` o que vais perder, porque o Git não a guarda. O que deves ver: as três linhas do rodapé, com `-` à frente, e mais nada.

4. É só o engano. Deita-o fora:

   ```bash
   git restore duelo.html
   git status
   ```

   O que deves ver: `nothing to commit, working tree clean`, e, no VS Code, o rodapé de volta.

### Paragem 9

A página está como no último commit, e o histórico não mudou.

## Fase 10: O painel Source Control

Fazes um commit só com o rato, no painel do Git do VS Code, e confirmas no terminal. Rever: [O painel Source Control](../01-guardar-versoes-com-o-git.md#o-painel-source-control).

1. Na barra da esquerda, carrega no ícone Source Control, ou em Ctrl+Shift+G. O que deves ver: nenhum ficheiro, porque a pasta é igual ao último commit. Pode aparecer um botão Publish Branch, que envia o repositório para o GitHub: não carregues nele.

2. Em `duelo.html`, a seguir ao primeiro parágrafo do `main`, acrescenta uma frase, como `<p>A votação acaba na sexta-feira.</p>`, e guarda. O que deves ver: o ficheiro no grupo Changes, com a letra `M`.

3. Carrega no nome do ficheiro, no painel. O que deves ver: as duas versões lado a lado, com a frase nova marcada. É o `git diff`. Fecha esse separador.

4. Passa o rato pelo ficheiro e carrega no `+`, Stage Changes. O que deves ver: o ficheiro no grupo Staged Changes. É o `git add`.

5. Na caixa Message, por cima dos grupos, escreve `Acrescenta o fim da votação do duelo` e carrega no botão Commit. O que deves ver: os grupos ficam vazios. Se o VS Code perguntar se quer preparar todas as alterações, carrega em Cancel e repete o passo 4. O Always e o Never ficavam a valer para todos os que usam o portátil.

6. No terminal, corre o `git log --oneline`. O que deves ver: três commits, com o do painel em cima. É o mesmo histórico.

### Paragem 10

O histórico da cópia tem três commits, um deles feito no painel.

## Fase 11: O teu site no Git

Fazes na pasta verdadeira do site o que treinaste na cópia, com a tua identidade. Rever: [Exemplo guiado: o Sobrevive à Noite no Git](../01-guardar-versoes-com-o-git.md#exemplo-guiado-o-sobrevive-à-noite-no-git).

1. Abre no VS Code a pasta verdadeira do teu site e um terminal novo. Corre o `git status`. O que deves ver: a linha do terminal acaba no nome da pasta do teu site, e a resposta é `fatal: not a git repository`.

2. Cria o repositório e guarda a tua identidade. No nome, põe o teu nome e apelido. No email, os mesmos, sem acentos:

   ```bash
   git init -b main
   git config user.name "Joana Silva"
   git config user.email "joana.silva@example.com"
   git config user.name
   ```

   O que deves ver: no fim, o teu nome.

3. Cria o `.gitignore`, com as mesmas quatro linhas da fase 4.

4. Na cópia do brief, no campo do commit, escreve `Guarda a primeira versão do site`, que é a mensagem do commit que vais fazer.

5. Prepara o `.gitignore` e todos os ficheiros e pastas do teu site, também as fotografias do plano e o brief. No exemplo:

   ```bash
   git add .gitignore index.html duelo.html imagens
   git status
   ```

   O que deves ver: os teus ficheiros em `Changes to be committed`. Se em `Untracked files` ficar algum que não é do site, como um de testes, muda-o para fora da pasta.

6. Faz o primeiro commit:

   ```bash
   git commit -m "Guarda a primeira versão do site"
   ```

   O que deves ver: `root-commit`, e um `create mode` por cada ficheiro.

7. Cria o README do site, a partir do [modelo do README](../../projeto/modelos/readme-do-projeto.md). Abre-o no browser, carrega em Raw e copia o texto para um `README.md` na pasta do teu site. Apaga a primeira e a última linha, que são as imagens da disciplina. Preenche estes campos, no lugar das chavetas:

   - o título: o nome do teu site;
   - para quem é o site e para que serve;
   - "Como abrir": "Abre o `index.html` no browser.";
   - "Como guardaste as versões": "Com o Git, com um commit por alteração.";
   - "Imagens e tipos de letra de outros": de onde vem, e que licença tem, cada imagem que não fizeste tu. A imagem provisória vem dos materiais da disciplina.

   Nos outros, escreve "Ainda por fazer."

8. Guarda o README num commit à parte e vê o histórico:

   ```bash
   git add README.md
   git commit -m "Acrescenta o README do site"
   git log --oneline
   ```

   O que deves ver: dois commits, com o do README em cima.

9. No `registo.md`, por baixo do que escreveste na fase 8, escreve o título `### O meu site` e cola a resposta do `git log --oneline`. Por baixo, conta por palavras tuas, em três ou quatro frases, o caminho que o teu README fez, da pasta de trabalho ao histórico. Diz que comando o levou de cada zona para a seguinte.

### Paragem 11

O teu site é um repositório com dois commits, assinados por ti. Daqui em diante, cada mudança faz o mesmo caminho: `git status` e `git diff` para ver, `git add` para escolher, `git diff --staged` para confirmar e `git commit` para guardar.

## Se alguma coisa falhar

1. Estás na pasta certa? Olha para o fim da linha do terminal. Se não for a pasta onde queres trabalhar, abre-a no VS Code e abre um terminal novo.
2. O que diz o `git status`? Lê-o antes de tentares outra coisa, e lê também as sugestões entre parênteses.
3. Guardaste o ficheiro? O Git só vê o que está guardado.
4. Falta-te um gesto do VS Code, como abrir uma pasta ou criar um ficheiro? Está no [laboratório 01 de frontend](../../01-frontend/laboratorios/01-web-e-planeamento-laboratorio.md#preparar-o-projeto).

### O terminal diz que git não é reconhecido

A mensagem começa por `git : The term 'git' is not recognized` ou, em português, por `git : O termo 'git' não é reconhecido`. Fecha o VS Code e volta a abri-lo, porque um VS Code aberto antes da instalação do Git não o encontra. Se continuar, chama o professor.

### fatal: not a git repository

Na fase 2, passo 1, e na fase 11, passo 1, está certo. Noutro passo, o terminal está na pasta errada, ou falta o `git init` nela.

### Author identity unknown

A pasta não tem identidade. A mensagem do Git sugere os comandos com `--global`: não os copies. Faz a fase 3 nesta pasta e repete o commit.

### O terminal enche-se de linhas começadas por ~

Escreveste o `git commit` sem o `-m`, ou carregaste em Commit com a caixa Message vazia, e o Git abriu um editor. Carrega em Esc, escreve `:q!` e carrega em Enter: o commit é cancelado. Repete-o com o `-m` e a mensagem. Se em vez disso se abriu um separador `COMMIT_EDITMSG` no VS Code, fecha-o sem escrever nada.

### A última linha do terminal é : ou (END)

A resposta não cabia no terminal e está a ser mostrada aos bocados. Anda com as setas e sai com a tecla `q`.

### fatal: could not resolve HEAD

Usaste o `git restore --staged` antes do primeiro commit. Nesse momento, tira-se um ficheiro da área de preparação com `git rm --cached` e o nome dele, como sugere o `git status`. O ficheiro continua na pasta.

### fatal: pathspec '...' did not match any files

Um dos nomes do `git add` está mal escrito, ou tem espaços ou acentos, e nada foi preparado. Copia o nome tal como o `git status` o mostra e repete o comando. Se tiver espaços ou acentos, muda-o primeiro.

### warning: in the working copy of '...', LF will be replaced by CRLF

No Windows, o Git avisa que vai mudar a forma como as linhas acabam nesse ficheiro. Não é um erro. Continua.

### O commit não guarda nada, ou o git status mostra pastas que não são do site

Estão em [Erros frequentes](../01-guardar-versoes-com-o-git.md#erros-frequentes), no guia.

## Desafios

1. Na cópia de treino, muda uma frase no `index.html` e outra no `duelo.html`. Guarda-as em dois commits, um para cada página, só com o painel Source Control. Pista: cada commit leva só o que está em Staged Changes quando carregas em Commit.
2. Na cópia de treino, descobre que commits mudaram o `duelo.html`. Pista: o `git log --oneline` aceita, no fim, o nome de um ficheiro.

## Antes de terminares

- [ ] A pasta `treino-git` tem pelo menos três commits, assinados por `Aluno de Treino`.
- [ ] A pasta do teu site tem dois commits, com o teu nome e um email de `example.com`. Confirmas com o `git log`.
- [ ] A pasta do teu site tem o `.gitignore` e o `README.md`, e o `git status` diz `nothing to commit, working tree clean`.
- [ ] O `registo.md` tem os dois históricos e a tua explicação do caminho do README.
- [ ] Entregaste o `registo.md` onde o professor indicou.

![Rodapé](../../imagens/rodape.png)
