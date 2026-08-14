import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Put, Query, UseGuards, Req } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateUserStatusDto } from './dto/update-user-status.dto';
import { UpdateUserAdminDto } from './dto/update-user-admin.dto';
import { Roles } from '../shared/decorators/roles.decorator';
import { RolesGuard } from '../shared/guards/roles.guard';
import { Role } from '../shared/enums/role.enum';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  @ApiOperation({ summary: 'Obter perfil do usuário autenticado' })
  getMe(@Req() req: any) {
    return this.usersService.findById(req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get()
  list(@Query() query: any) { return this.usersService.list(query); }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getById(@Param('id') id: string, @Req() req: any) {
    if (req.user.role !== Role.ADMIN && req.user.id !== id) return this.usersService.findById('__forbidden__');
    return this.usersService.findById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('me')
  updateMe(@Body() dto: UpdateUserDto, @Req() req: any) { return this.usersService.update(req.user.id, dto, req.user.id, false); }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserAdminDto, @Req() req: any) { return this.usersService.update(id, dto, req.user.id, req.user.role === Role.ADMIN); }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() dto: UpdateUserStatusDto) { return this.usersService.updateAdmin(id, dto); }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) { await this.usersService.remove(id); }
}
