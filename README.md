# Banesteste

Banesteste é um aplicativo web responsivo para visualização de dados provenientes de tabelas de clientes, contas e agências no Google Sheets.
Dados são baixados durante a inicialização, após a qual é construída uma listagem que permite explorar, filtrar e ordenar clientes.
Clicar em um cliente abre a página com todas as informações sobre ele, sua agência e suas contas associadas.

Também há como cadastrar novos clientes, mas note que esses só serão armazenados em memória. Ou seja, serão perdidos ao recarregar a página.

Banesteste é um aplicativo que manuseia dados fictícios, feito para a etapa de teste prático do processo seletivo de estágio do Banestes 2027. 
Por que *Banesteste?* Porque é o teste do Banestes. Banestes, teste, Banesteste.

Para usar o app, acesse a [versão online](https://fmbarina.github.io/banesteste/#/) hospedada no GitHub Pages.

## Rodando o projeto

### Pré-requisitos

As instruções a seguir presumem que você tenha ao menos uma das seguintes opções: 

- [Docker Engine](https://docs.docker.com/engine/install/) / [Docker Desktop](https://docs.docker.com/desktop/)
- [Node.js e npm](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)

Os links acima levam às instruções oficiais de instalação de cada um. Docker Desktop é mais "amigável" para iniciantes.

Além disso, é preciso baixar ou clonar o repositório do projeto e abrir um terminal em seu diretório. 

### Via Docker

Para rodar a aplicação via Docker, execute o seguinte comando:

```bash
docker compose up
```

### Via npm

Para rodar a aplicação diretamente via npm, execute os seguintes comandos:

```bash
npm ci
npm run dev
```

## Desenvolvimento

### Para o desenvolvedor

A forma mais fácil de desenvolver o projeto é rodando o comando `npm run dev`, editando o código e vendo alterações em tempo real na aplicação local.

Periodicamente, recomenda-se rodar `npm run lint` para detectar erros e `npm run format` para formatar o código, se seu editor não o fizer automaticamente.

Ao criar um commit, o hook de pre-commit tenta corrigir automaticamente falhas detectadas pelo linter e formatar o código antes de concluir o commit. 

### Tecnologias

O projeto usa diversas tecnologias, mas as principais são:

- [Node.js](https://nodejs.org/en) - ambiente de execução do ferramental
- [TypeScript](https://www.typescriptlang.org/) - tipagem
- [React](https://react.dev/) - construção de interfaces de usuário
- [Vite](https://vite.dev/) - sistema de build
- [csv-parse](https://csv.js.org/parse/) - parsing de tabelas do Google Sheets
- [Zod](https://zod.dev/) - validação de schema dos dados de entrada
- [React Hook Form](https://react-hook-form.com/) - manipulação do formulário
- [Lucide](https://lucide.dev/) - (poucos) ícones utilizados, incluindo o favicon
- [ESLint](https://eslint.org/) - análise estática e detectção de erros
- [Prettier](https://prettier.io/) - formatação de código
- [Husky](https://typicode.github.io/husky/) - hook de pre-commit

Essa lista, embora não exaustiva, representa as escolhas por trás dos componentes mais importantes do projeto.
Ademais, são usados diversos plugins para facilitar o desenvolvimento e elevar o nível mínimo de qualidade do código,
como `postcss-custom-media` para ter uma definição única de *breakpoints*
e `eslint-plugin-jsx-a11y-x` para evitar erros que prejudiquem a acessibilidade da aplicação.

Há tecnologias usadas exclusivamente para disponibilizar a aplicação online.
Para hospedagem e implantação, são usados GitHub Pages e GitHub Actions, respectivamente.
Um [workflow](https://github.com/fmbarina/banesteste/actions/workflows/pages.yml) foi configurado para atualizar o site a cada push para a branch `main`.

## Licença

Banesteste é distribuído sob a licença MIT. Leia mais no arquivo `LICENSE`.
