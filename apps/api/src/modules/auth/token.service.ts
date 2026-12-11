import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { UserRole } from '@geo/shared-types';
import type { CookieOptions, Response } from 'express';
import { createHash, randomUUID } from 'node:crypto';
import { AppConfigService } from '../../config/app-config.service.js';

export const ACCESS_TOKEN_COOKIE = 'access_token';
export const REFRESH_TOKEN_COOKIE = 'refresh_token';
export const ACCESS_TOKEN_PATH = '/api/v1';
export const REFRESH_TOKEN_PATH = '/api/v1/auth/refresh';
export const ACCESS_TOKEN_TTL = '15m';
export const REFRESH_TOKEN_TTL = '30d';
export const ACCESS_TOKEN_TTL_MS = 15 * 60 * 1000;
export const REFRESH_TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface SessionSubject {
  id: string;
  role: UserRole;
}

export interface AccessTokenPayload {
  sub: string;
  role: UserRole;
}

export interface RefreshTokenPayload {
  sub: string;
  jti: string;
}

export interface IssuedTokens {
  accessToken: string;
  refreshToken: string;
  refreshExpiresAt: Date;
}

const COOKIE_BASE: CookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
};

@Injectable()
export class TokenService {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: AppConfigService,
  ) {}

  static hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  async createTokens(subject: SessionSubject): Promise<IssuedTokens> {
    const accessToken = await this.jwt.signAsync(
      { sub: subject.id, role: subject.role } satisfies AccessTokenPayload,
      { secret: this.config.jwtAccessSecret, expiresIn: ACCESS_TOKEN_TTL },
    );
    const refreshToken = await this.jwt.signAsync(
      { sub: subject.id, jti: randomUUID() } satisfies RefreshTokenPayload,
      { secret: this.config.jwtRefreshSecret, expiresIn: REFRESH_TOKEN_TTL },
    );

    return {
      accessToken,
      refreshToken,
      refreshExpiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
    };
  }

  verifyAccessToken(token: string): Promise<AccessTokenPayload> {
    return this.jwt.verifyAsync<AccessTokenPayload>(token, {
      secret: this.config.jwtAccessSecret,
    });
  }

  verifyRefreshToken(token: string): Promise<RefreshTokenPayload> {
    return this.jwt.verifyAsync<RefreshTokenPayload>(token, {
      secret: this.config.jwtRefreshSecret,
    });
  }

  setSessionCookies(response: Response, tokens: IssuedTokens): void {
    response.cookie(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
      ...COOKIE_BASE,
      path: ACCESS_TOKEN_PATH,
      maxAge: ACCESS_TOKEN_TTL_MS,
    });
    response.cookie(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      ...COOKIE_BASE,
      path: REFRESH_TOKEN_PATH,
      maxAge: REFRESH_TOKEN_TTL_MS,
    });
  }

  clearSessionCookies(response: Response): void {
    response.clearCookie(ACCESS_TOKEN_COOKIE, { ...COOKIE_BASE, path: ACCESS_TOKEN_PATH });
    response.clearCookie(REFRESH_TOKEN_COOKIE, { ...COOKIE_BASE, path: REFRESH_TOKEN_PATH });
  }
}
