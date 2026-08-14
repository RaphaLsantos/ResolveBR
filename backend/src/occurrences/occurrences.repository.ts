import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OccurrencesRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(data: Prisma.OccurrenceCreateInput) {
    return this.prisma.occurrence.create({ data });
  }

  findMany(args: Prisma.OccurrenceFindManyArgs) {
    return this.prisma.occurrence.findMany(args);
  }

  findById(id: string, include?: Prisma.OccurrenceInclude) {
    return this.prisma.occurrence.findFirst({
      where: { id, deletedAt: null },
      include,
    });
  }

  findByProtocol(protocolo: string, include?: Prisma.OccurrenceInclude) {
    return this.prisma.occurrence.findFirst({
      where: { protocolo },
      include,
    });
  }

  update(id: string, data: Prisma.OccurrenceUpdateInput) {
    return this.prisma.occurrence.update({ where: { id }, data });
  }

  count(args: Prisma.OccurrenceCountArgs) {
    return this.prisma.occurrence.count(args);
  }

  softDelete(id: string) {
    return this.prisma.occurrence.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  createHistory(data: Prisma.OccurrenceHistoryCreateInput) {
    return this.prisma.occurrenceHistory.create({ data });
  }

  findHistoryByOccurrenceId(occurrenceId: string) {
    return this.prisma.occurrenceHistory.findMany({
      where: { occurrenceId },
      orderBy: { createdAt: 'asc' },
    });
  }
}
