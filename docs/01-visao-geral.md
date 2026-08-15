# Visão geral do ResolveBR

O ResolveBR é uma solução para gerir ocorrências e demandas em contexto organizacional, com foco em empresas, categorias, usuários e rastreabilidade das ações realizadas.

## Propósito

A plataforma foi desenhada para:

- centralizar registros de ocorrências;
- conectar ocorrências a categorias e empresas;
- facilitar o acompanhamento por status e histórico;
- controlar acesso com perfis de usuário, empresa e administrador;
- oferecer padrões de rastreabilidade e auditoria.

## Personas do sistema

### Usuário comum

- registra ocorrências;
- consulta suas próprias demandas;
- pode alterar apenas dados permitidos;
- não pode alterar status operacional.

### Empresa / responsável

- consulta ocorrências relacionadas à sua empresa;
- atualiza status operacional das ocorrências atribuídas;
- acessa apenas o escopo vinculado à empresa.

### Administrador

- controla usuários e empresas;
- cria, edita e remove categorias;
- gerencia vínculos entre empresas e categorias;
- administra status e regra de negócio do sistema.

## Módulos principais

### Backend

- `auth`: cadastro, login, refresh token, recuperação de senha
- `users`: gestão de usuários e perfis
- `categories`: CRUD de categorias
- `companies`: cadastro, filtros e associação de categorias
- `occurrences`: criação, consulta, atualização, status e histórico
- `shared`: decorators, enums, guards, interceptors, filters

### Frontend

A interface atual está em fase inicial e foi preparada como base para consumo da API.

## Regras de negócio centrais

- usuários possuem status e papel;
- empresas podem estar vinculadas a várias categorias;
- ocorrências pertencem a uma categoria, um usuário e opcionalmente uma empresa;
- cada ocorrência registra histórico de mudanças;
- operações de exclusão usam soft delete;
- apenas usuários autorizados podem alterar campos sensíveis.

## Canvas funcional resumido

```text
Entrada -> Autenticação -> CRUD -> Vinculos -> Ocorrências -> Histórico -> Relatórios
```

## Escopo atual do código

O projeto já entrega a base funcional da API, incluindo:

- cadastro e autenticação;
- gerenciamento de usuários;
- gestão de categorias e empresas;
- vínculo empresa-categoria;
- registros de ocorrência com protocolo;
- histórico e transições de status.

## Limitações conhecidas

- o frontend ainda está em desenvolvimento inicial;
- a documentação e a visualização de dados ainda podem ser ampliadas;
- a aplicação exige configuração correta de ambiente antes do uso em conjunto.
