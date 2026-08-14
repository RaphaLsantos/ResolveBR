import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OccurrenceProtocolService {
  constructor(private readonly prisma: PrismaService) {}

  async generate(): Promise<string> {
    const year = new Date().getFullYear();
    const prefix = `RES-${year}-`;
    const last = await this.prisma.occurrence.findFirst({
      where: {
        protocolo: { startsWith: prefix },
      },
      orderBy: { protocolo: 'desc' },
    });

    const sequence = last ? Number(last.protocolo.slice(prefix.length)) + 1 : 1;
    return `${prefix}${String(sequence).padStart(6, '0')}`;
  }
}
