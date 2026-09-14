import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}
  findMany(args: any) { return this.prisma.user.findMany(args); }
  count(args: any) { return this.prisma.user.count(args); }
  findById(id: string) { return this.prisma.user.findFirst({ where: { id, deletedAt: null } as any }); }
  update(id: string, data: any) { return this.prisma.user.update({ where: { id }, data }); }
}