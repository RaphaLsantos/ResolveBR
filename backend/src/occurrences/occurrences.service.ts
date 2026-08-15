import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOccurrenceDto } from './dto/create-occurrence.dto';
import { UpdateOccurrenceDto } from './dto/update-occurrence.dto';
import { UpdateOccurrenceStatusDto } from './dto/update-occurrence-status.dto';
import { CancelOccurrenceDto } from './dto/cancel-occurrence.dto';
import { OccurrenceQueryDto } from './dto/occurrence-query.dto';
import { OccurrencePriority } from './enums/occurrence-priority.enum';
import { OccurrenceStatus } from './enums/occurrence-status.enum';
import { CompanyDispatcherService } from './services/company-dispatcher.service';
import { OccurrenceProtocolService } from './services/occurrence-protocol.service';
import { OccurrenceStatusService } from './services/occurrence-status.service';
import { HistoryService } from './history/history.service';

@Injectable()
export class OccurrencesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly companyDispatcherService: CompanyDispatcherService,
    private readonly protocolService: OccurrenceProtocolService,
    private readonly statusService: OccurrenceStatusService,
    private readonly historyService: HistoryService,
  ) {}

  private buildWhere(query: OccurrenceQueryDto, currentUser: any) {
    const allowed: Prisma.OccurrenceWhereInput = { deletedAt: null };

    if (currentUser.role === 'USER') {
      allowed.usuarioId = currentUser.id;
    }

    if (currentUser.role === 'COMPANY') {
      allowed.empresaId = currentUser.companyId ?? undefined;
    }

    if (query.status) allowed.status = query.status;
    if (query.categoriaId) allowed.categoriaId = query.categoriaId;
    if (query.empresaId) allowed.empresaId = query.empresaId;
    if (query.cidade) allowed.cidade = { contains: query.cidade, mode: 'insensitive' };
    if (query.estado) allowed.estado = query.estado.toUpperCase();
    if (query.prioridade) allowed.prioridade = query.prioridade;
    if (query.usuarioId) allowed.usuarioId = query.usuarioId;
    if (query.dataInicio || query.dataFim) {
      allowed.createdAt = {} as Prisma.DateTimeFilter;
      if (query.dataInicio) {
        (allowed.createdAt as Prisma.DateTimeFilter).gte = query.dataInicio;
      }
      if (query.dataFim) {
        (allowed.createdAt as Prisma.DateTimeFilter).lte = query.dataFim;
      }
    }

    return allowed;
  }

  async list(query: OccurrenceQueryDto, currentUser: any) {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(100, Math.max(1, Number(query.limit ?? 20)));
    const validSortFields = ['createdAt', 'updatedAt', 'prioridade', 'status'];
    const sortBy = validSortFields.includes(query.sortBy ?? '') ? (query.sortBy ?? 'createdAt') : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';

    const where = this.buildWhere(query, currentUser);
    const [data, total] = await Promise.all([
      this.prisma.occurrence.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { [sortBy]: sortOrder },
        include: {
          user: { select: { id: true, nome: true, email: true, role: true } },
          category: true,
          company: true,
        },
      }),
      this.prisma.occurrence.count({ where }),
    ]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string, currentUser: any) {
    const occurrence = await this.prisma.occurrence.findFirst({
      where: { id, deletedAt: null },
      include: {
        user: { select: { id: true, nome: true, email: true, role: true } },
        category: true,
        company: true,
        history: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!occurrence) throw new NotFoundException('Ocorrência não encontrada');
    this.assertAccess(currentUser, occurrence);
    return occurrence;
  }

  async findByProtocol(protocolo: string) {
    const occurrence = await this.prisma.occurrence.findFirst({
      where: { protocolo, deletedAt: null },
      include: {
        user: { select: { id: true, nome: true, email: true, role: true } },
        category: true,
        company: true,
        history: { orderBy: { createdAt: 'asc' } },
      },
    });

    if (!occurrence) {
      throw new NotFoundException('Ocorrência não encontrada');
    }

    return occurrence;
  }

  async create(dto: CreateOccurrenceDto, currentUser: any) {
    if (dto.prioridade === OccurrencePriority.CRITICAL) {
      throw new BadRequestException('Prioridade CRITICAL não é permitida na criação da ocorrência.');
    }

    const category = await this.prisma.category.findFirst({ where: { id: dto.categoriaId, status: 'ACTIVE', deletedAt: null } });
    if (!category) throw new NotFoundException('Categoria não encontrada ou inativa');

    let companyId: string | null = null;
    try {
      const resolved = await this.companyDispatcherService.resolveForCategory(dto.categoriaId);
      companyId = resolved.companyId;
    } catch (error) {
      throw error;
    }

    const protocol = await this.protocolService.generate();

    return this.prisma.$transaction(async (tx) => {
      const occurrence = await tx.occurrence.create({
        data: {
          protocolo: protocol,
          titulo: dto.titulo,
          descricao: dto.descricao,
          usuarioId: currentUser.id,
          categoriaId: dto.categoriaId,
          empresaId: companyId,
          status: OccurrenceStatus.OPEN,
          prioridade: dto.prioridade ?? OccurrencePriority.MEDIUM,
          latitude: dto.latitude,
          longitude: dto.longitude,
          endereco: dto.endereco,
          numero: dto.numero,
          bairro: dto.bairro,
          cidade: dto.cidade,
          estado: dto.estado?.toUpperCase(),
          cep: dto.cep,
        },
      });

      await tx.occurrenceHistory.create({
        data: {
          occurrenceId: occurrence.id,
          usuarioId: currentUser.id,
          statusAnterior: null,
          statusNovo: OccurrenceStatus.OPEN,
          acao: 'CREATED',
          descricao: 'Ocorrência criada',
        },
      });

      if (companyId) {
        await tx.occurrence.update({
          where: { id: occurrence.id },
          data: { status: OccurrenceStatus.ASSIGNED },
        });

        await tx.occurrenceHistory.create({
          data: {
            occurrenceId: occurrence.id,
            usuarioId: currentUser.id,
            statusAnterior: OccurrenceStatus.OPEN,
            statusNovo: OccurrenceStatus.ASSIGNED,
            acao: 'ASSIGNED',
            descricao: 'Ocorrência atribuída à empresa responsável',
          },
        });
      }

      return tx.occurrence.findUnique({
        where: { id: occurrence.id },
        include: {
          user: { select: { id: true, nome: true, email: true, role: true } },
          category: true,
          company: true,
          history: { orderBy: { createdAt: 'asc' } },
        },
      });
    });
  }

  async update(id: string, dto: UpdateOccurrenceDto, currentUser: any) {
    const occurrence = await this.findById(id, currentUser);

    if (currentUser.role === 'USER' && occurrence.status !== OccurrenceStatus.OPEN) {
      throw new ForbiddenException('Usuário só pode alterar ocorrências ainda em aberto');
    }

    if (currentUser.role === 'USER' && ('empresaId' in dto || 'status' in dto)) {
      throw new ForbiddenException('Você não pode alterar campos administrativos da ocorrência');
    }

    const data: Prisma.OccurrenceUpdateInput = { ...dto };
    if (dto.estado) data.estado = dto.estado.toUpperCase();

    if (dto.prioridade && currentUser.role === 'USER' && dto.prioridade !== occurrence.prioridade) {
      throw new ForbiddenException('Usuário não pode alterar prioridade');
    }

    const updated = await this.prisma.occurrence.update({
      where: { id },
      data,
    });

    return updated;
  }

  async updateStatus(id: string, dto: UpdateOccurrenceStatusDto, currentUser: any) {
    const occurrence = await this.findById(id, currentUser);

    if (currentUser.role === 'USER') {
      throw new ForbiddenException('Usuário comum não pode alterar status operacional');
    }

    if (currentUser.role === 'COMPANY' && occurrence.empresaId !== currentUser.companyId) {
      throw new ForbiddenException('Você não pode alterar o status de uma ocorrência de outra empresa');
    }

    this.statusService.assertTransition(occurrence.status, dto.status);

    const finalData: Prisma.OccurrenceUpdateInput = {
      status: dto.status,
      ...(dto.status === OccurrenceStatus.RESOLVED ? { dataResolucao: new Date() } : {}),
    };

    const updated = await this.prisma.$transaction(async (tx) => {
      const result = await tx.occurrence.update({
        where: { id },
        data: finalData,
      });

      await tx.occurrenceHistory.create({
        data: {
          occurrenceId: id,
          usuarioId: currentUser.id,
          statusAnterior: occurrence.status,
          statusNovo: dto.status,
          acao: dto.status,
          descricao: `Status alterado para ${dto.status}`,
        },
      });

      return result;
    });

    return updated;
  }

  async cancel(id: string, dto: CancelOccurrenceDto, currentUser: any) {
    const occurrence = await this.findById(id, currentUser);

    if (currentUser.role === 'USER' && occurrence.usuarioId !== currentUser.id) {
      throw new ForbiddenException('Você não pode cancelar uma ocorrência de outro usuário');
    }

    if (currentUser.role === 'COMPANY' && occurrence.empresaId !== currentUser.companyId) {
      throw new ForbiddenException('Você não pode cancelar uma ocorrência de outra empresa');
    }

    this.statusService.assertTransition(occurrence.status, OccurrenceStatus.CANCELLED);

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.occurrence.update({
        where: { id },
        data: { status: OccurrenceStatus.CANCELLED },
      });

      await tx.occurrenceHistory.create({
        data: {
          occurrenceId: id,
          usuarioId: currentUser.id,
          statusAnterior: occurrence.status,
          statusNovo: OccurrenceStatus.CANCELLED,
          acao: 'CANCELLED',
          descricao: dto.descricao ?? 'Ocorrência cancelada',
        },
      });

      return updated;
    });
  }

  async remove(id: string, currentUser: any) {
    const occurrence = await this.findById(id, currentUser);

    if (currentUser.role !== 'ADMIN' && occurrence.usuarioId !== currentUser.id) {
      throw new ForbiddenException('Você não pode remover esta ocorrência');
    }

    return this.prisma.occurrence.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async getHistory(id: string, currentUser: any) {
    const occurrence = await this.findById(id, currentUser);
    return this.historyService.getHistory(occurrence.id);
  }

  private assertAccess(currentUser: any, occurrence: any) {
    if (currentUser.role === 'ADMIN') return;
    if (currentUser.role === 'USER' && occurrence.usuarioId !== currentUser.id) {
      throw new ForbiddenException('Você não pode acessar esta ocorrência');
    }
    if (currentUser.role === 'COMPANY' && occurrence.empresaId !== currentUser.companyId) {
      throw new ForbiddenException('Você não pode acessar ocorrências de outra empresa');
    }
  }
}
