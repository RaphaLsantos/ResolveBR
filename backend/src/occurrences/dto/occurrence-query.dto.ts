import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsEnum, IsOptional, IsString, Matches } from 'class-validator';
import { OccurrencePriority } from '../enums/occurrence-priority.enum';
import { OccurrenceStatus } from '../enums/occurrence-status.enum';

export class OccurrenceQueryDto {
  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  limit?: number = 20;

  @ApiPropertyOptional({ enum: OccurrenceStatus })
  @IsOptional()
  @IsEnum(OccurrenceStatus)
  status?: OccurrenceStatus;

  @ApiPropertyOptional({ example: 'd5d3d6f2-4a18-4df5-bd68-7ab9b9f4a540' })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  categoriaId?: string;

  @ApiPropertyOptional({ example: 'd5d3d6f2-4a18-4df5-bd68-7ab9b9f4a540' })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  empresaId?: string;

  @ApiPropertyOptional({ example: 'São Paulo' })
  @IsOptional()
  @IsString()
  cidade?: string;

  @ApiPropertyOptional({ example: 'SP' })
  @IsOptional()
  @IsString()
  @Matches(/^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/i)
  estado?: string;

  @ApiPropertyOptional({ enum: OccurrencePriority })
  @IsOptional()
  @IsEnum(OccurrencePriority)
  prioridade?: OccurrencePriority;

  @ApiPropertyOptional({ example: 'd5d3d6f2-4a18-4df5-bd68-7ab9b9f4a540' })
  @IsOptional()
  @IsString()
  @Matches(/^[0-9a-fA-F-]{36}$/)
  usuarioId?: string;

  @ApiPropertyOptional({ example: '2026-01-01' })
  @IsOptional()
  @Transform(({ value }) => value && new Date(value))
  dataInicio?: Date;

  @ApiPropertyOptional({ example: '2026-12-31' })
  @IsOptional()
  @Transform(({ value }) => value && new Date(value))
  dataFim?: Date;

  @ApiPropertyOptional({ example: 'createdAt', enum: ['createdAt', 'updatedAt', 'prioridade', 'status'] })
  @IsOptional()
  @IsString()
  sortBy?: 'createdAt' | 'updatedAt' | 'prioridade' | 'status' = 'createdAt';

  @ApiPropertyOptional({ example: 'desc', enum: ['asc', 'desc'] })
  @IsOptional()
  @IsString()
  @Matches(/^(asc|desc)$/i)
  @Transform(({ value }) => typeof value === 'string' ? value.toLowerCase() : value)
  sortOrder?: 'asc' | 'desc' = 'desc';
}
