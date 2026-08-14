# ResolveBR 🚀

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

- **Raphael Santos** ([@RaphaLsantos](https://github.com/RaphaLsantos))
- **Equipe ResolveBR**

---

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).
