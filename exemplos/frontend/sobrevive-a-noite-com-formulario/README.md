![Cabeçalho](../../../imagens/cabecalho.png)

# Sobrevive à Noite, com formulário

O site dos mobs do Minecraft, com um formulário para acrescentares um mob que viste. O script confirma o que se escreve antes de o aceitar. Parte da versão [com pesquisa](../sobrevive-a-noite-com-pesquisa/README.md). Os mobs e as regras passaram para um módulo, o `dados.js`. É usado no tema [08 Formulários, validação e módulos](../../../01-frontend/08-formularios-validacao-e-modulos.md).

## O que está nesta pasta

- `index.html`: a página dos mobs, com a pesquisa e o formulário "Viste outro mob?".
- `dados.js`: o módulo com a lista dos mobs e as regras de um mob novo. Não mexe na página.
- `noite.js`: o comportamento da página inicial. Importa o que precisa do `dados.js`, desenha os cartões e trata o envio do formulário.
- `primeira-noite.html`: a página com os passos da primeira noite. Não tem JavaScript.
- `estilos.css`: a folha de estilos das duas páginas, com as regras do formulário e das mensagens de erro.
- `imagens/`: os desenhos do site, todos nossos, feitos em quadrados. Há desenhos dos corações de 1 a 20.

## Como correr

A página inicial usa módulos, e por isso só funciona por um servidor. Com duplo clique, aparece sem os cartões. No terminal, na pasta do exemplo, liga o servidor local do Python:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

No Windows, o comando pode ser `py`, e no macOS, `python3`. Depois abre `http://127.0.0.1:8000` no browser. No fim, desliga o servidor com Ctrl+C.

O que deves ver:

- os sete cartões, a pesquisa e os dois botões, como antes;
- com o formulário vazio, o browser não envia e avisa no primeiro campo;
- com um nome só com espaços, ou com "creeper", uma mensagem por baixo do nome;
- com "Vaca", pacífico, 5 corações e uma dica, um cartão novo no fim da lista e uma confirmação.

O mob que acrescentas fica só na página aberta. Quando a recarregas, voltam os sete do `dados.js`. Nada é enviado para um servidor.

O site é feito por fãs. Não é um produto oficial do Minecraft, nem foi aprovado pela Mojang ou pela Microsoft, nem está ligado a elas.

![Rodapé](../../../imagens/rodape.png)
