import { CategoriesService } from './categories.service';

describe('CategoriesService', () => {
  const repository = { findMany: jest.fn(), count: jest.fn(), findById: jest.fn(), create: jest.fn(), update: jest.fn() };
  const service = new CategoriesService(repository as any);
  it('cria uma categoria', async () => { repository.create.mockResolvedValue({ id: '1', nome: 'Energia' }); await expect(service.create({ nome: 'Energia' })).resolves.toEqual({ id: '1', nome: 'Energia' }); });
  it('retorna 404 para categoria inexistente', async () => { repository.findById.mockResolvedValue(null); await expect(service.findById('x')).rejects.toThrow(); });
});