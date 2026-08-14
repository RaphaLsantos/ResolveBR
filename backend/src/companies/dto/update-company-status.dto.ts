import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { RecordStatus } from '../../shared/enums/status.enum';
export class UpdateCompanyStatusDto { @ApiProperty({ enum: RecordStatus }) @IsEnum(RecordStatus) status!: RecordStatus; }