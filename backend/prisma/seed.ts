import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const senha = await bcrypt.hash('ResolveBR-dev-only-123!', 10);
  const admin = await prisma.user.upsert({ where: { email: 'admin@resolvebr.test' }, update: {}, create: { nome: 'Administrador de Desenvolvimento', email: 'admin@resolvebr.test', cpf: '52998224725', telefone: '11999990000', senha, role: 'ADMIN', status: 'ACTIVE' } });
  const names = ['Energia', 'Água', 'Saneamento', 'Iluminação Pública', 'Pavimentação', 'Limpeza Urbana', 'Transporte'];
  for (const nome of names) await prisma.category.upsert({ where: { nome }, update: {}, create: { nome, status: 'ACTIVE' } });
  const category = await prisma.category.findUnique({ where: { nome: 'Energia' } });
  const company = await prisma.company.upsert({ where: { cnpj: '12345678000195' }, update: {}, create: { nome: 'Empresa Exemplo ResolveBR', cnpj: '12345678000195', email: 'empresa@resolvebr.test', telefone: '1133334444', cidade: 'São Paulo', estado: 'SP', cep: '01000000', endereco: 'Rua de Desenvolvimento, 100', status: 'ACTIVE' } });
  if (category) await prisma.companyCategory.upsert({ where: { companyId_categoryId: { companyId: company.id, categoryId: category.id } }, update: {}, create: { companyId: company.id, categoryId: category.id } });
  console.log(`Seed concluído para ${admin.email}`);
}

main().finally(() => prisma.$disconnect());