# ResolveBR

## Visão executiva

O ResolveBR é uma plataforma de gestão de ocorrências e demandas com foco em organização operacional, rastreabilidade e controle de acesso. A solução foi pensada para centralizar o fluxo de atendimento, reduzir a dispersão de informação e melhorar a resposta de ações entre usuários, empresas e administradores.

### Objetivo principal

Gerenciar ocorrências de forma organizada, segura e rastreável, com regras de acesso por perfil e histórico completo das ações realizadas.

### Valor entregue

- controle de ocorrências por categoria e status;
- gestão de usuários, empresas e vínculos operacionais;
- rastreabilidade das decisões e mudanças de status;
- segurança por autenticação e autorização;
- base escalável para evolução em relatórios e dashboards.

---

## Stack principal

### Frontend
- React 19
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT + Passport
- Swagger
- Jest

---

## Arquitetura geral

```mermaid
flowchart LR
    A[Frontend React + Vite] -->|HTTP/JSON| B[NestJS API]
    B --> C[Prisma ORM]
    C --> D[PostgreSQL]
    B --> E[JWT + Guards]
    B --> F[Regras de negócio]
    B --> G[Swagger Docs]
```

---

## Banco de dados e Prisma

O banco do projeto é PostgreSQL, e o Prisma atua como ORM e camada de acesso ao banco.

### Por que Prisma?

- centraliza o schema em um único ponto: `backend/prisma/schema.prisma`;
- gera tipos TypeScript seguros;
- controla migrações do banco;
- facilita consultas e relacionamentos;
- melhora manutenção e escalabilidade da modelagem.

### Conexão

A conexão é feita no backend, pela variável `DATABASE_URL`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resolvebr?schema=public
```

### Por que não Next.js?

Este projeto não usa Next.js para conexão com o banco, porque a arquitetura atual é:

- Frontend em React + Vite
- Backend em NestJS
- Banco em PostgreSQL + Prisma

O Prisma e a base de dados ficam no backend, enquanto o frontend apenas consome os endpoints da API.

---

## Fluxo principal

```mermaid
sequenceDiagram
    participant U as Usuário
    participant F as Frontend
    participant B as Backend NestJS
    participant P as Prisma
    participant DB as PostgreSQL

    U->>F: Acessa a aplicação
    F->>B: Requisição HTTP
    B->>P: Consulta ou escrita de dados
    P->>DB: Operação no banco
    DB-->>P: Resultado
    P-->>B: Dados processados
    B-->>F: Resposta JSON
    F-->>U: Interface atualizada
```

---

## Funcionalidades principais

- autenticação e autorização por perfil;
- cadastro e gestão de usuários;
- CRUD de categorias;
- CRUD de empresas;
- vínculo empresa-categoria;
- criação e acompanhamento de ocorrências;
- histórico de alteração de status;
- soft delete para registros removidos.

---

## Como executar

### Backend

```bash
cd backend
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Endpoints locais

- API: http://localhost:3000/api
- Swagger: http://localhost:3000/api/docs

---

## Documentação completa

A documentação técnica e executiva está disponível em:

- [docs/README.md](docs/README.md)
- [docs/07-visao-executiva.md](docs/07-visao-executiva.md)
- [docs/02-arquitetura.md](docs/02-arquitetura.md)
- [docs/03-configuracao-e-execucao.md](docs/03-configuracao-e-execucao.md)
- [docs/04-api-e-autenticacao.md](docs/04-api-e-autenticacao.md)
- [docs/05-arquitetura-detalhada.md](docs/05-arquitetura-detalhada.md)
- [docs/06-producao-e-desenvolvimento.md](docs/06-producao-e-desenvolvimento.md)

---

## Status da validação

A base do projeto foi validada com build do backend e do frontend, com sucesso no ambiente atual.

- backend: `npm run build`
- frontend: `npm run build`

---

## Conclusão

O ResolveBR está estruturado como uma solução moderna, com separação clara entre front, back e banco, mantendo foco em operação, governança e escalabilidade. A combinação entre NestJS, Prisma e PostgreSQL oferece uma base sólida para evolução contínua do produto.

