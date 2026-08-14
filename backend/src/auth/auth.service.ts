import { Injectable, UnauthorizedException, BadRequestException, Logger } from '@nestjs/common';
import { randomBytes } from 'crypto';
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
    if (!user || user.deletedAt || user.status !== 'ACTIVE') {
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
      user: this.toPublicUser(user),
      ...tokens,
    };
  }

  async login(user: User) {
    const tokens = await this.generateTokens(user);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    return { user: this.toPublicUser(user), ...tokens };
  }

  async refresh(user: User) {
    const tokens = await this.generateTokens(user);
    await this.updateRefreshToken(user.id, tokens.refreshToken);
    return { user: this.toPublicUser(user), ...tokens };
  }

  async logout(refreshToken: string) {
    if (refreshToken) {
      try {
        const payload = await this.jwtService.verifyAsync<{ sub: string }>(refreshToken, {
          secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
        });
        const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });

        if (user?.refreshToken && await bcrypt.compare(refreshToken, user.refreshToken)) {
          await this.prisma.user.update({
            where: { id: user.id },
            data: { refreshToken: null },
          });
        }
      } catch {
        // Logout is idempotent and must not reveal token validity.
      }
    }

    return { message: 'Logout realizado' };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) {
      return { message: 'Se o email existir, as instruções foram enviadas' };
    }

    const token = randomBytes(32).toString('hex');
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        resetPasswordToken: await this.hashToken(token),
        resetPasswordExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });

    if (this.configService.get<string>('NODE_ENV') !== 'production') {
      this.logger.log(`Token de recuperação gerado para ${dto.email}: ${token}`);
      return {
        message: 'Se o email existir, as instruções foram enviadas',
        resetToken: token,
      };
    }

    return { message: 'Se o email existir, as instruções foram enviadas' };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (
      !user?.resetPasswordToken ||
      !user.resetPasswordExpiresAt ||
      user.resetPasswordExpiresAt < new Date() ||
      !(await bcrypt.compare(dto.token, user.resetPasswordToken))
    ) {
      throw new BadRequestException('Token de recuperação inválido ou expirado');
    }

    const hashedPassword = await bcrypt.hash(dto.senha, 10);
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        senha: hashedPassword,
        refreshToken: null,
        resetPasswordToken: null,
        resetPasswordExpiresAt: null,
      },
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

  async validateRefreshToken(userId: string, refreshToken: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user?.refreshToken || !(await bcrypt.compare(refreshToken, user.refreshToken))) {
      throw new UnauthorizedException('Refresh token inválido');
    }

    return user;
  }

  private toPublicUser(user: User) {
    return {
      id: user.id,
      nome: user.nome,
      email: user.email,
      cpf: user.cpf,
      telefone: user.telefone,
      foto: user.foto,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      ultimoLogin: user.ultimoLogin,
      emailVerificado: user.emailVerificado,
      provider: user.provider,
    };
  }

  async findById(userId: string) {
    return this.prisma.user.findFirst({ where: { id: userId, deletedAt: null, status: 'ACTIVE' } });
  }
}
