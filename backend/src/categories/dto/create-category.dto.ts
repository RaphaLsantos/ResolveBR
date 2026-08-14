import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsHexColor, IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Energia' }) @IsString() @IsNotEmpty() @Length(2, 80) nome!: string;
  @ApiPropertyOptional({ example: 'bolt' }) @IsOptional() @IsString() @Length(1, 80) icone?: string;
  @ApiPropertyOptional({ example: '#F59E0B' }) @IsOptional() @IsHexColor() cor?: string;
}