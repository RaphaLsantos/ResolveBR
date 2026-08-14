import { UsersService } from './users.service';

describe('UsersService', () => {
  const repository = { findById: jest.fn(), findMany: jest.fn(), count: jest.fn(), update: jest.fn() };
  const service = new UsersService(repository as any);
  beforeEach(() => jest.clearAllMocks());
  it('remove segredos da consulta', async () => { repository.findById.mockResolvedValue({ id: '1', senha: 'hash', refreshToken: 'token', nome: 'A' }); expect(await service.findById('1')).toEqual({ id: '1', nome: 'A' }); });
  it('aplica paginação na listagem', async () => { repository.findMany.mockResolvedValue([]); repository.count.mockResolvedValue(0); await service.list({ page: 2, limit: 10 }); expect(repository.findMany).toHaveBeenCalledWith(expect.objectContaining({ skip: 10, take: 10 })); });
  it('não permite edição de outro usuário', async () => { await expect(service.update('2', { nome: 'X' }, '1', false)).rejects.toThrow(); });
});