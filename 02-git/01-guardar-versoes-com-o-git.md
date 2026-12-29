![Cabeçalho](../imagens/cabecalho.png)

# Guardar versões com o Git

Neste guia aprendes a guardar versões do teu site com o Git, cada uma com uma frase que diz o que mudou. Vês por onde passa uma alteração até ficar guardada, e como desfazer um engano antes disso. No fim, fazes o mesmo com os botões do VS Code. O exemplo é o Sobrevive à Noite.

Usa a pasta do teu site e os caminhos entre pastas. Rever: [Caminhos relativos](../01-frontend/02-html-e-semantica.md#caminhos-relativos) e [Passo 2: A pasta e os nomes dos ficheiros](../01-frontend/02-html-e-semantica.md#passo-2-a-pasta-e-os-nomes-dos-ficheiros). Para praticar: [laboratório](laboratorios/01-guardar-versoes-com-o-git-laboratorio.md) e [ficha de exercícios](exercicios/01-guardar-versoes-com-o-git-exercicios.md).

## Neste guia

1. [Parte 1: O controlo de versões](#parte-1-o-controlo-de-versões)
2. [Parte 2: O Git no teu computador](#parte-2-o-git-no-teu-computador)
3. [Parte 3: As três zonas](#parte-3-as-três-zonas)
4. [Parte 4: O primeiro commit](#parte-4-o-primeiro-commit)
5. [Parte 5: Depois do primeiro commit](#parte-5-depois-do-primeiro-commit)
6. [Parte 6: O Git no VS Code](#parte-6-o-git-no-vs-code)
7. [Exemplo guiado: o Sobrevive à Noite no Git](#exemplo-guiado-o-sobrevive-à-noite-no-git)

## Parte 1: O controlo de versões

### Guardar cópias não chega

Esta é a pasta de um trabalho de grupo ao fim de uma semana:

```text
trabalho/
├── site.html
├── site-final.html
├── site-final-a-serio.html
└── site-final-2-corrigido-pelo-joao.html
```

Qual é a versão boa? O que mudou entre a segunda e a terceira? E se o João corrigiu uma cópia antiga, as correções dos outros perderam-se.

Para isto existe o **controlo de versões**: guardar as versões de uma pasta com um programa próprio. Sempre que lhe pedes, ele guarda os ficheiros como estão, com a data, o autor e uma frase que diz o que mudou. Cada versão guardada chama-se um **commit**, uma palavra inglesa que se usa como está. É como gravar um jogo antes do boss: se correr mal, sabes de onde partiste.

O ficheiro tem sempre o mesmo nome, `site.html`, e as versões antigas ficam todas guardadas.

O erro típico é achar que isto substitui uma cópia de segurança. As versões ficam dentro da própria pasta, e se o disco avariar perdem-se com ela. Para isso serve uma cópia numa pen, que guarda a pasta noutro sítio.

### O Git e o GitHub não são a mesma coisa

| | Git | GitHub |
| --- | --- | --- |
| O que é | Um programa, instalado no computador | Um site |
| Para que serve | Guarda as versões da tua pasta | Guarda cópias de pastas com Git, para as partilhar e trabalhar em equipa |
| Precisa de Internet? | Não | Sim |
| Quando o usas | Neste tema | No tema 02 do Git |

Os materiais da disciplina, de onde descarregaste os exemplos, estão no **GitHub**. O **Git** é o programa que vais usar agora, e trabalha na tua pasta mesmo sem rede.

## Parte 2: O Git no teu computador

### O terminal recebe comandos

O Git usa-se no terminal, como os programas de Python em Fundamentos de Programação: escreves um comando, carregas em Enter e lês a resposta.

O terminal do VS Code abre-se no menu Terminal, com New Terminal, já dentro da pasta que tens aberta. No Windows, a linha onde escreves começa por `PS` e pelo caminho da pasta, como `PS C:\Users\aluno\Documents\sobrevive-a-noite>`. No Mac, acaba num sinal `%`.

Um comando do Git começa pela palavra `git`, seguida do que queres que ele faça. Este pergunta-lhe a versão:

```bash
git --version
```

A resposta é uma linha como `git version 2.51.0.windows.1`. As palavras que começam por hífens, como `--version`, são opções. Os comandos escrevem-se em minúsculas e com os espaços no sítio, e as respostas vêm em inglês.

O erro típico é escrever um comando com o terminal noutra pasta. O Git trabalha na pasta que está no fim dessa linha: lê-a antes de carregares em Enter.

<details>
<summary>Para ires mais longe: instalar o Git no teu computador</summary>

Nos portáteis da escola, o professor já instalou o Git.

No Windows, abre `https://git-scm.com/downloads/win`, descarrega a versão mais recente e abre o instalador. As respostas que já vêm escolhidas servem, e por isso basta carregar em Next em todos os ecrãs. Há uma que ajuda mudar: no ecrã "Choosing the default editor used by Git", escolhe "Use Visual Studio Code as Git's default editor".

No Mac, abre o Terminal e escreve `git --version`. Se o Git não estiver instalado, o macOS oferece-se para instalar as ferramentas de linha de comandos, que o trazem. Carrega em Instalar e espera que acabe.

Nos dois, confirmas que ficou instalado com `git --version`.

</details>

### Um repositório é uma pasta com memória

Para o Git guardar as versões de uma pasta, abres a pasta no VS Code, abres o terminal e escreves:

```bash
git init -b main
```

```text
Initialized empty Git repository in C:/Users/aluno/Documents/sobrevive-a-noite/.git/
```

A resposta quer dizer "criei um repositório vazio" e diz onde. Um **repositório** é a pasta de sempre, com uma pasta escondida lá dentro, a `.git`, onde o Git guarda todas as versões:

```text
sobrevive-a-noite/
├── .git/                 a memória do Git, escondida
├── imagens/
├── README.md
├── index.html
├── primeira-noite.html
└── warden.html
```

O `init` (de *initialize*, iniciar) cria a pasta `.git`. O `-b main` dá o nome `main` ao histórico, o mesmo nome que o GitHub usa.

O `git init` faz-se uma só vez em cada pasta. Na `.git` nunca se mexe: apagá-la apaga todas as versões, e a pasta volta a ser uma pasta normal.

O erro típico é fazer o `git init` com outra pasta aberta no VS Code, como a dos materiais da disciplina, ou com nenhuma. O repositório fica no sítio errado, com ficheiros que não são do site.

## Parte 3: As três zonas

### A pasta de trabalho, a área de preparação e o histórico

Acrescentaste uma dica à ficha do Warden e começaste a mudar a página dos mobs, que ainda está a meio. Queres guardar a dica, mas não a outra página. Se o Git guardasse tudo o que mudou, guardava as duas coisas juntas.

Por isso, cada alteração passa por três zonas:

- a pasta de trabalho é a pasta que vês e editas no VS Code;
- a **área de preparação** guarda uma cópia do que vai entrar no próximo commit;
- o **histórico** é a sequência dos commits guardados, dentro da pasta `.git`.

```mermaid
flowchart LR
    T["Pasta de trabalho<br>os ficheiros que editas"] -- "git add" --> P["Área de preparação<br>o que entra no próximo commit"]
    P -- "git commit" --> H["Histórico<br>os commits guardados"]
```

É como tirar uma fotografia de grupo. O `git add` escolhe quem entra no enquadramento, e o `git commit` carrega no botão. No caso de cima, pões só a ficha do Warden na área de preparação e guardas:

| Depois de | `warden.html` | `index.html` |
| --- | --- | --- |
| Mudar os dois ficheiros | Só na pasta de trabalho | Só na pasta de trabalho |
| `git add warden.html` | Na área de preparação | Só na pasta de trabalho |
| `git commit` | No histórico | Só na pasta de trabalho |

O erro típico é achar que o `git add` já pôs a alteração no histórico. Só a preparou: enquanto não fizeres o commit, o histórico não muda.

### O comando git status diz em que zona está cada ficheiro

O `git status` diz em que zona está cada ficheiro. É o comando que mais vais usar: antes de cada comando, para saberes de onde partes, e depois, para confirmares o que mudou.

Logo a seguir ao `git init`, a resposta é esta:

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	imagens/
	index.html
	primeira-noite.html
	warden.html

nothing added to commit but untracked files present (use "git add" to track)
```

`On branch main` quer dizer que estás no histórico chamado `main`. `No commits yet` quer dizer que ainda não há commits. Depois vêm os ficheiros, em grupos. As linhas entre parênteses são sugestões do Git, com o comando que muda os ficheiros de grupo.

| O que o Git escreve | O que quer dizer | Onde está a alteração |
| --- | --- | --- |
| `Untracked files` | Ficheiros novos, que o Git ainda não segue | Só na pasta de trabalho |
| `Changes to be committed` | O que vai entrar no próximo commit | Na área de preparação |
| `Changes not staged for commit` | Ficheiros seguidos, mudados e ainda não preparados | Só na pasta de trabalho |
| `nothing to commit, working tree clean` | Nada mudou desde o último commit | Está tudo no histórico |

Um ficheiro passa a ser **seguido** quando o juntas pela primeira vez com o `git add`. Daí em diante, o Git diz-te sempre que ele muda. Dentro dos grupos, `new file` é um ficheiro novo, e `modified` é um ficheiro mudado.

O erro típico é não ler a resposta até ao fim. O último grupo é muitas vezes o do ficheiro que te esqueceste de juntar.

## Parte 4: O primeiro commit

### A identidade do autor

Cada commit guarda quem o fez. Antes do primeiro commit numa pasta, dizes ao Git quem és:

```bash
git config user.name "Ana Exemplo"
git config user.email "ana.exemplo@example.com"
```

O Git não responde nada quando corre bem. O valor vai entre aspas, por causa do espaço. Para confirmares, `git config user.name`, sem valor, mostra o nome guardado.

| Na pasta | O nome | O email |
| --- | --- | --- |
| De um repositório de treino | Inventado, como no exemplo | Inventado, a acabar em `@example.com` |
| Do teu site | O teu nome e apelido | `nome.apelido@example.com`, com o teu nome e apelido sem acentos |

Um **repositório de treino** é uma cópia de uma pasta só para experimentar, que podes estragar à vontade. O domínio `example.com` existe só para exemplos. Assim, o teu email verdadeiro não fica no histórico, que mais tarde vai ser público no GitHub.

Sem identidade, o commit falha. Num Mac, o Git pode usar o nome da conta do computador, sem te perguntar nada. Por isso, a identidade configura-se sempre antes do primeiro commit.

Escritos assim, os comandos guardam a identidade só nesta pasta, e por isso repetem-se em cada repositório novo. O erro típico é copiar da Internet, ou da própria mensagem de erro do Git, a forma com `--global`. Essa guarda a identidade para o computador inteiro, e num portátil partilhado o teu nome ia parar aos commits do colega seguinte.

### O .gitignore diz o que fica de fora

O sistema operativo cria às vezes ficheiros que não são teus: o Windows cria `Thumbs.db` e `desktop.ini`, e o Mac cria `.DS_Store`. Não devem entrar no histórico.

O ficheiro `.gitignore`, na pasta do repositório, diz ao Git o que ignorar, um nome por linha. As linhas que começam por `#` são comentários:

```text
# Ficheiros que o sistema operativo cria sozinho e que não fazem parte do site.
.DS_Store
Thumbs.db
desktop.ini
```

Um ficheiro ignorado não aparece no `git status` e não entra nos commits, mesmo que exista na pasta.

O erro típico é fazê-lo tarde. O `.gitignore` só vale para os ficheiros que o Git ainda não segue: um que já entrou num commit continua a ser seguido. Por isso, faz-se antes do primeiro commit. O outro engano é o nome. Começa por um ponto e não tem extensão, e um `.gitignore.txt` não serve. Cria-o no VS Code, que mostra o nome todo.

### O comando git add escolhe o que entra no commit

O `git add` põe ficheiros na área de preparação. A seguir vão os nomes, separados por espaços, e o nome de uma pasta junta tudo o que ela tem:

```bash
git add .gitignore index.html primeira-noite.html warden.html imagens
```

A pasta tem também um `README.md`, que não está no comando. Antes de leres a tabela, prevê: em que grupo do `git status` fica ele?

| Ficheiro | Grupo no `git status` | Onde está |
| --- | --- | --- |
| `index.html` e os outros do comando | `Changes to be committed`, com `new file` | Na área de preparação |
| `README.md` | `Untracked files` | Só na pasta de trabalho |

O `git add` copia o ficheiro como está nesse momento. Se o mudares depois, a mudança nova não entra. Neste exemplo, mudou-se a frase do `index.html`, fez-se o `git add` e só depois se mudou o título:

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   index.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   index.html
```

O mesmo ficheiro aparece nos dois grupos: a frase está preparada, e o título não. Um commit feito agora levava só a frase. Para levar as duas, repete-se o `git add`.

O erro típico é juntar tudo sem olhar. Junta os ficheiros pelo nome e confirma com o `git status`.

<details>
<summary>Para ires mais longe: o git add com um ponto</summary>

O comando `git add .`, com um ponto, junta de uma vez todos os ficheiros novos e mudados da pasta onde estás. É rápido, mas leva também o que não querias, como um ficheiro de testes esquecido. Quem o usa vê sempre o `git status` antes. Nas aulas, juntamos os ficheiros pelo nome.

</details>

### Um commit guarda uma alteração com sentido

O `git commit` guarda no histórico o que está na área de preparação. O `-m` (de *message*) dá a mensagem, entre aspas:

```bash
git commit -m "Guarda a primeira versão do site"
```

```text
[main (root-commit) a5adcd0] Guarda a primeira versão do site
 16 files changed, 267 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 imagens/catalisador.svg
 ...
 create mode 100644 imagens/sol.svg
 create mode 100644 index.html
 create mode 100644 primeira-noite.html
 create mode 100644 warden.html
```

O `main` é o histórico, e `root-commit` diz que é o primeiro commit. O código a seguir identifica-o, e o teu vai ser outro. A segunda linha conta os ficheiros e as linhas. Depois vem um `create mode` por cada ficheiro novo. As reticências são nossas, no lugar de dez dos desenhos.

A mensagem é para quem ler o histórico daqui a um mês, que podes ser tu:

| Não diz nada | Diz o que mudou, e onde |
| --- | --- |
| "update" | "Corrige a vida do Enderman na página dos mobs" |
| "alterações" | "Acrescenta a ficha do Warden" |
| "agora é que é" | "Tira o som da página dos mobs" |

Começa por um verbo, como "Acrescenta", "Corrige", "Muda" ou "Tira".

Cada commit leva uma só alteração com sentido. Uma dica na ficha do Warden e um rodapé novo na página inicial são dois commits. O erro típico é o commit do fim do dia, que leva tudo o que se fez. O contrário também não serve: um commit por cada linha é igualmente difícil de ler.

## Parte 5: Depois do primeiro commit

### O comando git diff mostra o que mudou

O `git status` diz que um ficheiro mudou, mas não diz o quê. Isso diz o `git diff` (de *difference*, diferença). Aqui, a ficha do Warden ganhou uma linha:

```text
diff --git a/warden.html b/warden.html
index e2a3ec8..04514be 100644
--- a/warden.html
+++ b/warden.html
@@ -43,6 +43,7 @@
             <li>É cego, mas sente as vibrações dos teus passos.</li>
             <li>De perto, também te cheira.</li>
             <li>Se andares agachado, não fazes vibrações.</li>
+            <li>Se lhe tocares, sabe logo onde estás.</li>
           </ul>
         </section>
 
```

As duas primeiras linhas não precisas de as ler. As linhas `---` e `+++` dizem o ficheiro, e a linha com `@@` diz onde está a mudança, perto da linha 43. As linhas sem sinal não mudaram: estão lá para dar contexto. Uma linha com `+` foi acrescentada, e uma com `-` foi apagada. Uma linha alterada aparece duas vezes, a antiga com `-` e a nova com `+`.

O `git diff` tem duas formas, uma para cada zona. Na segunda, `--staged` quer dizer preparado:

| Depois de | `git diff` mostra | `git diff --staged` mostra |
| --- | --- | --- |
| Mudar e guardar o `warden.html` | A linha nova | Nada |
| `git add warden.html` | Nada | A linha nova |
| `git commit` | Nada | Nada |

O `git diff` mostra o que mudaste e ainda não preparaste. O `git diff --staged` mostra o que vai entrar no próximo commit. Vê sempre este antes de um commit, porque é a última vez que confirmas o que vai ficar guardado.

Quando a resposta não cabe no terminal, a última linha é `:` ou `(END)`. As setas mostram o resto, e a tecla `q` sai.

O erro típico é ver o `git diff` vazio depois do `git add` e achar que a alteração se perdeu. Está na área de preparação. Um ficheiro novo, que o Git ainda não segue, também não aparece no `git diff`: só no `git status`.

### O comando git log mostra o histórico

O `git log` mostra os commits, do mais recente para o mais antigo:

```text
commit 96cc6d489b88db55570e7034a33c176eeea7bf2f (HEAD -> main)
Author: Ana Exemplo <ana.exemplo@example.com>
Date:   Thu Nov 26 10:11:00 2026 +0000

    Acrescenta o README da pasta

commit a5adcd0f98c9b35d4123f1f9978962aa7b1f33b8
Author: Ana Exemplo <ana.exemplo@example.com>
Date:   Thu Nov 26 10:09:00 2026 +0000

    Guarda a primeira versão do site
```

Cada commit tem um **identificador**, o código de 40 letras e números, que é só dele. A seguir vêm o autor, a data e a mensagem. O `(HEAD -> main)` marca o commit mais recente, aquele onde estás.

Com `git log --oneline`, cada commit ocupa uma linha:

```text
96cc6d4 (HEAD -> main) Acrescenta o README da pasta
a5adcd0 Guarda a primeira versão do site
```

O identificador fica com os primeiros 7 caracteres, que chegam para o distinguir. É esta versão que copias quando te pedirem o histórico, porque cabe um commit em cada linha.

O erro típico é procurar o último commit no fim da lista. Está em cima.

### Desfazer antes do commit

O `git restore` desfaz dois enganos diferentes, e um deles não tem volta:

| O engano | O comando | O que acontece ao ficheiro |
| --- | --- | --- |
| Juntaste um ficheiro que não querias neste commit | `git restore --staged index.html` | Sai da área de preparação. O conteúdo não muda |
| Estragaste um ficheiro, como apagar o rodapé | `git restore index.html` | Volta à versão que preparaste ou, se não preparaste nenhuma, à do último commit. As alterações perdem-se |

```mermaid
flowchart LR
    T["Pasta de trabalho"] -- "git add" --> P["Área de preparação"]
    P -- "git commit" --> H["Histórico"]
    H -- "git restore --staged" --> P
    P -- "git restore, se fizeste git add" --> T
    H -- "git restore, se não fizeste" --> T
```

Cada seta diz de onde vem a versão que fica. O `git restore --staged` repõe a área de preparação como no último commit, e não toca na pasta de trabalho. O `git restore` escreve por cima do ficheiro que estás a editar:

| Antes | Depois do `git restore index.html` |
| --- | --- |
| Estragaste o ficheiro, e não fizeste `git add` | Fica como no último commit |
| Mudaste a frase, fizeste `git add`, e depois estragaste o ficheiro | Fica com a frase nova, e sem o estrago |

O erro típico é trocar os dois. O Git não guarda as alterações que deita fora. Por isso, antes de um `git restore` sem `--staged`, vê com o `git diff` o que vais perder.

## Parte 6: O Git no VS Code

### O painel Source Control

Quase tudo o que fizeste no terminal também se faz com o rato. O ícone Source Control, na barra da esquerda, abre o painel do Git. Também se abre com Ctrl+Shift+G, no Windows e no Mac.

| No terminal | No painel Source Control |
| --- | --- |
| `Untracked files` e `Changes not staged for commit` | O grupo Changes |
| `Changes to be committed` | O grupo Staged Changes |
| `git add` | O botão `+`, Stage Changes, ao lado do ficheiro |
| `git restore --staged` | O botão `-`, Unstage Changes |
| `git commit -m` | A caixa Message, para a mensagem, e o botão Commit |
| `git diff` e `git diff --staged` | Carregar no nome do ficheiro, em Changes ou em Staged Changes: as duas versões aparecem lado a lado |
| `git restore` | O botão da seta curva, Discard Changes |

Ao lado de cada ficheiro há uma letra. O `U` (de *untracked*) é um ficheiro que o Git ainda não segue. O `A` (de *added*) é um ficheiro novo, já preparado. O `M` (de *modified*) é um ficheiro mudado.

O terminal e o painel mexem no mesmo repositório. O que fazes num aparece logo no outro, e podes misturá-los.

Há três botões que pedem cuidado:

| O botão | O que faz | O que fazes |
| --- | --- | --- |
| Discard Changes, num ficheiro com `M` | O mesmo que o `git restore`: as alterações perdem-se | Vê primeiro as duas versões lado a lado |
| Discard Changes, num ficheiro com `U` | Apaga o ficheiro, que vai para a Reciclagem. Não há nenhum commit dele para onde voltar | Não o uses num ficheiro novo que queres |
| Commit, sem nada em Staged Changes | O VS Code pergunta se quer preparar tudo, com os botões Yes, Always e Never | Carrega em Cancel. O Always e o Never ficam a valer para todos os que usam o portátil |

## Exemplo guiado: o Sobrevive à Noite no Git

Neste exemplo, o Sobrevive à Noite entra no Git, com três commits e um engano desfeito. Faz-se numa cópia da pasta `exemplos/frontend/sobrevive-a-noite-so-com-html`, na pasta Documentos, com o nome `sobrevive-a-noite`. É um repositório de treino.

### Passo 1: Criar o repositório

Com a cópia aberta no VS Code, no terminal:

```bash
git init -b main
git config user.name "Ana Exemplo"
git config user.email "ana.exemplo@example.com"
```

Cria-se também o `.gitignore`, com as quatro linhas da secção dele. O `git status` mostra seis nomes em `Untracked files`: as três páginas, a pasta `imagens`, o `README.md` e o `.gitignore`.

### Passo 2: O primeiro commit

O primeiro commit guarda o site como está. O `README.md` não é uma página do site, e fica para um commit à parte:

```bash
git add .gitignore index.html primeira-noite.html warden.html imagens
git status
```

```text
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   .gitignore
	new file:   imagens/catalisador.svg
	...
	new file:   imagens/sol.svg
	new file:   index.html
	new file:   primeira-noite.html
	new file:   warden.html

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
```

A pasta `imagens` deu lugar aos doze desenhos que tem. O `README.md` ficou de fora, como se queria. Segue-se o commit, com a resposta que já viste:

```bash
git commit -m "Guarda a primeira versão do site"
```

### Passo 3: O README num commit à parte

```bash
git add README.md
git commit -m "Acrescenta o README da pasta"
git status
```

O commit responde `1 file changed`, e o `git status` responde `nothing to commit, working tree clean`. Está tudo guardado.

### Passo 4: Uma alteração, do diff ao commit

Falta uma coisa na ficha do Warden. Em `warden.html`, no fim da lista "Como te encontra", acrescenta-se:

```html
<li>Se lhe tocares, sabe logo onde estás.</li>
```

O `git diff` mostra a linha nova com um `+`, e mais nada. Prepara-se, confirma-se e guarda-se:

```bash
git add warden.html
git diff --staged
git commit -m "Acrescenta à ficha do Warden que ele sente o toque"
```

| Depois de | O `git status` mostra o `warden.html` em | A alteração está |
| --- | --- | --- |
| Mudar e guardar o ficheiro | `Changes not staged for commit` | Só na pasta de trabalho |
| `git add warden.html` | `Changes to be committed` | Na área de preparação |
| `git commit` | Não aparece | No histórico |

### Passo 5: Um engano desfeito

Em `index.html`, apaga-se por engano o rodapé inteiro e guarda-se. O `git diff` mostra as linhas perdidas, com `-` à frente:

```text
diff --git a/index.html b/index.html
index 27c619c..555b46e 100644
--- a/index.html
+++ b/index.html
@@ -85,11 +85,5 @@
     </main>
 
     <!-- Rodapé do site: também se repete igual em todas as páginas. -->
-    <footer>
-      <p>
-        Site feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado
-        pela Mojang ou pela Microsoft, nem está ligado a elas.
-      </p>
-    </footer>
   </body>
 </html>
```

Só mudou o rodapé, e por isso pode deitar-se fora sem perder mais nada:

```bash
git restore index.html
git status
```

O `git status` volta a `nothing to commit, working tree clean`, e no VS Code o rodapé reaparece.

### Passo 6: O histórico

```bash
git log --oneline
```

```text
3b70a38 (HEAD -> main) Acrescenta à ficha do Warden que ele sente o toque
96cc6d4 Acrescenta o README da pasta
a5adcd0 Guarda a primeira versão do site
```

São três commits, e o engano não está lá, porque nunca foi guardado. Quem não conhecer o site percebe, só pelas mensagens, o que lhe aconteceu.

## Erros frequentes

Os erros que aparecem no terminal enquanto trabalhas estão no laboratório, em [Se alguma coisa falhar](laboratorios/01-guardar-versoes-com-o-git-laboratorio.md#se-alguma-coisa-falhar). Estes são os que não dão mensagem nenhuma, ou dão uma que não parece um erro:

| O que vês | Porque acontece | Como se corrige |
| --- | --- | --- |
| O `git commit` responde `nothing added to commit` ou `no changes added to commit` | A área de preparação está vazia: faltou o `git add` | Faz o `git add` dos ficheiros que queres e repete o commit |
| O commit fez-se, mas o `git status` ainda mostra o ficheiro como mudado | Mudaste-o depois do `git add` | Faz o `git add` outra vez e um commit novo |
| O `git status` mostra pastas que não são do site, como `01-frontend/` ou `Desktop/` | O `git init` foi feito com outra pasta aberta no VS Code | Não faças nenhum commit e chama o professor |

## Palavras novas deste guia

- Controlo de versões: guardar as versões de uma pasta, cada uma com a data, o autor e uma frase que diz o que mudou.
- Commit: uma versão guardada, com a data, o autor e uma mensagem que diz o que mudou.
- Git: o programa de controlo de versões que trabalha na tua pasta, no teu computador.
- GitHub: o site onde se guardam cópias de pastas com Git, para as partilhar e trabalhar em equipa.
- Repositório: uma pasta com uma pasta `.git` lá dentro, onde o Git guarda todas as versões.
- Repositório de treino: uma cópia de uma pasta, só para experimentar, que se pode estragar à vontade.
- Pasta de trabalho: a pasta que vês e editas, onde mudas os ficheiros.
- Área de preparação: a zona com a cópia do que vai entrar no próximo commit.
- Histórico: a sequência dos commits guardados, dentro da pasta `.git`.
- Ficheiro seguido: um ficheiro que já foi juntado com `git add`. O Git diz-te sempre que ele muda.
- Identificador: o código de letras e números que é só de um commit, como `a5adcd0`.

Os comandos deste guia, e o que cada um faz:

- `git --version`: mostra a versão do Git instalada.
- `git init -b main`: cria um repositório na pasta onde estás, com o histórico chamado `main`.
- `git status`: diz em que zona está cada ficheiro.
- `git config user.name` e `git config user.email`: guardam o nome e o email do autor nesta pasta.
- `git add`: copia ficheiros para a área de preparação.
- `git commit -m "mensagem"`: guarda no histórico o que está na área de preparação.
- `git diff`: mostra o que mudou e ainda não está preparado. `git diff --staged`: mostra o que está preparado.
- `git log`: mostra o histórico. `git log --oneline`: mostra-o com uma linha por commit.
- `git restore --staged`: tira um ficheiro da área de preparação, sem o mudar.
- `git restore`: deita fora as alterações de um ficheiro que não estão preparadas.

## O que vem a seguir

Nos temas seguintes, cada mudança no teu site fica num commit. No tema 02 do Git, o teu histórico vai para o GitHub.

## Para saber mais

- Git, [página de transferências para Windows](https://git-scm.com/downloads/win), em inglês: o instalador do Git para o teu computador.
- Scott Chacon e Ben Straub, [Pro Git](https://git-scm.com/book/pt-br/v2), em português do Brasil: o livro oficial do Git, gratuito. O capítulo 2 trata do que viste neste guia.
- Visual Studio Code, [Source Control](https://code.visualstudio.com/docs/sourcecontrol/overview), em inglês: o painel do Git no VS Code, com imagens de cada botão.

![Rodapé](../imagens/rodape.png)
