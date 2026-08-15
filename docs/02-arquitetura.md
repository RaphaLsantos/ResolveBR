# Arquitetura do sistema

## Estrutura do monorepo

```text
ResolveBR/
├── backend/
│   ├── src/
│   ├── prisma/
│   ├── test/
│   ├── docker-compose.yml
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── docs/
├── README.md
└── LICENSE
```

## Camadas do backend

### 1. Camada de acesso ao banco

O banco principal do projeto é PostgreSQL. A comunicação com o banco é feita usando Prisma ORM.

Arquivo principal:

- `backend/prisma/schema.prisma`

Esse arquivo define todo o modelo relacional do sistema e serve como fonte única para:

- tabelas e campos do banco;
- enums do sistema;
- relacionamentos entre `User`, `Category`, `Company`, `Occurrence` e `History`;
- migrações do Prisma;
- tipos TypeScript gerados automaticamente.

### Estrutura funcional do Prisma

O Prisma atua como camada de abstração entre o NestJS e o PostgreSQL. Ele centraliza a parte de persistência e traz benefícios importantes:

- protege o código contra queries SQL manuais e inconsistentes;
- gera cliente type-safe a partir do schema;
- facilita a criação de migrations e controle de versão do banco;
- melhora a legibilidade e a manutenção das relações entre entidades;
- reduz erros em consultas que envolvem `companyCategory`, `occurrence` e `history`.

### 2. Camada de aplicação

A camada principal fica em `backend/src` e organiza módulos por domínio:

- `auth`
- `users`
- `categories`
- `companies`
- `occurrences`
- `shared`
- `prisma`

### 2. Camada de persistência

O Prisma atua como camada de acesso ao banco para PostgreSQL.

Arquivo principal:

- `backend/prisma/schema.prisma`

Principais modelos:

- `User`
- `Category`
- `Company`
- `CompanyCategory`
- `Occurrence`
- `OccurrenceHistory`

### 3. Camada de segurança

São utilizados:

- `JwtAuthGuard`
- `RefreshTokenGuard`
- `LocalAuthGuard`
- `RolesGuard`
- decorators `@Roles()`

Essas estruturas controlam autenticação e autorização por usuário e perfil.

## Fluxo de autenticação

1. usuário envia login;
2. `LocalAuthGuard` valida email e senha;
3. o backend gera access token e refresh token;
4. `JwtStrategy` valida o access token em rotas protegidas;
5. `RefreshTokenGuard` realiza troca de token quando necessário.

## Fluxo de ocorrências

O módulo de ocorrências segue um processo de negócio centralizado:

1. validação da categoria e do status;
2. atribuição automática de empresa responsável pela categoria;
3. geração de protocolo único;
4. criação do registro com histórico inicial;
5. atualização de status conforme transição permitida;
6. registro de histórico a cada mudança;
7. soft delete no fechamento da remoção.

## Dependências principais

### Banco e ORM

- PostgreSQL: banco relacional principal
- Prisma ORM: camada de modelagem e acesso ao banco
- `@prisma/client`: cliente gerado para comunicação com o banco

### Backend

- `@nestjs/common`
- `@nestjs/core`
- `@nestjs/jwt`
- `@nestjs/passport`
- `@nestjs/swagger`
- `@prisma/client`
- `class-validator`
- `bcrypt`

### Frontend

- `react`
- `react-dom`
- `vite`
- `tailwindcss`
- `lucide-react`
- `@base-ui/react`

## Padrões adotados

- módulos por domínio;
- services para regra de negócio;
- repositories para acesso ao Prisma;
- DTOs para validação de entrada;
- guardas para controle de acesso;
- filtros globais para padronização de respostas;
- logging interceptor para acompanhamento.

## Riscos e pontos de atenção

- o backend depende de variáveis de ambiente bem definidas;
- o Prisma precisa do banco disponível antes de migrar;
- a autenticação exige segredo forte para JWT;
- a sincronização entre frontend e backend precisa seguir contratos de DTO e respostas.
