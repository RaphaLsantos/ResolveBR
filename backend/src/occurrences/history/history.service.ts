import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class HistoryService {
  constructor(private readonly prisma: PrismaService) {}

  async getHistory(occurrenceId: string) {
    return this.prisma.occurrenceHistory.findMany({
      where: { occurrenceId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async log(occurrenceId: string, usuarioId: string, acao: string, descricao?: string) {
    return this.prisma.occurrenceHistory.create({
      data: {
        occurrenceId,
        usuarioId,
        acao,
        descricao,
      },
    });
  }
}
