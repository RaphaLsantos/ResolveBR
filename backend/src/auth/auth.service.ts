import { Injectable, UnauthorizedException, BadRequestException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const isValidPassword = await bcrypt.compare(password, user.senha);
    if (!isValidPassword) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return { ...user, senha: undefined };
  }

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findFirst({
      where: { OR: [{ email: dto.email }, { cpf: dto.cpf }] },
    });

    if (exists) {
      throw new BadRequestException('Email ou CPF já cadastrados');
    }

    const hashedPassword = await bcrypt.hash(dto.senha, 10);
    const user = await this.prisma.user.create({
      data: {
        nome: dto.nome,
        email: dto.email,
        cpf: dto.cpf,
        telefone: dto.telefone,
        senha: hashedPassword,
      },
    });

    const tokens = await this.generateTokens(user);
    await this.updateRefreshToken(user.id, tokens.refreshToken);

    return {
      user: { ...user, senha: undefined },
      ...tokens,
    };
  }

  async login(user: User) {
    const tokens = await this.generateTokens(user);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    return { user: { ...user, senha: undefined }, ...tokens };
  }

  async refresh(user: User) {
    const tokens = await this.generateTokens(user);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    return { user: { ...user, senha: undefined }, ...tokens };
  }

  async logout(refreshToken: string) {
    if (!refreshToken) {
      return { message: 'Logout realizado' };
    }

    await this.prisma.user.updateMany({
      where: { refreshToken: await this.hashToken(refreshToken) },
      data: { refreshToken: null },
    });

    return { message: 'Logout realizado' };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) {
      return { message: 'Se o email existir, as instruções foram enviadas' };
    }

    this.logger.log(`Recuperação solicitada para ${dto.email}`);
    return { message: 'Se o email existir, as instruções foram enviadas' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const hashedPassword = await bcrypt.hash(dto.senha, 10);
    await this.prisma.user.updateMany({
      where: { email: dto.email },
      data: { senha: hashedPassword },
    });

    return { message: 'Senha atualizada com sucesso' };
  }

  private async generateTokens(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiresIn: '15m',
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        expiresIn: '7d',
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  private async updateRefreshToken(userId: string, refreshToken: string) {
    const hashedRefreshToken = await this.hashToken(refreshToken);
    return this.prisma.user.update({
      where: { id: userId },
      data: { refreshToken: hashedRefreshToken },
    });
  }

  private async hashToken(token: string) {
    return bcrypt.hash(token, 10);
  }

  async findById(userId: string) {
    return this.prisma.user.findUnique({ where: { id: userId } });
  }
}
