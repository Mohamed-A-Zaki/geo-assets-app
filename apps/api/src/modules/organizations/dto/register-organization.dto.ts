import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

function trim(value: unknown): unknown {
  return typeof value === 'string' ? value.trim() : value;
}

export class RegisterOrganizationDto {
  @ApiProperty({ example: 'Acme Corporation' })
  @Transform(({ value }) => trim(value))
  @IsString({ message: 'اسم المؤسسة مطلوب' })
  @IsNotEmpty({ message: 'اسم المؤسسة مطلوب' })
  @MaxLength(255, { message: 'اسم المؤسسة يجب ألا يتجاوز 255 حرفًا' })
  organizationName!: string;

  @ApiProperty({ example: 'contact@acme.example' })
  @Transform(({ value }) => trim(value))
  @IsString({ message: 'البريد الإلكتروني للتواصل مطلوب' })
  @IsNotEmpty({ message: 'البريد الإلكتروني للتواصل مطلوب' })
  @IsEmail({}, { message: 'صيغة البريد الإلكتروني للتواصل غير صحيحة' })
  @MaxLength(320, { message: 'البريد الإلكتروني للتواصل يجب ألا يتجاوز 320 حرفًا' })
  organizationEmail!: string;

  @ApiProperty({ example: 'Jane Doe' })
  @Transform(({ value }) => trim(value))
  @IsString({ message: 'اسم المسؤول مطلوب' })
  @IsNotEmpty({ message: 'اسم المسؤول مطلوب' })
  @MaxLength(255, { message: 'اسم المسؤول يجب ألا يتجاوز 255 حرفًا' })
  adminName!: string;

  @ApiProperty({ example: 'admin@acme.example' })
  @Transform(({ value }) => trim(value))
  @IsString({ message: 'البريد الإلكتروني للمسؤول مطلوب' })
  @IsNotEmpty({ message: 'البريد الإلكتروني للمسؤول مطلوب' })
  @IsEmail({}, { message: 'صيغة البريد الإلكتروني للمسؤول غير صحيحة' })
  @MaxLength(320, { message: 'البريد الإلكتروني للمسؤول يجب ألا يتجاوز 320 حرفًا' })
  adminEmail!: string;

  @ApiProperty({ example: 'Abcdef1!' })
  @IsString({ message: 'كلمة المرور مطلوبة' })
  @Matches(PASSWORD_PATTERN, {
    message:
      'كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حرف كبير وحرف صغير ورقم ورمز',
  })
  password!: string;
}
