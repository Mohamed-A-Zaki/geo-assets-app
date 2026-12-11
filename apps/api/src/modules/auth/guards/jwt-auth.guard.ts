import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { UserStatus } from '@geo/shared-types';
import type { Request } from 'express';
import { IS_PUBLIC_KEY } from '../decorators/public.decorator.js';
import { UserRepository } from '../user.repository.js';
import { ACCESS_TOKEN_COOKIE, TokenService, type AccessTokenPayload } from '../token.service.js';

export interface AuthenticatedUser {
  id: string;
  role: AccessTokenPayload['role'];
  status: UserStatus;
}

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}

function unauthorized(code = 'UNAUTHORIZED', message = 'الجلسة غير صالحة'): UnauthorizedException {
  return new UnauthorizedException({ code, message });
}

/** Verifies the access cookie and loads the active account on every guarded route. */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly tokens: TokenService,
    private readonly users: UserRepository,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();
    const cookies = (request as Request & { cookies?: Record<string, string | undefined> }).cookies;
    const token = cookies?.[ACCESS_TOKEN_COOKIE];

    if (!token) {
      throw unauthorized();
    }

    let payload: AccessTokenPayload;
    try {
      payload = await this.tokens.verifyAccessToken(token);
    } catch {
      throw unauthorized();
    }

    const user = await this.users.findById(payload.sub);
    if (!user) {
      throw unauthorized();
    }
    if (user.status === 'deactivated') {
      throw unauthorized('ACCOUNT_DEACTIVATED', 'الحساب معطّل');
    }

    (request as AuthenticatedRequest).user = {
      id: user.id,
      role: user.role,
      status: user.status,
    };
    return true;
  }
}
