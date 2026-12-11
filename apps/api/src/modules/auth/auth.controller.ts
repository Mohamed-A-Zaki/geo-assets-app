import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Patch,
  Post,
  Req,
  Res,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { ApiSuccess, AuthUser } from '@geo/shared-types';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';
import { REFRESH_TOKEN_COOKIE } from './token.service.js';
import { Public } from './decorators/public.decorator.js';
import type { AuthenticatedRequest } from './guards/jwt-auth.guard.js';
import { SignInDto } from './dto/sign-in.dto.js';
import { UpdateLanguageDto } from './dto/update-language.dto.js';

function readCookie(request: Request, name: string): string | undefined {
  return (request as Request & { cookies?: Record<string, string | undefined> }).cookies?.[name];
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Public()
  @Post('sign-in')
  @HttpCode(HttpStatus.OK)
  async signIn(
    @Body() dto: SignInDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiSuccess<AuthUser>> {
    return { data: await this.auth.signIn(dto, response) };
  }

  @Public()
  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<ApiSuccess<AuthUser>> {
    return {
      data: await this.auth.refresh(readCookie(request, REFRESH_TOKEN_COOKIE), response),
    };
  }

  @Post('sign-out')
  @HttpCode(HttpStatus.NO_CONTENT)
  async signOut(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    await this.auth.signOut(readCookie(request, REFRESH_TOKEN_COOKIE), response);
  }

  @Get('me')
  async me(@Req() request: AuthenticatedRequest): Promise<ApiSuccess<AuthUser>> {
    return { data: await this.auth.getCurrentUser(request.user.id) };
  }

  @Patch('me')
  async updateLanguage(
    @Req() request: AuthenticatedRequest,
    @Body() dto: UpdateLanguageDto,
  ): Promise<ApiSuccess<AuthUser>> {
    return { data: await this.auth.updateLanguage(request.user.id, dto.language) };
  }
}
