import { ApiProperty } from '@nestjs/swagger';
import type { UserStatus } from '@geo/shared-types';
import { IsIn } from 'class-validator';

const STATUSES: UserStatus[] = ['active', 'deactivated'];

export class UpdateAccountStatusDto {
  @ApiProperty({ enum: STATUSES })
  @IsIn(STATUSES)
  status!: UserStatus;
}
