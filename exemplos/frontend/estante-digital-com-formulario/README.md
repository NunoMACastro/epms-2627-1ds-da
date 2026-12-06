![Cabeçalho](../../../imagens/cabecalho.png)

# Estante Digital com formulário

As páginas da [Estante Digital com pesquisa](../estante-digital-com-pesquisa/README.md), com um formulário para sugerir um recurso. O script valida a sugestão, mostra as mensagens junto dos campos e acrescenta o recurso à lista. Os recursos e as regras da sugestão estão num módulo, o `dados.js`. É usado no tema [08 Formulários, validação e módulos](../../../01-frontend/08-formularios-validacao-e-modulos.md).

O conteúdo é todo inventado: os recursos, o livro e o horário da biblioteca.

## O que está nesta pasta

- `dados.js`: o módulo dos dados. Exporta a lista dos seis recursos e as duas funções que verificam o nome e a descrição de uma sugestão.
- `estante.js`: o comportamento da página inicial, que importa o `dados.js`. Desenha e filtra os cartões, trata o envio do formulário e liga os dois botões.
- `estilos.css`: a folha de estilos das páginas. Ganhou as regras do formulário, dos campos com erro e das mensagens de erro.
- `index.html`: a página inicial, com o formulário "Sugerir um recurso" por baixo dos cartões. Liga-se ao `estante.js` como módulo.
- `sobre.html`: a página "Sobre", igual à da Estante Digital com pesquisa.
- `primeiros-passos-na-web.html`: a página de um livro, igual à da Estante Digital com pesquisa.
- `imagens/`: o logótipo e a capa do livro, iguais aos da Estante Digital. Tem também duas imagens pequenas que se repetem: `quadricula.svg`, a casa da folha quadriculada, e `linhas.svg`, a linha das fichas.
- `letras/`: a letra de mão dos títulos, das fichas e da dica, a Patrick Hand, das Google Fonts. O `ofl.txt` é a licença dela, a SIL Open Font License, em inglês.

## Como correr

Esta página usa módulos, e um módulo só funciona numa página que chega por um servidor. Por isso, não se abre com duplo clique. Na pasta do exemplo, liga o servidor local do Python:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

No Windows, se o terminal não conhecer o `python`, escreve `py` no lugar dele; no macOS, `python3`. Depois abre o endereço `http://127.0.0.1:8000` no browser. Para desligar o servidor, carrega em Ctrl+C no terminal.

O que deves ver:

- os seis recursos em cartões, com a pesquisa, o modo escuro e a vista compacta da Estante Digital com pesquisa;
- por baixo, o formulário "Sugerir um recurso", com o nome, o tipo e a descrição;
- com um campo vazio, o browser não deixa enviar e mostra o seu aviso;
- com o nome só com espaços, ou igual ao de um recurso que já existe, a mensagem por baixo do campo. A borda do campo fica na cor do erro;
- com tudo certo, um cartão novo na lista, o formulário limpo e a frase que diz que a sugestão não foi enviada para nenhum servidor.

As sugestões só existem enquanto a página está aberta. Quando a recarregas, a lista volta aos seis recursos.

## Versões e compatibilidade

As páginas foram abertas no Chromium 156, o motor do Chrome e do Edge, servidas pelo servidor local do Python. Qualquer versão atual do Chrome ou do Edge as mostra.

![Rodapé](../../../imagens/rodape.png)
