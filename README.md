# Polymathech

## Requisitos

- [Node.js](https://nodejs.org) (LTS)
- Utilizar as seguintes extensões no VSCode (opcional)
    - ESLint
    - vscode-icons
    - [Docker](@id:ms-azuretools.vscode-docker)

## Configuração Inicial

### Delimitadores de linha do Git

```
git config --local core.autocrlf false
git config --local core.safecrlf false
```

### VSCode

Na raiz do projeto, crie um diretório `.vscode` e dentro deste diretório crie dois arquivos, `settings.json` e `extensions.json`, com os seguintes conteúdos respectivamente:

```
// Arquivo settings.json

{
    "eslint.validate": [
      "javascript",
      "typescript",
    ],
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": true,
    },@id:ms-azuretools.vscode-docker
}
```

```
// Arquivo extensions.json

{
    "recommendations": [
      "ms-azuretools.vscode-docker",
      "dbaeumer.vscode-eslint",
      "vscode-icons-team.vscode-icons",
    ]
}
```

### Dependências do projeto

Após clonar o repositório ou criar uma nova branch, instale/atualize as dependências do projeto utilizando o comando `npm install` ou `npm i`

## Executando o projeto

Abra um terminal na raiz do projeto e execute o comando `npm run start:dev`