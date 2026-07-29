import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'joao@email.com' })
  @IsEmail({}, { message: 'Email inválido' })
  @IsNotEmpty({ message: 'Email é obrigatório' })
  email = '';

  @ApiProperty({ example: 'SenhaForte123!' })
  @IsString()
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  senha = '';
}
