import { ApiProperty } from '@nestjs/swagger';
import type { UserRole } from '@geo/shared-types';
import { IsEmail, IsIn, IsString, MaxLength, MinLength } from 'class-validator';

const ROLES: UserRole[] = ['system_admin', 'viewer'];

export class CreateAccountDto {
  @ApiProperty({ example: 'viewer@example.com', maxLength: 254 })
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({ enum: ROLES })
  @IsIn(ROLES)
  role!: UserRole;

  @ApiProperty({ minLength: 8 })
  @IsString()
  @MinLength(8)
  password!: string;
}
