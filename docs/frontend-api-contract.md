# Contrato inicial entre Frontend e Backend

Este documento registra o contrato identificado nos controllers e DTOs atuais do backend. Os endpoints abaixo devem ser tratados como a referência de integração até que a equipe os altere conscientemente.

## URL base

O backend aplica o prefixo global `api` e versionamento URI `v1`. Em desenvolvimento, a URL base esperada pelo frontend é:

```text
http://localhost:3000/api/v1
```

## Autenticação

### Login

```http
POST /auth/login
Content-Type: application/json
```

Body:

```json
{
  "email": "joao@email.com",
  "senha": "SenhaForte123!"
}
```

Resposta esperada:

```json
{
  "user": {
    "id": "uuid",
    "nome": "João da Silva",
    "email": "joao@email.com",
    "cpf": "12345678909",
    "telefone": "(11) 99999-9999",
    "role": "CITIZEN",
    "status": "ACTIVE"
  },
  "accessToken": "jwt",
  "refreshToken": "jwt"
}
```

### Cadastro

```http
POST /auth/register
Content-Type: application/json
```

Body obrigatório:

```json
{
  "nome": "João da Silva",
  "email": "joao@email.com",
  "cpf": "12345678909",
  "telefone": "(11) 99999-9999",
  "senha": "SenhaForte123!"
}
```

O cadastro atual do backend **não aceita apenas nome, e-mail e senha**. CPF e telefone são obrigatórios.

### Renovação de token

```http
POST /auth/refresh
Content-Type: application/json
```

Body:

```json
{
  "refreshToken": "jwt"
}
```

### Logout

```http
POST /auth/logout
Content-Type: application/json
```

Body:

```json
{
  "refreshToken": "jwt"
}
```

## Usuário autenticado

### Consultar perfil

```http
GET /users/me
Authorization: Bearer <accessToken>
```

### Atualizar perfil

```http
PUT /users/me
Authorization: Bearer <accessToken>
Content-Type: application/json
```

Body permitido atualmente:

```json
{
  "nome": "Maria Silva",
  "telefone": "(11) 99999-9999",
  "foto": "https://example.com/avatar.png"
}
```

O endpoint atual **não permite alterar o e-mail** pelo DTO de usuário.

## Ocorrências

Todas as rotas de ocorrências exigem `Authorization: Bearer <accessToken>`.

### Listar

```http
GET /occurrences?page=1&limit=20&status=OPEN
```

Filtros disponíveis incluem `status`, `categoriaId`, `empresaId`, `cidade`, `estado`, `prioridade`, `dataInicio` e `dataFim`.

### Criar

```http
POST /occurrences
Content-Type: application/json
```

Body atual:

```json
{
  "titulo": "Poste apagado",
  "descricao": "O poste está sem iluminação há três dias.",
  "categoriaId": "d5d3d6f2-4a18-4df5-bd68-7ab9b9f4a540",
  "prioridade": "MEDIUM",
  "latitude": -23.5234,
  "longitude": -46.5678,
  "endereco": "Rua Exemplo, 100",
  "cidade": "São Paulo",
  "estado": "SP",
  "cep": "08000-000"
}
```

Pontos importantes para o frontend:

- O backend usa nomes em português: `titulo`, `descricao` e `categoriaId`.
- `categoriaId` precisa ser um UUID real, não o nome exibido na tela.
- Latitude e longitude são opcionais.
- O DTO atual é JSON; o upload de fotos ainda não aparece no controller/DTO de criação.

### Detalhes

```http
GET /occurrences/:id
Authorization: Bearer <accessToken>
```

### Histórico

```http
GET /occurrences/:id/history
Authorization: Bearer <accessToken>
```

### Atualização de status

```http
PATCH /occurrences/:id/status
Authorization: Bearer <accessToken>
```

Essa rota está restrita a usuários com role administrativa ou empresa.

## Pendências de contrato

Antes de trocar os mocks pela API, a equipe precisa confirmar:

1. Formato final das respostas paginadas de ocorrências.
2. Valores finais dos enums de role e status.
3. Endpoint e estratégia de upload de fotos.
4. Endpoint de categorias para preencher `categoriaId`.
5. Fluxo de refresh token no frontend.
6. Se o perfil deverá permitir alteração de e-mail em uma rota específica.

## Integrações adicionadas pelo frontend

O frontend agora consome `GET /categories`, `GET /occurrences`, `POST /occurrences`, `GET /occurrences/:id` e `GET /occurrences/:id/history`. O dashboard deriva seus indicadores da lista de ocorrências, e o painel administrativo usa `PATCH /occurrences/:id/status` para usuários com role administrativa.

## Upload de fotos

O componente de seleção e preview já está pronto no frontend, mas o backend atual não possui endpoint de fotos nos controllers revisados. A integração permanece intencionalmente local até a definição de um contrato, preferencialmente:

```http
POST /api/v1/occurrences/:id/photos
Content-Type: multipart/form-data
```

O contrato deverá definir o nome do campo, limites de tamanho e quantidade, tipos MIME aceitos, resposta com URLs públicas e política de remoção. O frontend não deve enviar arquivos para `POST /occurrences` enquanto o backend aceitar apenas JSON no `CreateOccurrenceDto`.
