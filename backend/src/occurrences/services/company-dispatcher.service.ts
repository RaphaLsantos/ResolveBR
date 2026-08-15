import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CompanyDispatcherService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveForCategory(categoryId: string) {
    const relation = await this.prisma.companyCategory.findMany({
      where: {
        categoryId,
        status: 'ACTIVE',
        company: { status: 'ACTIVE', deletedAt: null },
      },
      include: { company: true },
      orderBy: { createdAt: 'asc' },
    });

    const company = relation[0]?.company;

    if (!company) {
      throw new ConflictException('Não existe empresa responsável cadastrada para esta categoria.');
    }

    return { companyId: company.id };
  }
}
