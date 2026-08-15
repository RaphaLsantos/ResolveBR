# Configuração e execução do projeto

## Requisitos

Antes de iniciar, confirme que o ambiente local atende aos itens abaixo:

- Node.js 20+
- npm
- Docker Desktop ou Docker Engine
- Git

## 1. Clonando o repositório

```bash
git clone <url-do-repositorio>
cd ResolveBR
```

## 2. Configurando o backend

Acesse a pasta do backend:
#### Banco de dados e conexão

O projeto usa PostgreSQL como banco relacional e Prisma como ferramenta de acesso e migração.

O arquivo de ambiente principal fica em `backend/.env` com a variável:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resolvebr?schema=public
```

Essa variável é lida pelo Prisma e pelo NestJS para conectar ao banco. Ela informa:

- driver: PostgreSQL
- usuário: `postgres`
- senha: `postgres`
- host: `localhost`
- porta: `5432`
- banco: `resolvebr`
- schema: `public`

O Prisma usa essa string para criar o cliente, executar migrations e consultar os modelos definidos em `schema.prisma`.

### O papel do Prisma no projeto

O Prisma não é apenas uma biblioteca opcional; ele é a base da persistência do sistema. Ele:

- centraliza a modelagem dos dados;
- gera o cliente TypeScript seguro;
- sincroniza o schema com o PostgreSQL via migrations;
- permite estruturas de relacionamento com entidades como `CompanyCategory` e `OccurrenceHistory`;
- facilita manutenção e evolução do banco sem escrever SQL manual complexamente.

### Sobre o Next.js

Apesar do nome de framework JavaScript ser muito usado em projetos fullstack, este projeto não usa Next.js para a conexão com o banco. A arquitetura atual é:

- Frontend: React + Vite
- Backend: NestJS
- Banco: PostgreSQL + Prisma

Ou seja, a conexão ao banco é feita no backend em NestJS e não no frontend ou no Next.js. Se houvesse um Next.js, ele teria seu próprio servidor e conexão, mas aqui o Prisma está integrado ao backend do NestJS.

---

Acesse a pasta do backend:
```bash
cd backend
cp .env.example .env
```

Edite o arquivo `.env` com os valores reais do ambiente local. O exemplo padrão já inclui:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resolvebr?schema=public
JWT_SECRET=change-me
JWT_REFRESH_SECRET=change-me-refresh
PORT=3000
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=resolvebr
```

### Instalar dependências

```bash
npm install
```

### Subir o banco de dados

```bash
docker compose up -d postgres
```

### Gerar Prisma Client e rodar migrações

```bash
npx prisma generate
npx prisma migrate dev
```

### Popular dados iniciais

```bash
npx prisma db seed
```

### Iniciar backend em desenvolvimento

```bash
npm run start:dev
```

### Build do backend

```bash
npm run build
```

## 3. Configurando o frontend

Acesse a pasta:

```bash
cd frontend
npm install
npm run dev
```

### Build do frontend

```bash
npm run build
```

## 4. Endpoints relevantes

Após iniciar o backend, os acessos principais serão:

- API base: `http://localhost:3000/api`
- Swagger: `http://localhost:3000/api/docs`

## 5. Acesso ao Prisma Studio

```bash
cd backend
npx prisma studio
```

## 6. Testes

### Backend

```bash
npm test
npm run test:e2e
```

### Frontend

O frontend atual tem configuração mínima para build e compilação com Vite.

## 7. Usuário de desenvolvimento

O seed cria um usuário administrativo padrão:

- email: `admin@resolvebr.test`
- senha: definida no seed do Prisma

> Recomenda-se alterar a senha antes de qualquer ambiente compartilhado ou de produção.

## 8. Dicas de operação

- mantenha `.env` fora do controle de versão em ambientes reais;
- confira se o Docker está ativo antes de subir o PostgreSQL;
- sempre rode `npx prisma generate` após alterar o schema;
- valide build e lint antes de abrir pull request.
