# API e autenticação

## Base da API

O backend expõe a aplicação na rota base:

## Banco e acesso de dados

A persistência é feita com PostgreSQL e Prisma ORM. O Prisma é responsável por mapear o schema para o banco e por simplificar a comunicação entre a API e a base de dados.

### Modelo de dados principal

Os dados centrais estão em `backend/prisma/schema.prisma` e são organizados em entidades como:

- `User`
- `Category`
- `Company`
- `CompanyCategory`
- `Occurrence`
- `OccurrenceHistory`

Isso permite o gerenciamento de:

- usuários e autenticação;
- categorias de atendimento;
- empresas e vínculos com categorias;
- ocorrências e seu histórico de movimentação;
- controle de soft delete e estados.

### Por que o Prisma é usado aqui

O Prisma foi escolhido porque a aplicação precisa de um modelo de dados robusto, seguro e facilmente evolutivo. Ele garante:

- modelagem declarativa do banco;
- migrações controladas;
- TypeScript seguro para consultas;
- leitura mais clara e menos sujeita a erros de SQL manual;
- organização do domínio em uma única fonte de verdade: o schema.

### Relação com a conexão

A conexão do Prisma ao banco é feita por meio da variável `DATABASE_URL`, configurada no `.env` do backend. Isso significa que a base de dados é acessada pelo backend, e não pela interface web. O frontend apenas consome a API produzida pelo NestJS.

### Importante sobre Next.js

No presente projeto, não existe Next.js na camada de banco ou conexão. A aplicação usa React/Vite no frontend e NestJS no backend. A infraestrutura de dados fica exclusivamente no backend, com Prisma + PostgreSQL. O Next.js não é parte da arquitetura atual, e por isso não aparece como conexão ou servidor de banco neste projeto.

```text
http://localhost:3000/api
```

A documentação Swagger fica em:

```text
http://localhost:3000/api/docs
```

## Autenticação

O fluxo principal de segurança usa JWT com integração ao Passport.

### Endpoints de autenticação

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

### Fluxo

1. Usuário registra ou faz login.
2. O backend gera `accessToken` e `refreshToken`.
3. O `accessToken` é enviado no header `Authorization: Bearer <token>`.
4. O `JwtStrategy` valida o token e carrega o usuário da sessão.
5. O `RolesGuard` protege endpoints por perfil.

## Autorizações

Áreas protegidas por papéis:

- `ADMIN`
- `COMPANY`
- `USER`

Exemplo de uso de decorators:

```ts
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
```

## Estrutura de módulos de API

### Auth

Responsável por:

- login local;
- geração e validação de tokens;
- refresh do token;
- recuperação e reset de senha.

### Users

- consulta de perfil;
- listagem paginada;
- atualização do próprio perfil;
- atualização por administradores;
- soft delete.

### Categories

- CRUD de categorias;
- validação de nomes duplicados;
- filtros por nome e status;
- controle por administrador.

### Companies

- cadastro e edição de empresas;
- filtros por cidade, estado, CNPJ, status e categoria;
- vínculo com categorias;
- remoção lógica.

### Occurrences

- criação de ocorrência;
- consulta por ID e protocolo;
- filtros por categoria, empresa, cidade, status e data;
- atualização com regras por perfil;
- alteração de status;
- cancelamento;
- histórico completo.

## Observações de segurança

- as senhas são armazenadas com hash via bcrypt;
- tokens de refresh também são armazenados de forma segura;
- o sistema aplica `helmet` e rate limiting;
- filtros globais padronizam respostas de erro;
- validações de DTO são aplicadas via `ValidationPipe`.

## Exemplo de resposta de sucesso

```json
{
  "user": {
    "id": "...",
    "nome": "Administrador",
    "email": "admin@resolvebr.test",
    "role": "ADMIN"
  },
  "accessToken": "...",
  "refreshToken": "..."
}
```

## Boas práticas

- nunca reutilize tokens de refresh em diferentes contextos;
- sempre valide a origem da empresa antes de alterar ocorrências;
- seguir o padrão de histórico para qualquer mudança operacional;
- manter `JWT_SECRET` e `JWT_REFRESH_SECRET` em ambiente seguro.
