import { Injectable, UnauthorizedException } from '@nestjs/common';
import type { AuthUser, Language } from '@geo/shared-types';
import type { Response } from 'express';
import argon2 from 'argon2';
import { RefreshTokenRepository } from './refresh-token.repository.js';
import { generateUuidV7 } from './entities/uuid.js';
import type { User } from './entities/user.entity.js';
import { TokenService } from './token.service.js';
import { UserRepository } from './user.repository.js';
import type { SignInDto } from './dto/sign-in.dto.js';

function toAuthUser(user: User): AuthUser {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    status: user.status,
    language: user.language,
  };
}

function invalidCredentials(): UnauthorizedException {
  return new UnauthorizedException({
    code: 'INVALID_CREDENTIALS',
    message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  });
}

function invalidSession(): UnauthorizedException {
  return new UnauthorizedException({ code: 'INVALID_SESSION', message: 'الجلسة غير صالحة' });
}

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UserRepository,
    private readonly refreshTokens: RefreshTokenRepository,
    private readonly tokens: TokenService,
  ) {}

  async signIn(dto: SignInDto, response: Response): Promise<AuthUser> {
    const user = await this.users.findByEmailWithPassword(dto.email);
    if (!user) {
      throw invalidCredentials();
    }

    const passwordMatches = await argon2.verify(user.passwordHash, dto.password).catch(() => false);
    if (!passwordMatches) {
      throw invalidCredentials();
    }
    if (user.status === 'deactivated') {
      throw new UnauthorizedException({ code: 'ACCOUNT_DEACTIVATED', message: 'الحساب معطّل' });
    }

    await this.issueSession(user, response);
    return toAuthUser(user);
  }

  async refresh(refreshToken: string | undefined, response: Response): Promise<AuthUser> {
    if (!refreshToken) {
      throw invalidSession();
    }

    let subjectId: string;
    try {
      const payload = await this.tokens.verifyRefreshToken(refreshToken);
      subjectId = payload.sub;
    } catch {
      throw invalidSession();
    }

    const stored = await this.refreshTokens.findByHash(TokenService.hashToken(refreshToken));
    if (!stored) {
      throw invalidSession();
    }
    if (stored.revokedAt) {
      await this.refreshTokens.revokeFamily(stored.familyId, new Date());
      throw invalidSession();
    }
    if (stored.expiresAt.getTime() <= Date.now()) {
      throw invalidSession();
    }

    const user = await this.users.findById(subjectId);
    if (!user) {
      throw invalidSession();
    }
    if (user.status === 'deactivated') {
      await this.refreshTokens.revokeFamily(stored.familyId, new Date());
      throw new UnauthorizedException({ code: 'ACCOUNT_DEACTIVATED', message: 'الحساب معطّل' });
    }

    const issued = await this.tokens.createTokens(user);
    const replacement = await this.refreshTokens.save(
      this.refreshTokens.create({
        userId: user.id,
        tokenHash: TokenService.hashToken(issued.refreshToken),
        familyId: stored.familyId,
        expiresAt: issued.refreshExpiresAt,
      }),
    );

    stored.revokedAt = new Date();
    stored.replacedById = replacement.id;
    await this.refreshTokens.save(stored);

    this.tokens.setSessionCookies(response, issued);
    return toAuthUser(user);
  }

  async signOut(refreshToken: string | undefined, response: Response): Promise<void> {
    if (refreshToken) {
      const stored = await this.refreshTokens.findByHash(TokenService.hashToken(refreshToken));
      if (stored && !stored.revokedAt) {
        await this.refreshTokens.revoke(stored.id, new Date());
      }
    }
    this.tokens.clearSessionCookies(response);
  }

  async getCurrentUser(userId: string): Promise<AuthUser> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: 'UNAUTHORIZED', message: 'الجلسة غير صالحة' });
    }
    if (user.status === 'deactivated') {
      throw new UnauthorizedException({ code: 'ACCOUNT_DEACTIVATED', message: 'الحساب معطّل' });
    }
    return toAuthUser(user);
  }

  async updateLanguage(userId: string, language: Language): Promise<AuthUser> {
    const user = await this.users.findById(userId);
    if (!user) {
      throw new UnauthorizedException({ code: 'UNAUTHORIZED', message: 'الجلسة غير صالحة' });
    }
    if (user.status === 'deactivated') {
      throw new UnauthorizedException({ code: 'ACCOUNT_DEACTIVATED', message: 'الحساب معطّل' });
    }

    user.language = language;
    await this.users.save(user);
    return toAuthUser(user);
  }

  private async issueSession(user: User, response: Response): Promise<void> {
    const issued = await this.tokens.createTokens(user);
    await this.refreshTokens.save(
      this.refreshTokens.create({
        userId: user.id,
        tokenHash: TokenService.hashToken(issued.refreshToken),
        familyId: generateUuidV7(),
        expiresAt: issued.refreshExpiresAt,
      }),
    );
    this.tokens.setSessionCookies(response, issued);
  }
}
