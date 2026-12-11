import { ApiPropertyOptional } from '@nestjs/swagger';
import type { UserRole } from '@geo/shared-types';
import { IsEmail, IsIn, IsOptional, MaxLength } from 'class-validator';

const ROLES: UserRole[] = ['system_admin', 'viewer'];

export class UpdateAccountDto {
  @ApiPropertyOptional({ example: 'viewer@example.com', maxLength: 254 })
  @IsOptional()
  @IsEmail()
  @MaxLength(254)
  email?: string;

  @ApiPropertyOptional({ enum: ROLES })
  @IsOptional()
  @IsIn(ROLES)
  role?: UserRole;
}
