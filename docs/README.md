# Documentação ResolveBR

## Introdução

Este diretório reúne toda a documentação do projeto, organizada para atender tanto a equipe técnica quanto a liderança e stakeholders. O objetivo é facilitar o entendimento da solução, da arquitetura, dos fluxos de negócio e dos processos de desenvolvimento e operação.

## Visão geral do projeto

O ResolveBR é uma plataforma de gestão de ocorrências e demandas, estruturada em monorepo com:

- frontend em React + Vite;
- backend em NestJS;
- banco relacional em PostgreSQL;
- ORM Prisma para modelagem e persistência;
- autenticação e autorização por perfil;
- histórico de mudanças e rastreabilidade de ocorrências.

## Objetivo da documentação

A documentação foi dividida para servir a diferentes públicos:

- equipe de desenvolvimento: arquitetura, configuração, API, banco e boas práticas;
- gestão e stakeholders: visão executiva, negócio, valor gerado e estrutura do sistema;
- onboarding: processo de execução local e entendimento da solução.

## Estrutura da documentação

```text
docs/
├── README.md
├── 01-visao-geral.md
├── 02-arquitetura.md
├── 03-configuracao-e-execucao.md
├── 04-api-e-autenticacao.md
├── 05-arquitetura-detalhada.md
├── 06-producao-e-desenvolvimento.md
├── 07-visao-executiva.md
└── .gitkeep
```

## Navegação rápida

### Visão geral
- [01-visao-geral.md](./01-visao-geral.md) — apresentação do sistema, objetivos e escopo

### Arquitetura
- [02-arquitetura.md](./02-arquitetura.md) — visão geral da arquitetura
- [05-arquitetura-detalhada.md](./05-arquitetura-detalhada.md) — detalhamento técnico da estrutura do projeto

### Execução e ambiente
- [03-configuracao-e-execucao.md](./03-configuracao-e-execucao.md) — setup local, variáveis de ambiente e execução
- [06-producao-e-desenvolvimento.md](./06-producao-e-desenvolvimento.md) — práticas de produção, desenvolvimento e operação

### API e segurança
- [04-api-e-autenticacao.md](./04-api-e-autenticacao.md) — endpoints, autenticação, autorização e fluxos de segurança

### Execução e apresentação
- [07-visao-executiva.md](./07-visao-executiva.md) — visão executiva, valor de negócio e posicionamento estratégico

## Arquitetura em resumo

```mermaid
flowchart LR
    A[Frontend React] -->|HTTP/JSON| B[Backend NestJS]
    B --> C[Prisma]
    C --> D[PostgreSQL]
    B --> E[JWT + Guards]
    B --> F[Regras de negócio]
```

## Observações importantes

- o backend é responsável pela autenticação, regras de negócio e persistência;
- o frontend consome a API e não acessa o banco diretamente;
- o Prisma centraliza o schema do banco e as migrações;
- a documentação foi organizada para facilitar onboarding, manutenção e apresentações executivas.

## Ordem recomendada de leitura

1. [07-visao-executiva.md](./07-visao-executiva.md)
2. [02-arquitetura.md](./02-arquitetura.md)
3. [03-configuracao-e-execucao.md](./03-configuracao-e-execucao.md)
4. [04-api-e-autenticacao.md](./04-api-e-autenticacao.md)
5. [05-arquitetura-detalhada.md](./05-arquitetura-detalhada.md)
6. [06-producao-e-desenvolvimento.md](./06-producao-e-desenvolvimento.md)
7. [01-visao-geral.md](./01-visao-geral.md)

## Conclusão

A documentação do ResolveBR foi organizada para oferecer uma visão completa, clara e profissional do projeto, cobrindo desde a proposta de negócio até a implementação técnica e os padrões de operação.
