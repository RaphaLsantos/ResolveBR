import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CategoriesRepository } from './categories.repository';

@Injectable()
export class CategoriesService {
  constructor(private readonly repository: CategoriesRepository) {}
  async list(query: any) {
    const page = Math.max(1, Number(query.page) || 1); const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const fields = ['createdAt', 'nome', 'status']; const sortBy = fields.includes(query.sortBy) ? query.sortBy : 'nome'; const sortOrder = query.sortOrder === 'desc' ? 'desc' : 'asc';
    const where = { deletedAt: null, ...(query.nome && { nome: { contains: query.nome, mode: 'insensitive' } }), ...(query.status && { status: query.status }) };
    const [data, total] = await Promise.all([this.repository.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { [sortBy]: sortOrder } }), this.repository.count({ where })]);
    return { data, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
  async findById(id: string) { const item = await this.repository.findById(id); if (!item) throw new NotFoundException('Categoria não encontrada'); return item; }
  async create(dto: CreateCategoryDto) { try { return await this.repository.create(dto); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new ConflictException('Nome da categoria já cadastrado'); throw error; } }
  async update(id: string, dto: UpdateCategoryDto) { await this.findById(id); try { return await this.repository.update(id, dto); } catch (error) { if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') throw new ConflictException('Nome da categoria já cadastrado'); throw error; } }
  async remove(id: string) { await this.findById(id); await this.repository.update(id, { deletedAt: new Date(), status: 'INACTIVE' }); }
}