import { BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { OccurrencesService } from './occurrences.service';

describe('OccurrencesService', () => {
  let service: OccurrencesService;
  let prisma: any;
  let companyDispatcherService: any;
  let protocolService: any;
  let statusService: any;
  let historyService: any;

  beforeEach(() => {
    prisma = {
      category: { findFirst: jest.fn() },
      occurrence: {
        findFirst: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        count: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
      },
      occurrenceHistory: { create: jest.fn(), findMany: jest.fn() },
      $transaction: jest.fn(async (callback) => callback(prisma)),
    };

    companyDispatcherService = {
      resolveForCategory: jest.fn().mockResolvedValue({ companyId: 'company-1' }),
    };
    protocolService = { generate: jest.fn().mockResolvedValue('RES-2026-000001') };
    statusService = {
      validateTransition: jest.fn((from, to) => from === 'OPEN' && to === 'ASSIGNED'),
      assertTransition: jest.fn((from, to) => {
        if (from === 'OPEN' && to === 'ASSIGNED') return;
        throw new BadRequestException('bad');
      }),
    };
    historyService = { getHistory: jest.fn(), log: jest.fn() };

    service = new OccurrencesService(prisma, companyDispatcherService, protocolService, statusService, historyService);
  });

  it('should create occurrence for authenticated user', async () => {
    prisma.category.findFirst.mockResolvedValue({ id: 'cat-1', status: 'active' });
    prisma.occurrence.create.mockResolvedValue({ id: 'occ-1', status: 'OPEN', protocolo: 'RES-2026-000001' });
    prisma.occurrence.update.mockResolvedValue({ id: 'occ-1', status: 'ASSIGNED' });
    prisma.occurrence.findUnique.mockResolvedValue({ id: 'occ-1' });

    const result = await service.create({
      titulo: 'Poste apagado',
      descricao: 'Descrição válida com mais de vinte caracteres.',
      categoriaId: 'cat-1',
      prioridade: 'MEDIUM',
      latitude: -23.5,
      longitude: -46.6,
      estado: 'SP',
      cep: '08000-000',
    } as any, { id: 'user-1', role: 'USER' });

    expect(result).toBeDefined();
    expect(prisma.occurrence.create).toHaveBeenCalled();
    expect(protocolService.generate).toHaveBeenCalled();
  });

  it('should reject invalid category', async () => {
    prisma.category.findFirst.mockResolvedValue(null);

    await expect(service.create({ categoriaId: 'missing' } as any, { id: 'user-1', role: 'USER' })).rejects.toThrow(NotFoundException);
  });

  it('should reject critical priority', async () => {
    prisma.category.findFirst.mockResolvedValue({ id: 'cat-1', status: 'active' });
    await expect(service.create({ categoriaId: 'cat-1', prioridade: 'CRITICAL' } as any, { id: 'user-1', role: 'USER' })).rejects.toThrow(BadRequestException);
  });

  it('should forbid user status updates', async () => {
    prisma.occurrence.findFirst.mockResolvedValue({ id: 'occ-1', status: 'OPEN', usuarioId: 'user-1', empresaId: null });

    await expect(service.updateStatus('occ-1', { status: 'ASSIGNED' } as any, { id: 'user-1', role: 'USER' })).rejects.toThrow(ForbiddenException);
  });
});
