import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, Length } from 'class-validator';

export class CancelOccurrenceDto {
  @ApiProperty({ example: 'Solicitante cancelou por duplicidade', required: false })
  @IsOptional()
  @IsString()
  @Length(5, 500, { message: 'Descrição deve ter entre 5 e 500 caracteres' })
  descricao?: string;
}
