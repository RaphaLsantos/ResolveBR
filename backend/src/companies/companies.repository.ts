import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class CompaniesRepository {
  constructor(private readonly prisma: PrismaService) {}
  findMany(args: any) { return this.prisma.company.findMany(args); }
  count(args: any) { return this.prisma.company.count(args); }
  findById(id: string) { return this.prisma.company.findFirst({ where: { id, deletedAt: null }, include: { companyCategories: { include: { category: true } } } }); }
  create(data: any) { return this.prisma.company.create({ data }); }
  update(id: string, data: any) { return this.prisma.company.update({ where: { id }, data }); }
  link(companyId: string, categoryId: string) { return this.prisma.companyCategory.create({ data: { companyId, categoryId } }); }
  unlink(companyId: string, categoryId: string) { return this.prisma.companyCategory.delete({ where: { companyId_categoryId: { companyId, categoryId } } }); }
}