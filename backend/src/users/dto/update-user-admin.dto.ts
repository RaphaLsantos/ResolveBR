import { PartialType, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { Role } from '../../shared/enums/role.enum';
import { RecordStatus } from '../../shared/enums/status.enum';
import { UpdateUserDto } from './update-user.dto';

export class UpdateUserAdminDto extends PartialType(UpdateUserDto) {
  @ApiPropertyOptional({ enum: Role })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @ApiPropertyOptional({ enum: RecordStatus })
  @IsOptional()
  @IsEnum(RecordStatus)
  status?: RecordStatus;
}