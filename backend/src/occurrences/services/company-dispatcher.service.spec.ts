import { ConflictException } from '@nestjs/common';
import { CompanyDispatcherService } from './company-dispatcher.service';

describe('CompanyDispatcherService', () => {
  it('should return the first active company for a category', async () => {
    const prisma = {
      companyCategory: {
        findMany: jest.fn().mockResolvedValue([
          { companyId: 'company-1', company: { id: 'company-1', status: 'active' } },
        ]),
      },
    } as any;

    const service = new CompanyDispatcherService(prisma);
    await expect(service.resolveForCategory('category-1')).resolves.toEqual({ companyId: 'company-1' });
  });

  it('should throw when no active company is assigned to the category', async () => {
    const prisma = {
      companyCategory: {
        findMany: jest.fn().mockResolvedValue([]),
      },
    } as any;

    const service = new CompanyDispatcherService(prisma);
    await expect(service.resolveForCategory('category-1')).rejects.toThrow(ConflictException);
  });
});
