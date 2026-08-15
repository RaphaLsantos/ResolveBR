# Arquitetura detalhada do projeto

## Visão geral da arquitetura

O ResolveBR é um monorepo com separação clara entre frontend e backend.

```mermaid
flowchart LR
    A[Frontend React + Vite] -->|HTTP/JSON| B[NestJS API]
    B --> C[Prisma ORM]
    C --> D[PostgreSQL]
    B --> E[JWT / Auth]
    B --> F[Business Rules]
    B --> G[Swagger Docs]
```

## Camadas do sistema

### 1. Frontend

Responsável por:

- renderização da interface do usuário;
- consumo dos endpoints da API;
- apresentação de fluxos de login, listagem e operação;
- experiência visual e UX.

Tecnologias:

- React 19
- Vite
- TypeScript
- Tailwind CSS
- shadcn/ui

### 2. Backend

Responsável por:

- expor API REST;
- autenticação e autorização;
- regras de negócio;
- validação de DTOs;
- comunicação com o banco de dados.

Tecnologias:

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT/Passport
- Swagger

### 3. Banco de dados

Banco relacional principal:

- PostgreSQL

A persistência é controlada por Prisma ORM. O Prisma traduz o schema em objetos TypeScript e em acesso seguro ao banco.

## Fluxo de dados real

```text
Usuário no frontend
        ↓
Requisição HTTP
        ↓
Controller NestJS
        ↓
Service com regras de negócio
        ↓
Prisma Client
        ↓
PostgreSQL
        ↓
Resposta JSON para o frontend
```

## Como o Prisma se encaixa

O Prisma fica no backend e funciona como a camada de acesso ao banco. Ele é responsável por:

- mapear models do schema;
- executar queries tipadas;
- aplicar migrações;
- gerar client TypeScript;
- manter o relacionamento entre entidades alinhado com o banco.

### Exemplo de fluxo

- o frontend faz uma chamada para `/api/companies`;
- o controller recebe a request;
- o service executa a regra de negócio;
- o repository ou service usa `this.prisma.company.findMany(...)`;
- o Prisma interpreta a query e execute no PostgreSQL;
- a resposta volta em JSON para o frontend.

## Estrutura da modelagem

Os principais modelos do projeto são:

- `User`
- `Category`
- `Company`
- `CompanyCategory`
- `Occurrence`
- `OccurrenceHistory`

### Relações principais

- `User` pode ter várias ocorrências;
- `Category` pode estar vinculada a várias empresas;
- `Company` pode ter múltiplas categorias;
- `Occurrence` pertence a um usuário e a uma categoria;
- `OccurrenceHistory` registra a evolução do status e das ações da ocorrência.

## Por que não usar Next.js

O projeto não usa Next.js por arquitetura. A divisão do sistema é:

- frontend em React/Vite;
- backend em NestJS;
- banco em PostgreSQL + Prisma.

Isso é uma escolha comum em aplicações com separação clara de responsabilidades. O Next.js seria útil em cenários de renderização do lado do servidor ou monolito full-stack, mas não é necessário para este projeto.

## Segurança e autenticação

O backend usa:

- JWT para autenticação;
- Passport para integração com estratégias;
- `JwtAuthGuard` para proteger rotas;
- `RolesGuard` para limitar acesso por perfil;
- `ValidationPipe` para validar DTOs.

## Ambiente de desenvolvimento

### Local

- banco em container Docker
- variáveis em `backend/.env`
- Prisma client gerado localmente

### Produção

Em produção, idealmente seria usado:

- PostgreSQL gerenciado;
- secrets para JWT e DATABASE_URL;
- `NODE_ENV=production`;
- logs e observabilidade;
- CI/CD com build e validador de migrations.

## Boas práticas adotadas

- DTOs para entrada de dados;
- guardas para autorização;
- soft delete para remoção lógica;
- histórico de ocorrências para auditoria;
- Swagger para documentação de API;
- migrations no Prisma para versionar o banco.

## Troubleshooting comum

### Prisma Client não foi gerado

```bash
cd backend
npx prisma generate
```

### Banco não conecta

Verifique:

- Docker rodando;
- `.env` com `DATABASE_URL` correto;
- porta `5432` disponível;
- PostgreSQL iniciado.

### Erro de schema e migrations

```bash
cd backend
npx prisma migrate dev
```

### Build do projeto

```bash
cd backend
npm run build
```

```bash
cd frontend
npm run build
```

## Conclusão

A arquitetura do ResolveBR foi pensada para manter clareza entre camadas:

- frontend para interação humana;
- backend para lógica e segurança;
- Prisma + PostgreSQL para persistência;
- Swagger para documentação e testes de API.

Essa separação aumenta manutenção, escalabilidade e previsibilidade do sistema.
