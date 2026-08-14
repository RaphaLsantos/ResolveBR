import { CompaniesService } from './companies.service';

describe('CompaniesService', () => {
  const repository = { findMany: jest.fn(), count: jest.fn(), findById: jest.fn(), create: jest.fn(), update: jest.fn(), link: jest.fn(), unlink: jest.fn() };
  const service = new CompaniesService(repository as any);
  it('normaliza CNPJ antes de criar', async () => { repository.create.mockResolvedValue({ id: '1' }); await service.create({ nome: 'Empresa', cnpj: '12.345.678/0001-95', email: 'a@b.com', telefone: '1133334444', cidade: 'SP', estado: 'SP', cep: '01000000', endereco: 'Rua 1' }); expect(repository.create).toHaveBeenCalledWith(expect.objectContaining({ cnpj: '12345678000195' })); });
  it('retorna 404 para empresa inexistente', async () => { repository.findById.mockResolvedValue(null); await expect(service.findById('x')).rejects.toThrow(); });
});