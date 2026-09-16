# ResolveBR Frontend

## Desenvolvimento

```bash
npm install
cp .env.example .env
npm run dev
```

No Windows PowerShell, copie manualmente `.env.example` para `.env` se `cp` não estiver disponível.

## Variáveis de ambiente

```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_USE_MOCKS=true
```

Use `VITE_USE_MOCKS=true` para desenvolver sem o backend. Use `VITE_USE_MOCKS=false` com o NestJS rodando na porta configurada.

## Validação

```bash
npm run build
npm run lint
```

## Fluxos integrados

O frontend possui autenticação, refresh token, logout, perfil, categorias, dashboard, listagem, criação, detalhes, histórico e painel administrativo. O painel administrativo exige `user.role === "admin"` e a API também protege as operações por role.

O upload de fotos possui seleção e preview local. A publicação dos arquivos aguarda um endpoint de upload definido no backend.
