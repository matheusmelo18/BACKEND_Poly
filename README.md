# Polymathech

## Requisitos

- [Node.js](https://nodejs.org) (LTS)
- Utilizar as seguintes extensões no VSCode (opcional)
    - ESLint
    - vscode-icons

## Configuração Inicial

### Delimitadores de linha do Git

```
git config --local core.autocrlf false
git config --local core.safecrlf false
```

### VSCode

Na raiz do projeto, crie um diretório `.vscode` e dentro deste diretório crie um arquivo `settings.json` com o seguinte conteúdo:

```
{
    "eslint.validate": [
      "javascript",
      "typescript",
    ],
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true,
    },
}
```

### Dependências do Projeto

Após clonar o repositório ou criar uma nova branch, instale/atualize as dependências do projeto utilizando o comando `npm install` ou `npm i`