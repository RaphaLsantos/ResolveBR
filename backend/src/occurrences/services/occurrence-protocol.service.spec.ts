import { OccurrenceProtocolService } from './occurrence-protocol.service';

describe('OccurrenceProtocolService', () => {
  it('should generate a numbered protocol with the current year', async () => {
    const prisma = {
      occurrence: {
        findFirst: jest.fn().mockResolvedValue({ protocolo: 'RES-2026-000010' }),
      },
    } as any;

    const service = new OccurrenceProtocolService(prisma);
    const protocol = await service.generate();

    expect(protocol).toMatch(/^RES-\d{4}-\d{6}$/);
    expect(protocol).toBe('RES-2026-000011');
  });
});
