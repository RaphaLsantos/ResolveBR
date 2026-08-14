import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { OccurrenceStatus } from '../enums/occurrence-status.enum';

export class UpdateOccurrenceStatusDto {
  @ApiProperty({ example: OccurrenceStatus.ASSIGNED, enum: OccurrenceStatus })
  @IsNotEmpty({ message: 'Status é obrigatório' })
  @IsEnum(OccurrenceStatus, { message: 'Status inválido' })
  status!: OccurrenceStatus;
}
