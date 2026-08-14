import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, Length } from 'class-validator';
import { IsCnpj } from '../../shared/validators/cnpj.validator';

export class CreateCompanyDto {
  @ApiProperty({ example: 'Companhia Exemplo' }) @IsString() @IsNotEmpty() @Length(2, 150) nome!: string;
  @ApiProperty({ example: '12.345.678/0001-95' }) @IsCnpj() cnpj!: string;
  @ApiProperty({ example: 'contato@exemplo.test' }) @IsEmail() email!: string;
  @ApiProperty({ example: '(11) 3333-4444' }) @IsString() @Length(8, 20) telefone!: string;
  @ApiProperty({ example: 'São Paulo' }) @IsString() @IsNotEmpty() cidade!: string;
  @ApiProperty({ example: 'SP' }) @IsString() @Length(2, 2) estado!: string;
  @ApiProperty({ example: '01000-000' }) @IsString() @Length(8, 9) cep!: string;
  @ApiProperty({ example: 'Rua Exemplo, 100' }) @IsString() @IsNotEmpty() endereco!: string;
}