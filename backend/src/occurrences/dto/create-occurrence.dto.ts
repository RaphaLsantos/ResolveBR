import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Length, Matches, Max, Min } from 'class-validator';
import { OccurrencePriority } from '../enums/occurrence-priority.enum';

export class CreateOccurrenceDto {
  @ApiProperty({ example: 'Poste apagado', minLength: 5, maxLength: 120 })
  @IsString()
  @IsNotEmpty({ message: 'Título é obrigatório' })
  @Length(5, 120, { message: 'Título deve ter entre 5 e 120 caracteres' })
  titulo = '';

  @ApiProperty({ example: 'O poste está sem iluminação há três dias.', minLength: 20, maxLength: 2000 })
  @IsString()
  @IsNotEmpty({ message: 'Descrição é obrigatória' })
  @Length(20, 2000, { message: 'Descrição deve ter entre 20 e 2000 caracteres' })
  descricao = '';

  @ApiProperty({ example: 'd5d3d6f2-4a18-4df5-bd68-7ab9b9f4a540' })
  @IsString()
  @IsNotEmpty({ message: 'Categoria é obrigatória' })
  @Matches(/^[0-9a-fA-F-]{36}$/, { message: 'Categoria inválida' })
  categoriaId = '';

  @ApiProperty({ example: OccurrencePriority.MEDIUM, enum: OccurrencePriority })
  @IsOptional()
  @IsEnum(OccurrencePriority, { message: 'Prioridade inválida' })
  prioridade?: OccurrencePriority = OccurrencePriority.MEDIUM;

  @ApiProperty({ example: -23.5234, required: false })
  @IsOptional()
  @IsNumber({}, { message: 'Latitude deve ser numérica' })
  @Min(-90, { message: 'Latitude deve estar entre -90 e 90' })
  @Max(90, { message: 'Latitude deve estar entre -90 e 90' })
  @Transform(({ value }) => Number(value))
  latitude?: number;

  @ApiProperty({ example: -46.5678, required: false })
  @IsOptional()
  @IsNumber({}, { message: 'Longitude deve ser numérica' })
  @Min(-180, { message: 'Longitude deve estar entre -180 e 180' })
  @Max(180, { message: 'Longitude deve estar entre -180 e 180' })
  @Transform(({ value }) => Number(value))
  longitude?: number;

  @ApiProperty({ example: 'Rua Exemplo, 100', required: false })
  @IsOptional()
  @IsString()
  @Length(3, 200, { message: 'Endereço deve ter entre 3 e 200 caracteres' })
  endereco?: string;

  @ApiProperty({ example: '100', required: false })
  @IsOptional()
  @IsString()
  numero?: string;

  @ApiProperty({ example: 'São Miguel', required: false })
  @IsOptional()
  @IsString()
  bairro?: string;

  @ApiProperty({ example: 'São Paulo', required: false })
  @IsOptional()
  @IsString()
  cidade?: string;

  @ApiProperty({ example: 'SP', required: false })
  @IsOptional()
  @IsString()
  @Matches(/^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$/i, {
    message: 'Estado deve ser uma UF válida brasileira',
  })
  estado?: string;

  @ApiProperty({ example: '08000-000', required: false })
  @IsOptional()
  @IsString()
  @Matches(/^\d{5}-?\d{3}$/, { message: 'CEP inválido' })
  cep?: string;
}
