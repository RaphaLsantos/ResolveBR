# Produção, desenvolvimento e boas práticas

## Ambiente de desenvolvimento

Para rodar localmente, a aplicação exige:

- Node.js 20+
- npm
- Docker
- PostgreSQL
- ambiente `.env` no backend

### Variáveis principais

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/resolvebr?schema=public
JWT_SECRET=change-me
JWT_REFRESH_SECRET=change-me-refresh
PORT=3000
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=resolvebr
```

## Papel das variáveis de ambiente

As variáveis do backend são fundamentais para:

- conectar ao banco;
- gerar e validar JWT;
- definir a porta da API;
- configurar o container PostgreSQL.

## Banco em desenvolvimento

No ambiente local, o banco roda em container Docker com `docker-compose.yml`:

```bash
cd backend
docker compose up -d postgres
```

A vantagem é que o ambiente fica isolado, replicável e consistente entre computadores.

## Prisma e migrations

O Prisma é o responsável por manter o schema e evoluir o banco de forma versionada.

Comandos úteis:

```bash
cd backend
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

### Quando usar migrations

Toda mudança no schema, como:

- novo campo;
- tipo alterado;
- nova tabela;
- relacionamento novo;

deve ser refletida em migration do Prisma.

## Cuidados em produção

Em produção, recomenda-se:

- usar variáveis sensíveis via secrets ou ambiente seguro;
- não deixar `DATABASE_URL` exposta em repositórios públicos;
- usar `NODE_ENV=production`;
- proteger endpoints administrativos;
- configurar logs e monitoramento;
- realizar backups regulares do PostgreSQL;
- validar `npx prisma migrate deploy` em ambiente de deploy.

## Segurança da aplicação

O backend já aplica:

- `helmet` para headers seguros;
- `express-rate-limit` para proteção contra abuso;
- `ValidationPipe` para validações de entrada;
- JWT e guards para autorização;
- `bcrypt` para hashing de senhas.

## Checklist antes de deploy

- backend compilando sem erro;
- frontend compilando sem erro;
- `.env` com segredos corretos;
- banco PostgreSQL acessível;
- prisma generate executado;
- migrations aplicadas;
- usuário admin padronizado configurado;
- testes e build conferidos.

## Conclusão

Este projeto foi estruturado para funcionar com uma arquitetura moderna e organizada:

- frontend isolado e leve;
- backend com regras e segurança;
- Prisma como camada de persistência e controle do banco;
- PostgreSQL como banco relacional principal;
- ambiente local em Docker para simplicidade e reprodutibilidade.
