-- Sprint 2: soft delete, categories, companies and company-category links
ALTER TABLE "users" ADD COLUMN "deletedAt" TIMESTAMP(3);
CREATE INDEX "users_role_idx" ON "users"("role");
CREATE INDEX "users_status_idx" ON "users"("status");
CREATE INDEX "users_deletedAt_idx" ON "users"("deletedAt");

CREATE TABLE "categories" (
  "id" TEXT NOT NULL,
  "nome" TEXT NOT NULL,
  "icone" TEXT,
  "cor" TEXT,
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3),
  CONSTRAINT "categories_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "categories_nome_key" ON "categories"("nome");
CREATE INDEX "categories_status_idx" ON "categories"("status");
CREATE INDEX "categories_deletedAt_idx" ON "categories"("deletedAt");

CREATE TABLE "companies" (
  "id" TEXT NOT NULL,
  "nome" TEXT NOT NULL,
  "cnpj" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "telefone" TEXT NOT NULL,
  "cidade" TEXT NOT NULL,
  "estado" TEXT NOT NULL,
  "cep" TEXT NOT NULL,
  "endereco" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "deletedAt" TIMESTAMP(3),
  CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "companies_cnpj_key" ON "companies"("cnpj");
CREATE INDEX "companies_cidade_idx" ON "companies"("cidade");
CREATE INDEX "companies_estado_idx" ON "companies"("estado");
CREATE INDEX "companies_status_idx" ON "companies"("status");
CREATE INDEX "companies_deletedAt_idx" ON "companies"("deletedAt");

CREATE TABLE "company_categories" (
  "companyId" TEXT NOT NULL,
  "categoryId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "company_categories_pkey" PRIMARY KEY ("companyId", "categoryId")
);
CREATE INDEX "company_categories_categoryId_idx" ON "company_categories"("categoryId");
ALTER TABLE "company_categories" ADD CONSTRAINT "company_categories_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
ALTER TABLE "company_categories" ADD CONSTRAINT "company_categories_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "categories"("id") ON DELETE RESTRICT ON UPDATE CASCADE;