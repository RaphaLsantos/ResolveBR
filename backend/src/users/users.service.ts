import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersRepository } from './users.repository';
import { Role } from '../shared/enums/role.enum';

@Injectable()
export class UsersService {
  constructor(private readonly repository: UsersRepository) {}

  async findById(id: string) {
<<<<<<< Updated upstream
    return this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        nome: true,
        email: true,
        cpf: true,
        telefone: true,
        foto: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        ultimoLogin: true,
        emailVerificado: true,
        provider: true,
      },
    });
=======
    const user = await this.repository.findById(id);
    if (!user) throw new NotFoundException('Usuário não encontrado');
    return this.publicUser(user);
  }

  async list(query: any) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const allowedSort = ['createdAt', 'nome', 'email', 'role', 'status'];
    const sortBy = allowedSort.includes(query.sortBy) ? query.sortBy : 'createdAt';
    const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';
    const where = { deletedAt: null, ...(query.nome && { nome: { contains: query.nome, mode: 'insensitive' } }), ...(query.email && { email: { contains: query.email, mode: 'insensitive' } }), ...(query.role && { role: query.role }), ...(query.status && { status: query.status }) };
    const [data, total] = await Promise.all([this.repository.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { [sortBy]: sortOrder } }), this.repository.count({ where })]);
    return { data: data.map((user) => this.publicUser(user)), meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }

  async update(id: string, dto: UpdateUserDto, requesterId: string, isAdmin: boolean) {
    if (!isAdmin && id !== requesterId) throw new NotFoundException('Usuário não encontrado');
    await this.findById(id);
    const data = isAdmin ? dto : { nome: dto.nome, telefone: dto.telefone, foto: dto.foto };
    return this.publicUser(await this.repository.update(id, data));
  }

  async updateAdmin(id: string, data: any) {
    await this.findById(id);
    return this.publicUser(await this.repository.update(id, data));
  }

  async remove(id: string) {
    await this.findById(id);
    await this.repository.update(id, { deletedAt: new Date(), status: 'INACTIVE' });
  }

  private publicUser(user: any) {
    const { senha, refreshToken, ...safeUser } = user;
    return safeUser;
>>>>>>> Stashed changes
  }
}
