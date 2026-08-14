import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../shared/guards/roles.guard';
import { Roles } from '../shared/decorators/roles.decorator';
import { Role } from '../shared/enums/role.enum';
import { CancelOccurrenceDto } from './dto/cancel-occurrence.dto';
import { CreateOccurrenceDto } from './dto/create-occurrence.dto';
import { OccurrenceQueryDto } from './dto/occurrence-query.dto';
import { UpdateOccurrenceDto } from './dto/update-occurrence.dto';
import { UpdateOccurrenceStatusDto } from './dto/update-occurrence-status.dto';
import { OccurrencesService } from './occurrences.service';

@ApiTags('occurrences')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('occurrences')
export class OccurrencesController {
  constructor(private readonly occurrencesService: OccurrencesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar ocorrências com paginação e filtros' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  list(@Query() query: OccurrenceQueryDto, @Req() req: any) {
    return this.occurrencesService.list(query, req.user);
  }

  @Get('protocol/:protocolo')
  @ApiOperation({ summary: 'Consultar ocorrência por protocolo' })
  findByProtocol(@Param('protocolo') protocolo: string) {
    return this.occurrencesService.findByProtocol(protocolo);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar ocorrência por id' })
  findById(@Param('id') id: string, @Req() req: any) {
    return this.occurrencesService.findById(id, req.user);
  }

  @Post()
  @ApiOperation({ summary: 'Criar ocorrência' })
  create(@Body() dto: CreateOccurrenceDto, @Req() req: any) {
    return this.occurrencesService.create(dto, req.user);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar ocorrência' })
  update(@Param('id') id: string, @Body() dto: UpdateOccurrenceDto, @Req() req: any) {
    return this.occurrencesService.update(id, dto, req.user);
  }

  @Patch(':id/status')
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN, Role.COMPANY)
  @ApiOperation({ summary: 'Alterar status da ocorrência' })
  updateStatus(@Param('id') id: string, @Body() dto: UpdateOccurrenceStatusDto, @Req() req: any) {
    return this.occurrencesService.updateStatus(id, dto, req.user);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancelar ocorrência' })
  cancel(@Param('id') id: string, @Body() dto: CancelOccurrenceDto, @Req() req: any) {
    return this.occurrencesService.cancel(id, dto, req.user);
  }

  @Get(':id/history')
  @ApiOperation({ summary: 'Consultar histórico da ocorrência' })
  getHistory(@Param('id') id: string, @Req() req: any) {
    return this.occurrencesService.getHistory(id, req.user);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remover ocorrência com soft delete' })
  remove(@Param('id') id: string, @Req() req: any) {
    return this.occurrencesService.remove(id, req.user);
  }
}
