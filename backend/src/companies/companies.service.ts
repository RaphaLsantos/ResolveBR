import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { normalizeCnpj } from '../shared/validators/cnpj.validator';
import { CompaniesRepository } from './companies.repository';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';

@Injectable()
export class CompaniesService {
  constructor(private readonly repository: CompaniesRepository) {}
  async list(query: any) {
    const page = Math.max(1, Number(query.page) || 1); const limit = Math.min(100, Math.max(1, Number(query.limit) || 20)); const fields = ['createdAt', 'nome', 'cidade', 'estado', 'status']; const sortBy = fields.includes(query.sortBy) ? query.sortBy : 'nome'; const sortOrder = query.sortOrder === 'desc' ? 'desc' : 'asc';
    const where = { deletedAt: null, ...(query.nome && { nome: { contains: query.nome, mode: 'insensitive' } }), ...(query.cnpj && { cnpj: normalizeCnpj(query.cnpj) }), ...(query.cidade && { cidade: { contains: query.cidade, mode: 'insensitive' } }), ...(query.estado && { estado: query.estado }), ...(query.status && { status: query.status }), ...(query.categoria && { categories: { some: { category: { nome: { contains: query.categoria, mode: 'insensitive' } } } } }) };
    const [data, total] = await Promise.all([this.repository.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { [sortBy]: sortOrder } }), this.repository.count({ where })]); return { data, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
  async findById(id: string) { const item = await this.repository.findById(id); if (!item) throw new NotFoundException('Empresa não encontrada'); return item; }
  async create(dto: CreateCompanyDto) { try { return await this.repository.create({ ...dto, cnpj: normalizeCnpj(dto.cnpj) }); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new ConflictException('CNPJ já cadastrado'); throw error; } }
  async update(id: string, dto: Partial<UpdateCompanyDto> & { status?: string }) { await this.findById(id); try { return await this.repository.update(id, { ...dto, ...(dto.cnpj && { cnpj: normalizeCnpj(dto.cnpj) }) }); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new ConflictException('CNPJ já cadastrado'); throw error; } }
  async remove(id: string) { await this.findById(id); await this.repository.update(id, { deletedAt: new Date(), status: 'INACTIVE' }); }
  async link(companyId: string, categoryId: string) { await this.findById(companyId); try { return await this.repository.link(companyId, categoryId); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && ['P2002', 'P2003'].includes(error.code)) throw new ConflictException('Vínculo inválido ou já cadastrado'); throw error; } }
  async unlink(companyId: string, categoryId: string) { await this.findById(companyId); try { await this.repository.unlink(companyId, categoryId); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') throw new NotFoundException('Vínculo não encontrado'); throw error; } }
}