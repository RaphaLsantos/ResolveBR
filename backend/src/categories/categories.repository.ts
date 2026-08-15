import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesRepository {
  constructor(private readonly prisma: PrismaService) {}
  findMany(args: any) { return this.prisma.category.findMany(args); }
  count(args: any) { return this.prisma.category.count(args); }
  findById(id: string) { return this.prisma.category.findFirst({ where: { id, deletedAt: null }, include: { companyCategories: { include: { company: true } } } }); }
  create(data: any) { return this.prisma.category.create({ data }); }
  update(id: string, data: any) { return this.prisma.category.update({ where: { id }, data }); }
}