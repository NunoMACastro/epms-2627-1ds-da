![Cabeçalho](../imagens/cabecalho.png)

# Partilhar versões com o GitHub

Neste guia aprendes a guardar uma cópia do histórico do teu site no GitHub. Envias para lá os commits novos e recebes os que fizeste noutro computador. Vês também como corrigir o último commit antes de o enviar, e como entrar no GitHub no início da aula e sair no fim. O exemplo é o Sobrevive à Noite.

Usa os commits e o histórico do tema 01 do Git. Rever: [Um commit guarda uma alteração com sentido](01-guardar-versoes-com-o-git.md#um-commit-guarda-uma-alteração-com-sentido), [O comando git log mostra o histórico](01-guardar-versoes-com-o-git.md#o-comando-git-log-mostra-o-histórico) e [A identidade do autor](01-guardar-versoes-com-o-git.md#a-identidade-do-autor). Para praticar: [laboratório](laboratorios/02-partilhar-versoes-com-o-github-laboratorio.md) e [ficha de exercícios](exercicios/02-partilhar-versoes-com-o-github-exercicios.md).

## Neste guia

1. [Parte 1: O repositório remoto](#parte-1-o-repositório-remoto)
2. [Parte 2: Enviar e receber commits](#parte-2-enviar-e-receber-commits)
3. [Parte 3: Corrigir o último commit](#parte-3-corrigir-o-último-commit)
4. [Parte 4: O GitHub](#parte-4-o-github)
5. [Parte 5: O GitHub no VS Code](#parte-5-o-github-no-vs-code)
6. [Exemplo guiado: o Sobrevive à Noite em dois computadores](#exemplo-guiado-o-sobrevive-à-noite-em-dois-computadores)

## Parte 1: O repositório remoto

### O histórico fica num só computador

O Sobrevive à Noite está no portátil da escola, com todos os commits na pasta `.git`. A Ana quer continuá-lo em casa. Leva uma cópia numa pen, muda duas páginas e faz commits. Na aula seguinte, o portátil da escola não tem nenhum desses commits. Agora há duas pastas com histórias diferentes, como os ficheiros `site-final`. E se o portátil avariar, perde-se tudo o que só lá estava.

Falta um sítio comum, onde fique o histórico que todos os computadores partilham. É um **repositório remoto**: uma cópia do repositório noutro sítio, quase sempre num servidor na Internet, como o GitHub. O repositório que está no teu computador chama-se **repositório local**.

```mermaid
flowchart LR
    E["Portátil da escola<br>repositório local"] -- "envia" --> R["GitHub<br>repositório remoto"]
    R -- "traz" --> E
    C["Computador de casa<br>repositório local"] -- "envia" --> R
    R -- "traz" --> C
```

O diagrama mostra dois repositórios locais e um remoto. Os dois computadores não falam um com o outro. Cada um envia os commits novos para o remoto e traz de lá os que lhe faltam. É como gravar o jogo num computador e carregar essa gravação noutro.

O erro típico é achar que o remoto se atualiza sozinho, como uma pasta partilhada na nuvem. Nada sai do teu computador nem entra nele sem um comando teu.

### Para treinar, uma pasta faz de GitHub

Antes de usares o GitHub, treinas com um remoto que não precisa de Internet nem de conta: uma pasta do teu computador. Podes enganar-te à vontade.

O comando que a cria é o do tema 01, com a opção `--bare` (em inglês, nu):

```bash
git init --bare -b main ../github-de-treino.git
```

```text
Initialized empty Git repository in C:/Users/aluno/Documents/github-de-treino.git/
```

Um repositório criado com `--bare` tem só o histórico, como se fosse a pasta `.git` sozinha. Não tem pasta de trabalho, e por isso não tem páginas para editar. É assim que o GitHub guarda os repositórios.

O `../` sobe à pasta de cima, como nos caminhos do HTML. A pasta nova fica ao lado da pasta onde estás. O erro típico é esquecê-lo: o remoto nasce dentro do teu site, e o `git status` passa a mostrá-lo em `Untracked files`.

### O remoto tem um nome e um endereço

O repositório local precisa de saber onde está o remoto. Dás-lhe um nome e um endereço com `git remote add`, e confirmas com `git remote -v`:

```bash
git remote add origin ../github-de-treino.git
git remote -v
```

```text
origin	../github-de-treino.git (fetch)
origin	../github-de-treino.git (push)
```

O nome é `origin`, que quer dizer origem, e é o que toda a gente usa para o remoto principal. O endereço aparece duas vezes: uma para trazer commits, `fetch`, e outra para os enviar, `push`.

| O remoto | O endereço |
| --- | --- |
| A pasta de treino | `../github-de-treino.git` |
| O GitHub | `https://github.com/ana-exemplo/sobrevive-a-noite.git` |

Os comandos que vêm a seguir são os mesmos nos dois casos.

O `git remote add` só guarda o nome e o endereço. Não envia nada, e nem confirma se o endereço existe. Se o escreveres mal, só dás por isso no primeiro envio. Corrige-se com `git remote set-url origin`, seguido do endereço certo.

### Clonar copia um repositório inteiro

No computador de casa não há nenhuma cópia do site. **Clonar** é copiar um repositório remoto inteiro para uma pasta nova, com todos os commits. Escreve-se o endereço do remoto e o nome da pasta nova:

```bash
git clone ../github-de-treino.git ../sobrevive-casa
```

```text
Cloning into '../sobrevive-casa'...
done.
```

| | Os ficheiros | O histórico | O remoto `origin` | A identidade |
| --- | --- | --- | --- | --- |
| Clonar | Sim | Sim | Sim | Não |
| Descarregar em ZIP | Sim | Não | Não | Não |
| Fazer `git init` e copiar os ficheiros | Sim | Não, começa vazio | Não | Não |

Num clone, não fazes `git init` nem `git remote add`: já está tudo ligado.

O erro típico é esquecer a identidade. A configuração fica em cada pasta, e o clone não a traz. Num clone novo, configuras outra vez o `user.name` e o `user.email`, antes do primeiro commit. O nome e o email dos commits que já lá estavam não mudam, porque fazem parte deles.

## Parte 2: Enviar e receber commits

### O git push envia os commits

O comando `git push` envia para o remoto os commits que ele ainda não tem. Da primeira vez, diz-se para onde:

```bash
git push -u origin main
```

O `origin` é o remoto, e o `main` é o histórico que se envia. O `-u` liga o teu `main` ao do remoto. Das outras vezes, basta `git push`. A resposta acaba assim, depois de umas linhas com contagens:

```text
To ../github-de-treino.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

A linha `main -> main` diz que o teu `main` foi para o `main` do remoto.

O teu computador guarda o que sabe do remoto com o nome **origin/main**. É o estado do remoto da última vez que os dois falaram. No `git log --oneline`, aparece ao lado do commit onde está:

```text
3b70a38 (HEAD -> main, origin/main) Acrescenta à ficha do Warden que ele sente o toque
96cc6d4 Acrescenta o README da pasta
a5adcd0 Guarda a primeira versão do site
```

O nome `main` está no teu commit mais recente e avança a cada commit novo. O `origin/main` só se mexe quando o teu computador fala com o remoto. Aqui estão no mesmo commit, e por isso o remoto tem tudo o que tu tens.

O erro típico é mudar uma página, correr o `git push` e estranhar a resposta `Everything up-to-date`. O `git push` só envia commits. O que não está num commit fica no teu computador.

<details>
<summary>Para ires mais longe: o que é o [new branch]</summary>

Os históricos com nome, como o `main`, chamam-se ramos, *branches* em inglês. Um repositório pode ter vários, para experimentar uma ideia sem estragar o principal. O `[new branch]` diz que o ramo `main` ainda não existia no remoto e foi criado. Os ramos são o assunto do tema 03 do Git.

</details>

### O git fetch traz os commits sem mexer nos teus ficheiros

A Ana fez um commit em casa e enviou-o. Na escola, o `git status` responde `Your branch is up to date with 'origin/main'.`. Está desatualizado: o `git status` não vai ao remoto. Só compara com o `origin/main` que o portátil guardou da última vez.

Para atualizar o que o computador sabe do remoto, usa-se `git fetch`:

```text
From ../github-de-treino
   3b70a38..20b2947  main       -> origin/main
```

O `origin/main` avançou do commit `3b70a38` para o `20b2947`. Agora o `git status` diz `Your branch is behind 'origin/main' by 1 commit`, e o `git log --oneline origin/main` mostra o commit que veio:

```text
20b2947 (origin/main, origin/HEAD) Acrescenta o que fazer sem cama
3b70a38 (HEAD -> main) Acrescenta à ficha do Warden que ele sente o toque
96cc6d4 Acrescenta o README da pasta
a5adcd0 Guarda a primeira versão do site
```

```mermaid
flowchart LR
    A["3b70a38"] --> B["20b2947"]
    M(["main"]) -.- A
    O(["origin/main"]) -.- B
```

O diagrama mostra onde está cada nome depois do `git fetch`. O `main` ficou no commit antigo, e os ficheiros também. Num clone, e depois do primeiro `git fetch`, aparece também `origin/HEAD`, que não precisa de nada teu.

Para veres o que esse commit muda, antes de o juntares, usa `git diff main origin/main`. Quando o `git status` diz só `behind`, as linhas com `+` são as que vais receber:

```text
         </ol>
+        <p>Se não encontrares ovelhas, passa a noite debaixo de terra.</p>
         <p>Antes de saíres de dia, vê <a href="index.html">que mobs podes encontrar</a>.</p>
```

O erro típico é fazer o `git fetch`, abrir a página e achar que não resultou, porque ela está igual. O commit já está na pasta `.git`. Só entra nos ficheiros com o `git pull`.

### O git pull junta os commits do remoto aos teus

Depois de veres o que vem, juntas os commits ao teu `main` e aos teus ficheiros com `git pull`:

```text
Updating 3b70a38..20b2947
Fast-forward
 primeira-noite.html | 1 +
 1 file changed, 1 insertion(+)
```

O `git pull` faz duas coisas seguidas: um `git fetch`, e depois junta o `origin/main` ao teu `main`. `Fast-forward` quer dizer avançar: como não tinhas commits diferentes, o teu `main` só andou até ao commit novo. As outras linhas dizem que ficheiros mudaram. Se não houver nada novo, responde `Already up to date.`.

Esta tabela segue o commit de casa até aos ficheiros da escola. Diz onde ele já está depois de cada comando:

| Depois de | No `main` de casa | No remoto | No `origin/main` da escola | No `main` e nos ficheiros da escola |
| --- | --- | --- | --- | --- |
| `git commit`, em casa | Sim | Não | Não | Não |
| `git push`, em casa | Sim | Sim | Não | Não |
| `git fetch`, na escola | Sim | Sim | Sim | Não |
| `git pull`, na escola | Sim | Sim | Sim | Sim |

O `git fetch` é olhar antes de mexer. Quando não tens a certeza do que vem, começa por ele.

### Antes de começar, pull; no fim, push

Para o histórico ser um só, há uma rotina para cada sessão de trabalho, em qualquer computador:

1. Antes de começar, `git pull`, para trazeres o que fizeste noutro sítio.
2. Trabalhas e fazes os commits, como no tema 01.
3. No fim, `git push`, para o remoto ficar com tudo.

O que acontece se te esqueceres? A Ana fez um commit na escola e não o enviou. Em casa, fez outro, noutra página, e enviou-o. De volta à escola, o `git push` responde isto:

```text
To ../github-de-treino.git
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../github-de-treino.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally. This is usually caused by another repository pushing to
hint: the same ref. If you want to integrate the remote changes, use
hint: 'git pull' before pushing again.
hint: See the 'Note about fast-forwards' in 'git push --help' for details.
```

O envio foi recusado, `rejected`. O remoto tem um commit que a escola não tem, o de casa. Se o Git aceitasse o envio, esse commit desaparecia. O `(fetch first)` diz o que fazer: trazer primeiro o que lá está.

Para resolver, juntas as duas histórias e envias outra vez:

```bash
git pull --no-rebase --no-edit
git push
```

O `--no-rebase` junta as duas histórias com um commit novo, o **commit de junção**. Tem dois commits antes dele: o teu e o que veio do remoto. O `--no-edit` aceita a mensagem que o Git escreve, `Merge branch 'main' of` e o endereço do remoto, sem abrir o editor.

```mermaid
flowchart LR
    A["Último commit em comum"] --> E["Commit da escola"]
    A --> C["Commit de casa"]
    E --> J["Commit de junção"]
    C --> J
```

O diagrama mostra as duas histórias, que se separam depois do último commit em comum e se voltam a juntar.

O mesmo problema tem três mensagens, conforme o momento em que dás por ele. A correção é sempre a mesma, com os dois comandos de cima:

| A mensagem | Quando aparece |
| --- | --- |
| `! [rejected]` com `(fetch first)` | No `git push`, quando o teu computador ainda não sabe do commit que lhe falta |
| `! [rejected]` com `(non-fast-forward)` | No `git push`, quando já o sabe, porque fizeste `git fetch` |
| `fatal: Need to specify how to reconcile divergent branches.` | No `git pull` sem opções. Nalguns computadores, em vez dela, abre-se um editor com a mensagem da junção já escrita: basta fechá-lo |

O erro típico é copiar da Internet o `git push --force`. Ele envia na mesma e apaga do remoto os commits que não tens. Nunca o uses para resolver um envio recusado.

Com um remoto, o `git status` ganha uma linha que diz o que fazer a seguir:

| O que o `git status` diz | O que quer dizer | O que fazes |
| --- | --- | --- |
| `Your branch is up to date with 'origin/main'.` | Tens o mesmo que o remoto, da última vez que falaste com ele | Nada |
| `Your branch is ahead of 'origin/main' by 1 commit.` | Tens 1 commit que o remoto não tem | `git push` |
| `Your branch is behind 'origin/main' by 1 commit, and can be fast-forwarded.` | O remoto tem 1 commit que tu não tens | `git pull` |
| `Your branch and 'origin/main' have diverged,` | Os dois têm commits que o outro não tem | `git pull --no-rebase --no-edit`, e depois `git push` |

<details>
<summary>Para ires mais longe: o desenho do commit de junção</summary>

O `git log --oneline --graph` desenha o histórico com linhas, como o diagrama. Depois da junção do exemplo guiado, mais abaixo, é este:

```text
*   0dbfb16 (HEAD -> main) Merge branch 'main' of ../github-de-treino
|\  
| * 08fce27 (origin/main, origin/HEAD) Diz que o Warden também sente o que atiras
* | e91d2b8 Muda o título da página dos mobs
|/  
* 20b2947 Acrescenta o que fazer sem cama
* 3b70a38 Acrescenta à ficha do Warden que ele sente o toque
```

As duas linhas separam-se depois do `20b2947` e voltam a juntar-se no commit de junção. O tema 03 do Git explica as junções.

</details>

## Parte 3: Corrigir o último commit

### O git commit --amend substitui o último commit

A Ana mudou a dica do Esqueleto e fez o commit com a mensagem "Muda a dica do Creeper". Um commit novo só para corrigir a mensagem deixava dois commits para uma só alteração. O comando `git commit --amend` substitui o último commit por um corrigido:

```bash
git commit --amend -m "Muda a dica do Esqueleto"
```

```text
[main 6f05adf] Muda a dica do Esqueleto
 Date: Thu Dec 10 10:45:00 2026 +0000
 1 file changed, 1 insertion(+), 1 deletion(-)
```

O commit corrigido tem a mensagem nova e um identificador novo. A linha `Date` mostra a data do commit original, que se mantém. Para juntares um ficheiro esquecido, fazes o `git add` dele e corres o mesmo comando, com o `-m` e a mensagem.

O `--amend` só se usa num commit que ainda não enviaste. O `git status` diz-te se podes:

| O `git status` diz | O último commit | O que fazes |
| --- | --- | --- |
| `Your branch is ahead of 'origin/main' by 1 commit.` | Só existe no teu computador | `git commit --amend` |
| `Your branch is up to date with 'origin/main'.` | Já foi enviado | Um commit novo com a correção. Se o erro for só na mensagem, fica como está |

O erro típico é usá-lo depois do `git push`. O remoto fica com o commit antigo e tu com outro no lugar dele, e o envio seguinte é recusado, com `(non-fast-forward)`. Se só mudaste a mensagem, resolve-se como os outros, e o histórico fica com os dois commits. Se mudaste linhas já enviadas, pode dar um conflito: chama o professor.

## Parte 4: O GitHub

### A conta e o email privado

O GitHub é o remoto que vais usar a sério. Cada aluno cria a sua conta na aula, em `github.com`, com o email da escola, se o tiver, ou com um email seu. O GitHub pede:

| O que pede | Quem vê | O cuidado a ter |
| --- | --- | --- |
| O email | Só tu | Tem de ser um que consigas abrir na aula |
| Uma palavra-passe | Só tu | Não a dás a ninguém, nem a escreves num ficheiro do portátil. Guarda-a no teu telemóvel ou num papel, em casa |
| Um **nome de utilizador**, como `ana-exemplo` | Toda a gente: aparece no endereço da tua conta | Sem a data de nascimento, a escola nem a morada |

Na escola, abre o GitHub numa janela privada do browser, com Ctrl+Shift+N no Chrome e no Edge. Quando fechas todas as janelas privadas, o browser esquece o início de sessão, e o colega seguinte não fica com a tua conta aberta.

Os commits que envias são públicos, com o nome e o email do autor. Para o teu email verdadeiro não ficar no histórico, o GitHub dá-te um **email privado**. Não recebe mensagens e só serve para os commits. Tem um número teu e o teu nome de utilizador. No repositório do teu site, põe-no no lugar do email `example.com` do tema 01:

```bash
git config user.email "12345678+ana-exemplo@users.noreply.github.com"
```

Os commits antigos ficam com o email `example.com`, porque um commit não muda depois de feito. Os novos levam o email privado, e o GitHub liga-os à tua conta.

O erro típico é pôr aqui o email com que criaste a conta. O commit funciona na mesma, mas o teu email verdadeiro fica público, e num commit já enviado já não o tiras.

### A página pessoal

A tua conta tem uma **página pessoal**, no endereço `github.com/` seguido do teu nome de utilizador. Mostra os teus repositórios públicos e os dias em que fizeste commits.

Um repositório com o mesmo nome que o teu nome de utilizador, como `ana-exemplo/ana-exemplo`, é especial: o README dele aparece no topo da página pessoal. É aí que te apresentas, com o que estás a aprender e os sites que fizeste.

A página é pública. Os commits do site já dizem o teu nome e apelido, como autor do trabalho. Na página, não acrescentas mais nada sobre ti: nem o nome completo, nem a escola, a localidade, a idade, uma fotografia tua ou contactos. Escreve sobre o teu trabalho.

### Um repositório no GitHub

No GitHub, cada projeto tem o seu repositório, criado no botão `+`, no canto de cima, com New repository. Escolhes isto:

| O GitHub pergunta | O que escolhes | Porquê |
| --- | --- | --- |
| Repository name | O nome da pasta do site, como `sobrevive-a-noite` | É mais fácil saber qual é qual |
| Public ou Private | Public | O teu site vai ser publicado a partir dele, no tema 09 de frontend. Toda a gente pode ver, mas só envia quem tu autorizares |
| README, `.gitignore` e licença | Nada, tudo desligado | O teu site já tem os dois primeiros |

O erro típico é ligar uma destas três opções. O GitHub faz um primeiro commit que o teu repositório local não tem, e o teu primeiro envio é recusado. Aqui, o `git pull` não resolve, porque os dois históricos não têm nenhum commit em comum. Apaga-se o repositório do GitHub e cria-se outro, vazio.

Depois de criado, o repositório vazio mostra a página Quick setup, com o endereço dele. Deixa escolhido HTTPS, ao lado de SSH. O endereço tem esta forma:

```text
https://github.com/ana-exemplo/sobrevive-a-noite.git
```

### Entrar no GitHub no início da aula

Quando envias commits, o GitHub tem de saber que és mesmo tu. Nos portáteis da escola, todos os alunos usam a mesma conta do Windows. Uma conta do GitHub que fica aberta serve a quem usar o portátil a seguir. Por isso, entras no início da aula e sais no fim, como no email.

Entras com a **GitHub CLI**, o programa `gh`, a ferramenta oficial do GitHub para o terminal. O professor já a instalou nos portáteis:

```powershell
gh auth login
```

Primeiro aparecem três perguntas, em inglês. A ordem pode mudar com a versão do `gh`. Em cada uma, a resposta certa já vem escolhida, e basta carregar em Enter:

| O que o `gh` pergunta | A resposta já escolhida |
| --- | --- |
| Onde tens a conta | GitHub.com |
| Que endereços o Git usa com o GitHub | HTTPS |
| Como entras | A que tem a palavra *browser* |

Se aparecer outra, como `Authenticate Git with your GitHub credentials?`, o portátil não está preparado: não respondas e chama o professor.

A seguir, o `gh` mostra um **código de uso único**, que só serve desta vez, e espera por um Enter. O browser abre-se numa janela normal: fecha-a sem entrar na conta, porque ali ela ficava aberta para o colega seguinte.

Depois, abre `github.com/login/device` numa janela privada, ou no telemóvel. Entra na tua conta, escreve lá o código e confirma.

No fim, confirma que a sessão é a tua:

```powershell
gh auth status
```

Tem de aparecer o teu nome de utilizador. Daí em diante, o `git push` e o painel Source Control enviam com a tua conta, sem te pedirem mais nada.

Em casa, num computador só teu, a GitHub CLI instala-se a partir da página oficial, `cli.github.com`, e entras da mesma maneira. Aí aparece também uma pergunta sobre o Git, e carregas em Enter, como nas outras.

### Sair do GitHub no fim da aula

No fim da aula, sais do GitHub e confirmas que não ficou nenhuma sessão aberta:

```powershell
gh auth logout
gh auth status
```

Se houver mais de uma conta ligada no portátil, o `gh auth logout` pergunta de qual sais: escolhe a tua. Depois, o `gh auth status` já não mostra o teu nome de utilizador.

Sair é responsabilidade tua. Quem se esquece deixa a conta aberta a quem usar o portátil a seguir, que pode enviar commits para os teus repositórios e mudá-los. Na escola, a rotina completa é `gh auth login`, `git pull`, os commits, `git push` e `gh auth logout`.

O erro típico é confundir a sessão com a identidade dos commits. O nome e o email que configuraste na pasta ficam escritos em cada commit, mas não dão acesso ao GitHub. Entrar e sair não lhes mexe.

### O primeiro envio para o GitHub

Com a sessão aberta, ligas o repositório do site ao GitHub e envias, como no treino:

```bash
git remote add origin https://github.com/UTILIZADOR/REPOSITORIO.git
git push -u origin main
```

No lugar de `UTILIZADOR` e de `REPOSITORIO` ficam o teu nome de utilizador e o nome do repositório, como no endereço da página Quick setup. O envio acaba com `main -> main`, como no treino. No GitHub, ao recarregar a página do repositório, aparecem os teus ficheiros e os teus commits.

Das outras vezes, com a sessão aberta, basta `git push`.

## Parte 5: O GitHub no VS Code

### O painel Source Control com um remoto

Num repositório com remoto, o painel Source Control também envia e traz commits:

| No terminal | No VS Code |
| --- | --- |
| `git pull`, e a seguir `git push` | Synchronize Changes, o ícone das duas setas em círculo, na barra do fundo, ao lado de `main` |
| O mesmo, depois de um commit no painel | O botão azul Sync Changes, com o número de commits por enviar |
| `ahead` e `behind`, no `git status` | Os números ao lado desse ícone: a seta para cima conta os que vais enviar, e a seta para baixo os que vais receber |
| `git log --oneline` | A secção Graph, com as etiquetas `main` e `origin/main` |

Com o GitHub, o VS Code envia com a conta com que entraste no `gh auth login`, sem pedir nada.

Quatro perguntas e botões pedem cuidado, porque a escolha fica no VS Code para todos os colegas que usam o portátil:

| O que aparece | O que fazes |
| --- | --- |
| `This action will pull and push commits from and to "origin/main".` | OK, e nunca OK, Don't Show Again |
| `Would you like Visual Studio Code to periodically run "git fetch"?` | No. O `git fetch` fazes tu, quando quiseres ver o que há de novo |
| Publish Branch, num repositório sem remoto | Não carregues. Abre outro início de sessão no GitHub, dentro do VS Code, e o `gh auth logout` não sai dele |
| Uma janela a pedir para entrares no GitHub, depois de um envio | Cancel. É o mesmo início de sessão. Falta o `gh auth login` |

## Exemplo guiado: o Sobrevive à Noite em dois computadores

Neste exemplo, a Ana trabalha na escola e em casa, e resolve um envio recusado. Começa na pasta `sobrevive-a-noite` do exemplo guiado do tema 01, com os três commits. Uma pasta faz de GitHub, e um clone dela faz de computador de casa. Cada computador é uma janela do VS Code.

### Passo 1: O remoto e o primeiro envio

Na escola, com a pasta `sobrevive-a-noite` aberta:

```bash
git init --bare -b main ../github-de-treino.git
git remote add origin ../github-de-treino.git
git push -u origin main
git status
```

O envio acaba em `branch 'main' set up to track 'origin/main'.`, e o `git status` responde `Your branch is up to date with 'origin/main'.`. O remoto tem os três commits.

### Passo 2: O computador de casa

```bash
git clone ../github-de-treino.git ../sobrevive-casa
```

A Ana abre uma janela nova do VS Code, com New Window, no menu File, e abre lá a pasta `sobrevive-casa`. No terminal dela, configura a identidade, que o clone não traz:

```bash
git config user.name "Ana Exemplo"
git config user.email "ana.exemplo@example.com"
git log --oneline
```

O `git log` mostra os mesmos três commits, com `(HEAD -> main, origin/main, origin/HEAD)` no mais recente.

### Passo 3: Um commit em casa

Em `primeira-noite.html`, por baixo da lista "Antes de escurecer", a Ana acrescenta:

```html
<p>Se não encontrares ovelhas, passa a noite debaixo de terra.</p>
```

Depois guarda num commit e envia:

```bash
git add primeira-noite.html
git commit -m "Acrescenta o que fazer sem cama"
git status
git push
```

Antes do envio, o `git status` diz `Your branch is ahead of 'origin/main' by 1 commit.`. O `git push` acaba em `3b70a38..20b2947  main -> main`: o remoto avançou de um commit para o outro.

### Passo 4: De volta à escola

```bash
git status
git fetch
git status
git diff main origin/main
git pull
```

O primeiro `git status` diz `up to date`, porque o portátil ainda não falou com o remoto. Depois do `git fetch`, diz `behind 'origin/main' by 1 commit`. O `git diff` mostra a frase da Ana, com `+` à frente. Era o que ela esperava, e o `git pull` junta-a com um `Fast-forward`. A `primeira-noite.html` da escola já tem a frase.

### Passo 5: Um envio recusado

Na escola, a Ana muda o `h1` do `index.html` para "Quem te pode encontrar esta noite". Faz o commit e esquece-se de o enviar:

```bash
git add index.html
git commit -m "Muda o título da página dos mobs"
```

Em casa, o `git pull` responde `Already up to date.`, porque o remoto não sabe do commit da escola. A Ana muda o primeiro item de "Como te encontra", em `warden.html`, e envia:

```html
<li>É cego, mas sente as vibrações dos teus passos e do que atiras.</li>
```

```bash
git add warden.html
git commit -m "Diz que o Warden também sente o que atiras"
git push
```

De volta à escola, o `git push` é recusado, com `(fetch first)`. A Ana junta as duas histórias e envia:

```bash
git pull --no-rebase --no-edit
git push
```

```text
Merge made by the 'ort' strategy.
 warden.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

A escola fica com o título novo e com a frase do Warden, e o remoto também. O histórico ganhou o commit de junção `0dbfb16`, `Merge branch 'main' of ../github-de-treino`.

### Passo 6: Um commit corrigido

Na escola, a Ana muda a dica do Esqueleto, no `index.html`, para "Acerta-te de longe. Põe um bloco entre os dois.". Faz o commit e repara que escreveu o nome do mob errado:

```bash
git add index.html
git commit -m "Muda a dica do Creeper"
git status
```

O `git status` diz `ahead of 'origin/main' by 1 commit`. O commit ainda não saiu do portátil, e por isso pode ser corrigido:

```bash
git commit --amend -m "Muda a dica do Esqueleto"
git log --oneline -2
git push
```

O `-2` mostra só os dois últimos commits:

```text
6f05adf (HEAD -> main) Muda a dica do Esqueleto
0dbfb16 (origin/main, origin/HEAD) Merge branch 'main' of ../github-de-treino
```

O commit com a mensagem errada desapareceu, e o remoto nunca o teve.

## Erros frequentes

As mensagens de erro que aparecem no terminal enquanto trabalhas estão no laboratório, em [Se alguma coisa falhar](laboratorios/02-partilhar-versoes-com-o-github-laboratorio.md#se-alguma-coisa-falhar). Estes não parecem erros, ou só se notam mais tarde:

| O que vês | Porque acontece | Como se corrige |
| --- | --- | --- |
| O `git push` responde `Everything up-to-date`, e a mudança não chegou ao GitHub | A mudança não está num commit | Vê o `git status`, faz o commit e envia outra vez |
| O `git status` diz `up to date`, mas no GitHub há commits que não tens | O `git status` não vai ao remoto | `git fetch`, e depois o `git status` |
| No GitHub, os teus commits aparecem sem ligação à tua conta | O email da pasta não é o teu email privado | Configura o email privado. Os commits novos já ficam ligados |
| O `gh auth status` mostra o nome de outra pessoa | Quem usou o portátil antes de ti não saiu | `gh auth logout`, e entras com a tua conta. Avisa o professor |

## Palavras novas deste guia

- Repositório remoto: uma cópia do repositório noutro sítio, como o GitHub, com o histórico que os vários computadores partilham.
- Repositório local: o repositório que está no teu computador.
- Clonar: copiar um repositório remoto inteiro para uma pasta nova, com todos os commits e o remoto já configurado.
- origin/main: o estado do `main` do remoto da última vez que o teu computador falou com ele.
- Commit de junção: um commit que junta duas histórias, com dois commits antes dele.
- Nome de utilizador: o nome da tua conta do GitHub, que aparece em todos os endereços dela.
- Email privado: o email que o GitHub te dá para os commits, que não recebe mensagens.
- Página pessoal: a página pública da tua conta do GitHub, com os teus repositórios.
- GitHub CLI: o programa `gh`, a ferramenta oficial do GitHub para o terminal, com que entras e sais do GitHub.
- Código de uso único: o código que o `gh auth login` mostra, e que escreves no GitHub para ligar o portátil à tua conta. Só serve uma vez.
- Sessão: o tempo em que o portátil está ligado à tua conta do GitHub, desde que entras até saíres.

Os comandos novos e o que fazem:

- `git init --bare -b main`: cria um repositório só com o histórico, sem pasta de trabalho.
- `git remote add origin`: dá ao repositório um remoto chamado `origin`, com o endereço que vem a seguir. `git remote -v`: mostra os remotos. `git remote set-url origin`: troca o endereço.
- `git clone`: copia um repositório remoto inteiro para uma pasta nova.
- `git push -u origin main`: envia os commits e liga o `main` ao do remoto. Depois, basta `git push`.
- `git fetch`: traz os commits do remoto, sem mexer nos teus ficheiros.
- `git diff main origin/main`: mostra o que os commits trazidos mudam.
- `git pull`: traz os commits do remoto e junta-os ao teu `main` e aos teus ficheiros. `git pull --no-rebase --no-edit`: junta duas histórias com um commit de junção.
- `git commit --amend -m "mensagem"`: substitui o último commit, ainda não enviado, por um corrigido.
- `gh auth login`: entra no GitHub com a tua conta, no início da aula. `gh auth status`: mostra com que conta o portátil está ligado. `gh auth logout`: sai do GitHub, no fim da aula.

## O que vem a seguir

No tema 04 de frontend, Responsividade e Grid, adaptas o teu site a ecrãs estreitos e largos, e envias cada passo para o GitHub.

## Para saber mais

- Scott Chacon e Ben Straub, [Pro Git](https://git-scm.com/book/pt-br/v2), em português do Brasil: a secção 2.5 do livro oficial do Git, "Trabalhando com Repositórios Remotos".
- GitHub Docs, [Início rápido da CLI GitHub](https://docs.github.com/pt/github-cli/github-cli/quickstart), em português do Brasil: a instalação da GitHub CLI e o `gh auth login`.
- GitHub CLI, [manual do gh auth login](https://cli.github.com/manual/gh_auth_login), em inglês: as perguntas e as opções do comando.

![Rodapé](../imagens/rodape.png)
