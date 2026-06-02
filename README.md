# ClassTrack

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Node-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

ClassTrack é uma aplicação web para professores particulares organizarem alunos, horários de aula e uma visão financeira simples em um só lugar.

> English version: [README.en.md](README.en.md)

## Sobre o Projeto

O ClassTrack foi criado para centralizar rotinas comuns de acompanhamento de aulas particulares. A aplicação permite visualizar a agenda semanal, gerenciar alunos, registrar conteúdos trabalhados e acompanhar uma estimativa de receita mensal.

O projeto possui um frontend em React com Vite e uma API em Express usando SQLite local por meio do módulo `node:sqlite`.

## Funcionalidades

- Visualização da agenda semanal por dia.
- Cadastro de novos alunos.
- Edição de horários, duração das aulas e mensalidade.
- Registro e atualização do conteúdo trabalhado com cada aluno.
- Remoção de alunos.
- Painel financeiro com total mensal.
- Gráfico simples de remuneração mensal.
- Cálculo aproximado de valor por hora/aula.
- Persistência local com SQLite.

## Tecnologias

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express
- SQLite (`node:sqlite`)

## Pré-requisitos

Antes de começar, tenha instalado:

- Node.js 24 ou superior
- npm

> O backend usa `node:sqlite`, recurso disponível em versões recentes do Node.js. Dependendo da versão usada, o Node pode exibir um aviso de recurso experimental ao iniciar a API.

## Como Executar

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/classtrack.git
```

Acesse a pasta do projeto:

```bash
cd classtrack
```

Instale as dependências:

```bash
npm install
```

Inicialize o banco de dados:

```bash
npm run db:init
```

Inicie a API:

```bash
npm run api
```

Em outro terminal, inicie o frontend:

```bash
npm run dev
```

Acesse no navegador:

```text
http://localhost:5173
```

Por padrão, a API roda em:

```text
http://localhost:3333
```

## Scripts

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run api` | Inicia a API Express. |
| `npm run db:init` | Cria as tabelas e insere dados de exemplo se o banco estiver vazio. |
| `npm run build` | Gera a versão de produção do frontend. |
| `npm run preview` | Executa uma prévia local do build de produção. |

## Variáveis de Ambiente

O frontend usa a variável abaixo para definir a URL base da API:

```bash
VITE_API_BASE_URL=http://localhost:3333/api
```

Se a variável não for definida, a aplicação usa `/api` como valor padrão.

## Estrutura do Projeto

```text
ClassTrack/
  data/              Banco SQLite local gerado em desenvolvimento
  server/            API Express, conexão com banco e inicialização das tabelas
  src/               Interface React
  src/components/    Componentes da aplicação
  src/data/          Dados auxiliares da interface
  index.html         Entrada HTML do Vite
  package.json       Scripts e dependências
  vite.config.js     Configuração do Vite
```

## Banco de Dados

O banco local é criado em:

```text
data/classtrack.db
```

Esse arquivo é gerado localmente e não deve ser enviado ao GitHub. Ele já está listado no `.gitignore`.

## Endpoints da API

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/health` | Verifica se a API está ativa. |
| `GET` | `/api/students` | Lista os alunos cadastrados. |
| `POST` | `/api/students` | Cadastra um novo aluno. |
| `PUT` | `/api/students/:id` | Atualiza dados de um aluno. |
| `DELETE` | `/api/students/:id` | Remove um aluno. |

## Build

Para gerar a versão de produção:

```bash
npm run build
```

Os arquivos finais serão gerados na pasta `dist/`.

## Licença

Este projeto está licenciado sob os termos da licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
