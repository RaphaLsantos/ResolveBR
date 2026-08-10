import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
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
  }
}
