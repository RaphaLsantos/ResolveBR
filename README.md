# ResolveBR 🚀

<<<<<<< Updated upstream
O **ResolveBR** é uma plataforma moderna desenvolvida para centralizar e agilizar a resolução de problemas e demandas em território nacional. O projeto utiliza uma arquitetura de **monorepo**, separando claramente as responsabilidades entre o cliente (frontend) e o servidor (backend).

---

## 🏗️ Arquitetura do Projeto

O projeto está organizado em um monorepo para facilitar a colaboração em equipe e o compartilhamento de contextos entre o desenvolvimento frontend e backend.

### Estrutura de Pastas

| Pasta | Descrição | Tecnologias Principais |
| :--- | :--- | :--- |
| `frontend/` | Interface do usuário (SPA) | React 19, Vite, Tailwind CSS 4, Shadcn/UI |
| `backend/` | API REST e Regras de Negócio | NestJS, Prisma ORM, PostgreSQL |
| `docs/` | Documentação técnica e guias | Markdown |

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19**: Biblioteca para construção de interfaces modernas.
- **Vite 8**: Ferramenta de build extremamente rápida.
- **Tailwind CSS 4**: Framework utilitário para estilização eficiente.
- **Shadcn/UI**: Componentes de interface acessíveis e altamente customizáveis.
- **TypeScript**: Tipagem estática para maior segurança no desenvolvimento.

### Backend
- **NestJS**: Framework Node.js progressivo para construção de aplicativos eficientes e escaláveis.
- **Prisma ORM**: ORM de última geração para interação com o banco de dados.
- **PostgreSQL**: Banco de dados relacional robusto.
- **Docker**: Containerização do ambiente de banco de dados e aplicação.
- **Swagger**: Documentação automática da API.
- **Passport/JWT**: Autenticação segura de usuários.

---

## 🚀 Como Iniciar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 20 ou superior recomendada)
- [Docker](https://www.docker.com/) (para o banco de dados)
- [npm](https://www.npmjs.com/)

### 1. Configurando o Backend
```bash
cd backend
npm install

# Inicie o banco de dados via Docker
docker-compose up -d

# Execute as migrações do Prisma
npx prisma migrate dev

# Inicie o servidor em modo de desenvolvimento
npm run start:dev
```

### 2. Configurando o Frontend
```bash
cd frontend
npm install

# Inicie o servidor de desenvolvimento do Vite
npm run dev
```

---

## 📋 Funcionalidades em Desenvolvimento

- [x] Estruturação base do Monorepo.
- [x] Configuração inicial do Frontend com Tailwind 4 e Shadcn/UI.
- [x] Configuração inicial do Backend com NestJS e Prisma.
- [ ] Implementação do fluxo de autenticação (JWT).
- [ ] Modelagem completa do banco de dados para demandas.
- [ ] Integração entre Frontend e Backend.

---

## 👥 Contribuidores

Agradecemos às pessoas que contribuem para o desenvolvimento deste projeto:

- **Raphael** 
- **Vitor** 
- **Equipe ResolveBR**

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).
=======
## Backend

Os comandos abaixo devem ser executados a partir de `backend/`. Docker Desktop deve estar instalado e em execução. Copie `.env.example` para `.env` e ajuste apenas os valores do ambiente local.

```bash
docker compose up -d postgres
npm install
npx prisma generate
npx prisma migrate dev
npx prisma db seed
npm run start:dev
```

API: `http://localhost:3000/api`

Swagger: `http://localhost:3000/api/docs`

Prisma Studio:

```bash
npx prisma studio
```

Testes e validações:

```bash
npm test
npm run test:e2e
npm run build
```

O seed usa somente dados fictícios de desenvolvimento. O usuário administrativo criado é `admin@resolvebr.test`, com a senha definida no arquivo de seed; altere-a antes de qualquer ambiente compartilhado.

## Sprint 2

Foram adicionados CRUDs de usuários, categorias e empresas, RBAC com `@Roles()`/`RolesGuard`, paginação, filtros, ordenação controlada, soft delete, validação de CNPJ e relacionamento N:N `CompanyCategory`. O banco permanece preparado para relacionar ocorrências na Sprint 3, sem implementar o módulo de ocorrências.

>>>>>>> Stashed changes
