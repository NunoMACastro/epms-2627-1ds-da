![Cabeçalho](../../imagens/cabecalho.png)

# Laboratório: Partilhar versões com o GitHub

## O que vais construir

Pões o teu site no GitHub, com o histórico inteiro. Primeiro treinas numa cópia, com uma pasta que faz de GitHub. Depois fazes o mesmo no GitHub e crias a tua página pessoal. O exemplo é a tier list da primeira noite. No fim, a pasta que tem o teu site fica assim:

```text
tier-list-da-primeira-noite/   o teu site, agora também no GitHub
github-de-treino.git/          a pasta que faz de GitHub no treino
treino-casa/                   o clone, que faz de computador de casa
treino-escola/                 a cópia de treino, que faz de computador da escola
treino-git/                    a cópia de treino do laboratório do tema 01 do Git
registo.md
```

Tem três partes, e podes parar no fim de cada uma.

**O treino**, sem Internet nem conta:

1. [Fase 1: Para treinar, uma pasta faz de GitHub](#fase-1-para-treinar-uma-pasta-faz-de-github)
2. [Fase 2: O remoto tem um nome e um endereço](#fase-2-o-remoto-tem-um-nome-e-um-endereço)
3. [Fase 3: O git push envia os commits](#fase-3-o-git-push-envia-os-commits)
4. [Fase 4: Clonar copia um repositório inteiro](#fase-4-clonar-copia-um-repositório-inteiro)
5. [Fase 5: O git fetch traz os commits sem mexer nos teus ficheiros](#fase-5-o-git-fetch-traz-os-commits-sem-mexer-nos-teus-ficheiros)
6. [Fase 6: O git pull junta os commits do remoto aos teus](#fase-6-o-git-pull-junta-os-commits-do-remoto-aos-teus)
7. [Fase 7: Antes de começar, pull; no fim, push](#fase-7-antes-de-começar-pull-no-fim-push)
8. [Fase 8: O git commit --amend substitui o último commit](#fase-8-o-git-commit---amend-substitui-o-último-commit)
9. [Fase 9: O painel Source Control com um remoto](#fase-9-o-painel-source-control-com-um-remoto)

**O teu site no GitHub**:

10. [Fase 10: A conta e o email privado](#fase-10-a-conta-e-o-email-privado)
11. [Fase 11: Entrar no GitHub no início da aula](#fase-11-entrar-no-github-no-início-da-aula)
12. [Fase 12: Um repositório no GitHub](#fase-12-um-repositório-no-github)
13. [Fase 13: O primeiro envio para o GitHub](#fase-13-o-primeiro-envio-para-o-github)

**A tua página**:

14. [Fase 14: A página pessoal](#fase-14-a-página-pessoal)
15. [Fase 15: Sair do GitHub no fim da aula](#fase-15-sair-do-github-no-fim-da-aula)

## O que precisas

- O VS Code e o Git: confirma com `git --version`.
- A pasta do teu site no Git, com o `registo.md` ao lado. Se ainda não está no Git, faz primeiro a [fase 11 do laboratório do tema 01 do Git](01-guardar-versoes-com-o-git-laboratorio.md#fase-11-o-teu-site-no-git).
- A partir da fase 10: Internet, a GitHub CLI e um email que consigas abrir na aula, o da escola ou um teu. Confirma a GitHub CLI com `gh --version`.

## Preparar o projeto

1. No VS Code, abre a pasta do teu site e um terminal. Corre o `git status`. O que deves ver: no fim, `nothing to commit, working tree clean`. Se houver alterações por guardar, faz primeiro um commit com elas.

2. Corre o `git remote -v`. O que deves ver: nenhuma resposta. O site ainda não tem remoto, como devia.

3. Faz uma cópia da pasta do teu site, ao lado dela, com o nome `treino-escola`. A cópia leva a pasta `.git` escondida, e por isso é um repositório com o histórico inteiro do site.

4. Abre a `treino-escola` no VS Code, e um terminal novo. A cópia trouxe a tua identidade, e no treino usas uma inventada:

   ```bash
   git config user.name "Aluno de Treino"
   git config user.email "aluno.treino@example.com"
   git config user.name
   ```

   O que deves ver: `Aluno de Treino`. Os commits antigos ficam com o teu nome, e os que fizeres no treino levam o inventado.

## Fase 1: Para treinar, uma pasta faz de GitHub

Crias, ao lado da pasta do site, a pasta que faz de GitHub no treino. Rever: [Para treinar, uma pasta faz de GitHub](../02-partilhar-versoes-com-o-github.md#para-treinar-uma-pasta-faz-de-github).

1. No terminal da `treino-escola`, cria a pasta, com o `../` para ela ficar ao lado e não dentro:

   ```bash
   git init --bare -b main ../github-de-treino.git
   ```

   O que deves ver: `Initialized empty Git repository in` e o caminho, acabado em `github-de-treino.git/`. Se acabar em `treino-escola/github-de-treino.git/`, esqueceste o `../`: vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

2. Espreita a pasta nova no Explorador de Ficheiros. O que deves ver: pastas como `objects` e `refs`, e nenhuma página do site. Só lá vai estar o histórico, e por isso não se abre no VS Code nem se mexe em nada lá dentro.

### Paragem 1

A pasta que faz de GitHub existe, ao lado da cópia de treino, ainda sem commits.

## Fase 2: O remoto tem um nome e um endereço

Dizes à cópia de treino onde está o remoto, com o nome `origin`. Rever: [O remoto tem um nome e um endereço](../02-partilhar-versoes-com-o-github.md#o-remoto-tem-um-nome-e-um-endereço).

1. Junta o remoto e vê os remotos da pasta:

   ```bash
   git remote add origin ../github-de-treino.git
   git remote -v
   ```

   O que deves ver:

   ```text
   origin	../github-de-treino.git (fetch)
   origin	../github-de-treino.git (push)
   ```

   O comando só guardou o nome e o endereço. A pasta que faz de GitHub continua vazia.

### Paragem 2

A cópia de treino tem um remoto, chamado `origin`.

## Fase 3: O git push envia os commits

Envias o histórico inteiro da cópia para o remoto de treino e vês o que muda no `git status` e no `git log`. Rever: [O git push envia os commits](../02-partilhar-versoes-com-o-github.md#o-git-push-envia-os-commits).

1. Envia. Como é a primeira vez, liga o teu `main` ao do remoto, com o `-u`:

   ```bash
   git push -u origin main
   ```

   O que deves ver, depois de umas linhas com contagens:

   ```text
   To ../github-de-treino.git
    * [new branch]      main -> main
   branch 'main' set up to track 'origin/main'.
   ```

   Das outras vezes, o Git já sabe para onde enviar, e basta `git push`.

2. Corre o `git status`. O que deves ver: a linha `Your branch is up to date with 'origin/main'.`, a seguir a `On branch main`.

3. Corre o `git log --oneline`. O que deves ver, no exemplo:

   ```text
   3940488 (HEAD -> main, origin/main) Torna o foco visível nas ligações
   5d75461 Mostra a coleção em cartões
   5475308 Arruma o cabeçalho e o menu com o Flexbox
   eae927b Acrescenta as cores e a letra do site
   6eacfd1 Acrescenta o README do site
   dea664e Guarda a primeira versão do site
   ```

   O `main` e o `origin/main` estão no commit mais recente: o remoto tem tudo o que tu tens. Os teus identificadores e as tuas mensagens são outros.

### Paragem 3

O remoto de treino tem o histórico inteiro do teu site.

## Fase 4: Clonar copia um repositório inteiro

Clonas o remoto de treino para uma pasta nova, que faz de computador de casa, e abre-la numa segunda janela do VS Code. Rever: [Clonar copia um repositório inteiro](../02-partilhar-versoes-com-o-github.md#clonar-copia-um-repositório-inteiro).

1. No terminal da `treino-escola`, clona o remoto para uma pasta ao lado:

   ```bash
   git clone ../github-de-treino.git ../treino-casa
   ```

   O que deves ver:

   ```text
   Cloning into '../treino-casa'...
   done.
   ```

2. Abre uma segunda janela do VS Code, com New Window, no menu File. Abre lá a pasta `treino-casa` e um terminal. A partir daqui, há duas janelas iguais: a da `treino-escola` faz de computador da escola, e a da `treino-casa` de computador de casa. Antes de cada comando, olha para o fim da linha do terminal, que diz em qual estás. O que deves ver: a linha acaba em `treino-casa`.

3. Em casa, corre o `git log --oneline` e o `git remote -v`. O que deves ver: os mesmos commits da escola, e o `origin` já configurado, com o caminho completo da pasta que faz de GitHub. O caminho passa pela `treino-escola`, porque clonaste a partir de lá.

4. O clone não trouxe a identidade. Guarda a do treino também nesta pasta:

   ```bash
   git config user.name "Aluno de Treino"
   git config user.email "aluno.treino@example.com"
   git config user.name
   ```

   O que deves ver: `Aluno de Treino`.

### Paragem 4

Tens dois repositórios locais, a escola e a casa, ligados ao mesmo remoto, com o mesmo histórico.

## Fase 5: O git fetch traz os commits sem mexer nos teus ficheiros

Fazes um commit em casa e envia-lo. Depois, na escola, trazes esse commit com o `git fetch` e vês que os teus ficheiros não mudaram. Rever: [O git fetch traz os commits sem mexer nos teus ficheiros](../02-partilhar-versoes-com-o-github.md#o-git-fetch-traz-os-commits-sem-mexer-nos-teus-ficheiros).

1. Em casa, no `README.md`, troca o "Ainda por fazer." da secção "Funcionalidades" por uma frase sobre o teu site, e guarda. No exemplo: "Duas páginas: a inicial, com as coisas a levar em cartões, e a do duelo."

2. Faz o commit, vê o estado e envia:

   ```bash
   git add README.md
   git commit -m "Descreve as funcionalidades no README"
   git status
   git push
   ```

   O que deves ver: antes do envio, o `git status` diz `Your branch is ahead of 'origin/main' by 1 commit.`. O `git push` acaba numa linha como `3940488..a69c49a  main -> main`, com os teus identificadores.

3. Muda para a janela da escola. Prevê: o portátil da escola já sabe do commit de casa? Corre o `git status`. O que deves ver: `Your branch is up to date with 'origin/main'.`. Não sabe: o `git status` não foi ao remoto.

4. Traz o que há no remoto e vê o estado outra vez:

   ```bash
   git fetch
   git status
   ```

   O que deves ver: o `git fetch` acaba numa linha como `3940488..a69c49a  main       -> origin/main`. O `git status` passa a dizer `Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.`.

5. Abre o `README.md` da escola. O que deves ver: a secção "Funcionalidades" ainda diz "Ainda por fazer.". O `git fetch` trouxe o commit para a pasta `.git` e não mexeu nos teus ficheiros.

6. Vê o que esse commit muda:

   ```bash
   git diff main origin/main
   ```

   O que deves ver: a linha "Ainda por fazer." com `-` à frente e a tua frase com `+`.

### Paragem 5

A escola sabe que o remoto tem um commit novo, e os ficheiros dela ainda estão como estavam.

## Fase 6: O git pull junta os commits do remoto aos teus

Juntas o commit de casa aos ficheiros da escola. Rever: [O git pull junta os commits do remoto aos teus](../02-partilhar-versoes-com-o-github.md#o-git-pull-junta-os-commits-do-remoto-aos-teus).

1. Na escola, corre o `git pull`. O que deves ver, no exemplo:

   ```text
   Updating 3940488..a69c49a
   Fast-forward
    README.md | 2 +-
    1 file changed, 1 insertion(+), 1 deletion(-)
   ```

   No VS Code, o `README.md` da escola já tem a tua frase.

2. Corre o `git log --oneline`. O que deves ver: o commit de casa em cima, com `(HEAD -> main, origin/main, origin/HEAD)`. O teu `main` avançou até ele.

3. Corre o `git pull` outra vez. O que deves ver: `Already up to date.`, porque o remoto já não tem nada que a escola não tenha.

### Paragem 6

A escola e a casa têm o mesmo histórico e os mesmos ficheiros.

## Fase 7: Antes de começar, pull; no fim, push

Esqueces de propósito o `git push` no fim de um trabalho, para veres um envio recusado, e resolve-lo. Rever: [Antes de começar, pull; no fim, push](../02-partilhar-versoes-com-o-github.md#antes-de-começar-pull-no-fim-push).

1. Na escola, na tua segunda página, acrescenta uma frase a seguir ao primeiro parágrafo do `main`, e guarda. No exemplo, em `duelo.html`:

   ```html
   <p>A votação acaba na sexta-feira.</p>
   ```

   Faz o commit, com o nome da tua página, e não envies:

   ```bash
   git add duelo.html
   git commit -m "Acrescenta o fim da votação do duelo"
   ```

2. Em casa, começa pela rotina, com o `git pull`. O que deves ver: `Already up to date.`. O commit da escola não foi enviado, e por isso o remoto não o tem.

3. Ainda em casa, muda uma frase do `index.html`, que é outra página. No exemplo, "O que só se arranja no dia seguinte não entra." passa a "O que só se arranja depois de dormir não entra.". Guarda, faz o commit e envia:

   ```bash
   git add index.html
   git commit -m "Torna mais clara a regra da lista"
   git push
   ```

   O que deves ver: o `git push` acaba em `main -> main`.

4. Na escola, corre o `git push`. O que deves ver:

   ```text
   To ../github-de-treino.git
    ! [rejected]        main -> main (fetch first)
   error: failed to push some refs to '../github-de-treino.git'
   ```

   A seguir vêm linhas `hint`, que sugerem um `git pull`. O remoto tem o commit de casa, que a escola não tem. O Git recusou o envio para não o apagar.

5. Junta as duas histórias:

   ```bash
   git pull --no-rebase --no-edit
   ```

   O que deves ver, no fim:

   ```text
   Merge made by the 'ort' strategy.
    index.html | 2 +-
    1 file changed, 1 insertion(+), 1 deletion(-)
   ```

6. Corre o `git log --oneline -4`, que mostra só os quatro últimos commits. O que deves ver, no exemplo:

   ```text
   5e08ac8 (HEAD -> main) Merge branch 'main' of ../github-de-treino
   9ec3b0d (origin/main, origin/HEAD) Torna mais clara a regra da lista
   cf9ed37 Acrescenta o fim da votação do duelo
   a69c49a Descreve as funcionalidades no README
   ```

   Em cima está o commit de junção. Por baixo estão os dois que ele juntou, o de casa e o da escola.

7. Envia outra vez e confirma:

   ```bash
   git push
   git status
   ```

   O que deves ver: o `git push` acaba em `main -> main`, e o `git status` diz `Your branch is up to date with 'origin/main'.`.

8. Em casa, corre o `git pull`. O que deves ver: `Fast-forward`, e a tua segunda página com `1 +`.

### Paragem 7

O remoto, a escola e a casa têm o mesmo histórico, com o commit de junção. Um `git push` no fim do passo 1 tinha evitado a recusa: o `git pull` de casa já trazia esse commit.

## Fase 8: O git commit --amend substitui o último commit

Fazes um commit com um erro na mensagem e corrige-lo antes de o enviar. Rever: [O git commit --amend substitui o último commit](../02-partilhar-versoes-com-o-github.md#o-git-commit---amend-substitui-o-último-commit).

1. Na escola, em `index.html`, acrescenta um item a uma lista e guarda. No exemplo, à lista "O que ficou de fora":

   ```html
   <li>A armadura de diamante: fica para daqui a muitas noites.</li>
   ```

   Faz o commit com um erro na mensagem, de propósito. Aqui falta o acento em "à lista":

   ```bash
   git add index.html
   git commit -m "Acrescenta a armadura a lista do que ficou de fora"
   git status
   ```

   O que deves ver: `Your branch is ahead of 'origin/main' by 1 commit.`. O commit ainda não foi enviado, e só por isso o podes corrigir.

2. Corrige a mensagem:

   ```bash
   git commit --amend -m "Acrescenta a armadura à lista do que ficou de fora"
   ```

   O que deves ver: uma linha como `[main 34d4544]`, com um identificador novo e a mensagem certa. A linha `Date` tem a data do commit original.

3. Confirma e envia:

   ```bash
   git log --oneline -2
   git push
   ```

   O que deves ver: no `git log`, só o commit com a mensagem certa, em cima do commit de junção. O `git push` acaba em `main -> main`.

### Paragem 8

O remoto tem o commit com a mensagem certa, e nunca teve o errado. A partir de agora, já não o corrijas com o `--amend`, porque foi enviado.

## Fase 9: O painel Source Control com um remoto

Em casa, recebes e envias commits só com o rato. Rever: [O painel Source Control com um remoto](../02-partilhar-versoes-com-o-github.md#o-painel-source-control-com-um-remoto).

1. Em casa, abre o painel Source Control. Na barra do fundo da janela, à esquerda, ao lado de `main`, carrega no ícone das duas setas em círculo, Synchronize Changes. Se aparecer uma pergunta, vê a tabela no fim desta fase. O que deves ver: o `index.html` de casa passa a ter o item da fase 8. O VS Code fez um `git pull` e depois um `git push`.

2. Na tua segunda página, a seguir à frase da votação, acrescenta outra e guarda. No exemplo, `<p>Cada pessoa vota uma vez.</p>`. No painel, prepara o ficheiro com o `+`, escreve a mensagem `Diz quantas vezes se pode votar` e carrega em Commit. O que deves ver: um botão azul, Sync Changes, com o número 1 e uma seta para cima. Há um commit por enviar.

3. Carrega em Sync Changes. O que deves ver: na barra do fundo, deixa de haver números ao lado das setas. Na secção Graph do painel, o teu commit tem a etiqueta do `main` e a do `origin/main`.

4. Na escola, corre o `git pull` no terminal. O que deves ver: um `Fast-forward`, com a tua segunda página. O que se envia com o rato é igual ao que se envia com o terminal.

| A pergunta do VS Code | O botão |
| --- | --- |
| `This action will pull and push commits from and to "origin/main".` | OK, e nunca OK, Don't Show Again |
| `Would you like Visual Studio Code to periodically run "git fetch"?` | No |

### Paragem 9

A escola, a casa e a pasta que faz de GitHub têm o mesmo histórico. O treino acabou: podes parar aqui.

## Fase 10: A conta e o email privado

Crias a tua conta do GitHub e vais buscar o email privado que vais usar nos commits do site. A partir daqui, precisas de Internet. Rever: [A conta e o email privado](../02-partilhar-versoes-com-o-github.md#a-conta-e-o-email-privado).

1. Abre uma janela privada do browser, com Ctrl+Shift+N, no Chrome e no Edge, ou Cmd+Shift+N no Mac. É nela que usas o GitHub até ao fim do laboratório. Abre `github.com` e carrega em Sign up.

2. Escreve o email, a palavra-passe e o nome de utilizador:

   - o email tem de ser um que consigas abrir agora;
   - a palavra-passe não pode ser uma que uses noutro sítio. Guarda-a no teu telemóvel ou num papel, em casa, e nunca num ficheiro do portátil;
   - o nome de utilizador é público: não leva a data de nascimento, a escola nem a morada.

   O GitHub diz, por baixo de cada campo, se o valor serve. Se o nome de utilizador já existir, escolhe outro.

3. Escolhe o país, deixa desligada a caixa de receber novidades por email e continua. Se o browser se oferecer para guardar a palavra-passe, carrega em Nunca, ou Never. Se a guardasses, ficava no portátil para o colega seguinte.

4. O GitHub pede que resolvas um pequeno puzzle, para confirmar que és uma pessoa. Resolve-o.

5. O GitHub manda um código para o teu email. Abre o email noutro separador da mesma janela privada, copia o código e escreve-o no GitHub. Se o browser se oferecer para guardar a palavra-passe do email, carrega outra vez em Nunca. O que deves ver: a página inicial do GitHub, com a tua conta aberta.

6. Carrega na tua imagem, no canto de cima, à direita, escolhe Settings e, no menu da esquerda, Emails. Confirma que a opção "Keep my email addresses private" está marcada e, se não estiver, marca-a. O que deves ver: por baixo dela, o teu email privado, acabado em `@users.noreply.github.com`.

7. Abre o teu `registo.md`, e não o de outro colega: o caminho diz de quem é. Escreve no fim o título `## Laboratório do GitHub` e, por baixo, o teu nome de utilizador e o teu email privado. A palavra-passe nunca entra no registo.

### Paragem 10

Tens uma conta do GitHub, e o `registo.md` tem o teu nome de utilizador e o teu email privado.

## Fase 11: Entrar no GitHub no início da aula

Entras no GitHub no terminal do portátil, com a GitHub CLI, e confirmas que a sessão é a tua. Rever: [Entrar no GitHub no início da aula](../02-partilhar-versoes-com-o-github.md#entrar-no-github-no-início-da-aula).

1. Fecha a janela do VS Code da `treino-casa`. Na outra, abre a pasta verdadeira do teu site e um terminal novo. O que deves ver: a linha do terminal acaba no nome da pasta do teu site.

2. Confirma que ninguém deixou a sessão aberta neste portátil:

   ```powershell
   gh auth status
   ```

   O que deves ver: nenhum nome de utilizador. Se aparecer o de outra pessoa, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

3. Entra no GitHub:

   ```powershell
   gh auth login
   ```

   O `gh` faz três perguntas, com a resposta certa já escolhida: GitHub.com, HTTPS e a que tem a palavra *browser*. Lê cada uma antes de carregares em Enter, porque a ordem pode mudar. Se aparecer outra, como `Authenticate Git with your GitHub credentials?`, não respondas e vê [Se alguma coisa falhar](#se-alguma-coisa-falhar). O que deves ver: um código de uso único, que espera por um Enter. Não feches o terminal.

4. Carrega em Enter. O browser abre-se numa janela normal: fecha-a sem entrar na conta.

5. Na janela privada, onde tens o GitHub aberto, vai a `github.com/login/device`, ou abre esse endereço no telemóvel e entra lá na tua conta. Escreve o código, letra a letra, e confirma. O que deves ver: no terminal, o `gh auth login` acaba e volta a linha onde se escreve.

6. Corre outra vez o `gh auth status`. O que deves ver: o teu nome de utilizador do GitHub.

### Paragem 11

O portátil está ligado à tua conta do GitHub, até saíres no fim da aula.

## Fase 12: Um repositório no GitHub

Crias no GitHub o repositório do teu site, vazio, e copias o endereço dele. Rever: [Um repositório no GitHub](../02-partilhar-versoes-com-o-github.md#um-repositório-no-github).

1. No GitHub, carrega no botão `+`, no canto de cima, e escolhe New repository. Preenche assim:

   - em Repository name, o nome da pasta do teu site, como `tier-list-da-primeira-noite`;
   - Public;
   - o README, o `.gitignore` e a licença, desligados, porque o teu site já tem os ficheiros dele.

   Carrega em Create repository. O que deves ver: a página Quick setup, com o endereço do repositório.

2. Na caixa do endereço, confirma que está escolhido HTTPS, e não SSH. O que deves ver: um endereço como `https://github.com/UTILIZADOR/tier-list-da-primeira-noite.git`, com o teu nome de utilizador. Copia-o, com o botão ao lado dele.

### Paragem 12

O repositório do teu site existe no GitHub, vazio.

## Fase 13: O primeiro envio para o GitHub

Na pasta do teu site, trocas o email pelo privado, ligas o repositório ao GitHub e envias o site. Rever: [O primeiro envio para o GitHub](../02-partilhar-versoes-com-o-github.md#o-primeiro-envio-para-o-github).

1. No terminal da pasta do site, troca o email do autor pelo teu email privado, que está no `registo.md`:

   ```bash
   git config user.email "12345678+UTILIZADOR@users.noreply.github.com"
   git config user.email
   ```

   O que deves ver: o teu email privado, com o teu número e o teu nome de utilizador.

2. Junta o remoto, com o endereço da página Quick setup, e confirma:

   ```bash
   git remote add origin https://github.com/UTILIZADOR/tier-list-da-primeira-noite.git
   git remote -v
   ```

   O que deves ver: o `origin`, com o teu endereço, duas vezes.

3. Tudo o que está no histórico vai ficar público. Abre as fotografias do plano e a cópia do brief, e confirma que não têm caras, nomes de colegas nem contactos. Se tiverem, não envies ainda e chama o professor. Tirar o ficheiro agora não chega, porque os commits antigos continuam a tê-lo.

4. Envia o site:

   ```bash
   git push -u origin main
   ```

   O envio usa a conta com que entraste na fase 11. O que deves ver: as linhas com contagens, e no fim `main -> main` e `branch 'main' set up to track 'origin/main'.`. Se aparecer um pedido para entrares, no terminal ou numa janela, não escrevas nada e vê [Se alguma coisa falhar](#se-alguma-coisa-falhar).

5. No GitHub, recarrega a página do repositório, com F5. O que deves ver: os ficheiros do teu site, com o README por baixo. No topo da lista está o último commit, com o identificador curto. Corre o `git log --oneline -1` no terminal e confirma que é o mesmo.

6. No `README.md` do site, na linha "Como guardaste as versões", diz onde está o repositório, e guarda. No exemplo: "Com o Git, com um commit por alteração. O repositório está em https://github.com/UTILIZADOR/tier-list-da-primeira-noite."

7. Faz este commit no painel Source Control, com a mensagem `Acrescenta ao README o endereço do GitHub`, e envia-o com Sync Changes. O que deves ver: as setas da barra do fundo ficam sem números. O VS Code enviou com a mesma conta, sem pedir nada.

8. No GitHub, recarrega a página. O que deves ver: o README com a frase nova, e o último commit com o teu nome de utilizador. O GitHub ligou-o à tua conta pelo email privado.

9. No `registo.md`, por baixo do teu email privado, escreve o endereço do repositório e cola a resposta do `git log --oneline -3`. Por baixo, conta por palavras tuas, em três ou quatro frases, o que aconteceu na fase 5. Diz o que mudou na escola com o `git fetch`, e o que só mudou com o `git pull`.

### Paragem 13

O teu site está no GitHub, com o histórico inteiro, e o README diz onde. Daqui em diante, cada aula tem a mesma rotina:

```text
gh auth login      no início
git pull
                   trabalhas, com um commit por alteração
git push
gh auth logout     no fim
```

Se paras aqui, faz a fase 15 antes de saíres.

## Fase 14: A página pessoal

Crias o repositório especial da tua página pessoal e escreves nele uma apresentação do teu trabalho. Rever: [A página pessoal](../02-partilhar-versoes-com-o-github.md#a-página-pessoal).

1. No GitHub, carrega no `+` e em New repository. Em Repository name, escreve o teu nome de utilizador, exatamente igual. O que deves ver: uma mensagem do GitHub a dizer que este repositório é especial.

2. Escolhe Public e, desta vez, liga a opção do README. Carrega em Create repository. O que deves ver: o repositório, com um README que o GitHub escreveu.

3. Na página do repositório, carrega no README e depois no lápis, Edit this file. Apaga todo o texto que lá está. Escreve três ou quatro frases sobre o teu trabalho: o que estás a aprender e o teu site, com o endereço do repositório. A página é pública: não leva o teu nome completo, a escola, a localidade, a idade, uma fotografia tua nem contactos.

4. Carrega em Commit changes... e, na caixa que abre, escreve a mensagem `Apresenta o meu trabalho na página pessoal`. Carrega outra vez em Commit changes. O que deves ver: o README com o teu texto. Fizeste um commit no GitHub, sem passar pelo portátil.

5. Carrega na tua imagem, no canto de cima, e escolhe Your profile. O que deves ver: a tua página pessoal, com o README no topo e o repositório do site na lista.

### Paragem 14

A tua página pessoal apresenta o teu trabalho, e o repositório do site aparece nela.

## Fase 15: Sair do GitHub no fim da aula

Sais do GitHub no portátil e confirmas que não ficou nenhuma sessão aberta. Esta fase faz-se sempre que uma aula acaba, mesmo que ainda vás a meio das outras. Rever: [Sair do GitHub no fim da aula](../02-partilhar-versoes-com-o-github.md#sair-do-github-no-fim-da-aula).

1. No terminal, sai do GitHub e confirma:

   ```powershell
   gh auth logout
   gh auth status
   ```

   Se o `gh` perguntar de que conta sais, escolhe a tua. Se aparecer um erro, vê [Se alguma coisa falhar](#se-alguma-coisa-falhar). O que deves ver: a segunda resposta já não tem o teu nome de utilizador.

2. Fecha todas as janelas privadas do browser. Se ficar uma aberta, a tua conta continua aberta nela.

### Paragem 15

Saíste do GitHub, e o portátil já não tem nenhuma sessão tua. O nome e o email dos teus commits continuam na pasta do site, porque não dão acesso ao GitHub.

## Se alguma coisa falhar

1. Estás na janela e na pasta certas? Olha para o fim da linha do terminal: `treino-escola`, `treino-casa` ou o nome do teu site.
2. O que dizem o `git status` e o `git remote -v`? Lê-os antes de tentares outra coisa.
3. O ficheiro tem uma bolinha no separador? Está por guardar, e o Git ainda não vê a mudança.
4. Falta-te um gesto do VS Code ou do computador? Está no [laboratório 01 de frontend](../../01-frontend/laboratorios/01-web-e-planeamento-laboratorio.md#preparar-o-projeto).
5. O erro é de um commit, como `Author identity unknown` ou `pathspec`? Está no [laboratório do tema 01 do Git](01-guardar-versoes-com-o-git-laboratorio.md#se-alguma-coisa-falhar).

### No treino, da fase 1 à 9

#### O envio é recusado, ou o git pull não sabe juntar

São três mensagens do mesmo problema: `(fetch first)`, `(non-fast-forward)` e `fatal: Need to specify how to reconcile divergent branches.`. O remoto tem commits que tu não tens. Resolve-se assim, sem se perder nada:

```bash
git pull --no-rebase --no-edit
git push
```

Não corras nenhum dos comandos `git config` que as linhas `hint` sugerem. Não precisas deles, e com `--global` mudavam o Git para todos os alunos do portátil.

#### Abriu-se um editor com Merge branch 'main'

Correste o `git pull` sem opções, e o Git mostra a mensagem do commit de junção, já escrita. Não a apagues. No terminal, escreve `:q` e carrega em Enter. Se for um separador do VS Code, fecha-o. A junção fica feita, e falta só o `git push`.

#### fatal: The current branch main has no upstream branch.

Faltou o `-u origin main` no primeiro envio, e o teu `main` ainda não está ligado ao do remoto. É também a causa de `There is no tracking information for the current branch.` Corre `git push -u origin main`.

#### O git pull diz CONFLICT

Mudaste a mesma linha na escola e em casa. Corre o `git merge --abort`, que põe tudo como estava antes do `git pull`, e chama o professor. Os conflitos são o assunto do tema 04 do Git.

#### A pasta github-de-treino.git ficou dentro da treino-escola

Faltou o `../`. Apaga a `github-de-treino.git` que está dentro da `treino-escola` e repete o passo 1 da fase 1. Se já fizeste a fase 2, troca também o endereço, com `git remote set-url origin ../github-de-treino.git`.

#### error: remote origin already exists.

O repositório já tem um remoto `origin`. Vê o endereço com `git remote -v`. Se não for o certo, troca-o com `git remote set-url origin` e o endereço certo.

#### fatal: 'origin' does not appear to be a git repository

Falta o `git remote add origin` da fase 2, ou o da fase 13, na pasta do site. Faz esse passo e repete o envio. Se a mensagem tiver um caminho no lugar de `origin`, o endereço está errado: troca-o com `git remote set-url origin`.

#### fatal: destination path '../treino-casa' already exists

O clone já está feito. Abre essa pasta na segunda janela do VS Code.

#### O Sync Changes mostra um erro

Envia pelo terminal, com `git push`. O envio é o mesmo, e o terminal mostra a mensagem completa.

### No GitHub, da fase 10 à 15

#### O primeiro envio é recusado, na fase 13

O repositório do GitHub não nasceu vazio: ficou ligada a opção do README, do `.gitignore` ou da licença. O `git pull` não resolve, porque os dois históricos não têm nenhum commit em comum. Chama o professor, para apagares o repositório do GitHub e criares outro, vazio, com o mesmo nome. Depois repete o envio.

#### O gh auth status mostra a conta de outra pessoa

Quem usou o portátil antes de ti não saiu do GitHub. Sai dessa conta, com `gh auth logout`, e entra com a tua, como na fase 11. Avisa o professor, para essa pessoa saber que deixou a conta aberta. Se um envio foi recusado com o nome dela, repete-o.

#### O gh auth logout dá um erro

O `gh` não conseguiu falar com o GitHub, e a resposta tem a frase `Local credentials were kept.`: a tua sessão continua no portátil. Corre `gh auth logout --no-revoke`, que não precisa de rede. Depois confirma com o `gh auth status`: o teu nome de utilizador já não pode aparecer.

#### O git push pede para entrares no GitHub

Pede um nome de utilizador no terminal, ou abre uma janela do VS Code para entrares. Não entraste no GitHub, ou já saíste. Não escrevas nada: carrega em Ctrl+C no terminal, ou em Cancel na janela. Entra como na fase 11 e repete o envio. Se o `gh auth status` já mostrar a tua conta, chama o professor, porque o portátil não está preparado.

#### Repository not found

O endereço do remoto tem um erro. Compara o do `git remote -v` com o da página do repositório no GitHub, letra a letra, e corrige-o com `git remote set-url origin`, seguido do endereço certo.

#### O GitHub não aceita o código do gh auth login

O código só serve uma vez, e por pouco tempo. No terminal, carrega em Ctrl+C e repete o passo 3 da fase 11.

#### Entraste na conta na janela que o gh abriu

Essa janela é normal, e a conta ficava aberta para o colega seguinte. Sai da conta nela, no menu da tua imagem, com Sign out, e fecha-a. Depois faz o passo 5 da fase 11.

#### O código do GitHub não chega ao email

Procura na pasta do lixo eletrónico, ou spam. Se não estiver lá, pede ao GitHub para o reenviar, na página onde o escreves.

#### A aula acabou a meio das fases do GitHub

Faz a fase 15 antes de saíres. Na aula seguinte, abre uma janela privada, vai a `github.com` e carrega em Sign in. Se já tinhas feito a fase 11, entra outra vez também no terminal. Depois continua onde paraste.

#### Chama o professor

- O `gh auth login` faz uma pergunta que não é das três, como `Authenticate Git with your GitHub credentials?`. Não respondas, e carrega em Ctrl+C.
- O terminal não conhece o `gh`, mesmo depois de fechares o VS Code e o abrires outra vez.
- O GitHub pede a verificação em dois passos, *two-factor authentication*. Não a ativas sozinho, porque tens de guardar uns códigos de recuperação.

## Desafios

1. Na `treino-escola`, corre o `git log --oneline --graph` e encontra o commit de junção da fase 7. No `registo.md`, escreve o identificador dele e os dos dois commits que ele juntou. Pista: é onde as duas linhas do desenho se voltam a juntar.
2. Clona o repositório dos materiais da disciplina para uma pasta fora da do teu site, com o endereço HTTPS. Depois vê os cinco commits mais recentes, sem fazer commits nessa pasta. Pista: o endereço está no botão verde Code, na página dos materiais no GitHub, e o `git log` aceita `-5`.

## Antes de terminares

O treino:

- [ ] A `treino-escola` e a `treino-casa` têm o mesmo histórico, com o commit de junção, e o `git status` diz `up to date` nas duas.

O teu site no GitHub:

- [ ] O teu site está num repositório público, com o histórico inteiro, e o README diz o endereço dele.
- [ ] O último commit do site tem o teu email privado.
- [ ] O `registo.md` tem o teu nome de utilizador, o teu email privado, o endereço do repositório, o `git log --oneline -3` e a tua explicação da fase 5.

A tua página, e a saída:

- [ ] A tua página pessoal tem o README, sem dados pessoais.
- [ ] O `gh auth status` já não mostra a tua conta, e não há nenhuma janela privada do browser aberta.
- [ ] Entregaste ao professor o `registo.md` e o endereço do repositório do site, como ele indicou.

![Rodapé](../../imagens/rodape.png)
