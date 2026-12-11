import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import type { AccountSummary, Paginated } from '@geo/shared-types';
import argon2 from 'argon2';
import { QueryFailedError } from 'typeorm';
import type { User } from './entities/user.entity.js';
import { RefreshTokenRepository } from './refresh-token.repository.js';
import { UserRepository } from './user.repository.js';
import type { CreateAccountDto } from './dto/create-account.dto.js';
import type { ListAccountsQueryDto } from './dto/list-accounts.query.js';
import type { UpdateAccountDto } from './dto/update-account.dto.js';
import type { UpdateAccountStatusDto } from './dto/update-account-status.dto.js';

const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1,
} as const;

function toAccountSummary(user: User): AccountSummary {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    status: user.status,
    language: user.language,
  };
}

function isEmailConflict(error: unknown): boolean {
  if (!(error instanceof QueryFailedError)) {
    return false;
  }
  const driverError = (error as QueryFailedError & {
    driverError?: { code?: string; constraint?: string };
  }).driverError;
  return driverError?.code === '23505' && driverError.constraint === 'users_email_key';
}

function emailInUse(): ConflictException {
  return new ConflictException({
    code: 'EMAIL_IN_USE',
    message: 'البريد الإلكتروني مستخدم بالفعل',
  });
}

@Injectable()
export class UsersService {
  constructor(
    private readonly users: UserRepository,
    private readonly refreshTokens: RefreshTokenRepository,
  ) {}

  async list(query: ListAccountsQueryDto): Promise<Paginated<AccountSummary>> {
    const { rows, total } = await this.users.list(query);
    return {
      data: rows.map(toAccountSummary),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  async getById(id: string): Promise<AccountSummary> {
    return toAccountSummary(await this.requireUser(id));
  }

  async create(dto: CreateAccountDto): Promise<AccountSummary> {
    const passwordHash = await argon2.hash(dto.password, ARGON2_OPTIONS);
    const user = this.users.create({ email: dto.email, role: dto.role, passwordHash });

    try {
      return toAccountSummary(await this.users.save(user));
    } catch (error) {
      if (isEmailConflict(error)) {
        throw emailInUse();
      }
      throw error;
    }
  }

  async update(id: string, dto: UpdateAccountDto): Promise<AccountSummary> {
    const user = await this.requireUser(id);
    if (dto.email !== undefined) {
      user.email = dto.email;
    }
    if (dto.role !== undefined) {
      user.role = dto.role;
    }

    try {
      return toAccountSummary(await this.users.save(user));
    } catch (error) {
      if (isEmailConflict(error)) {
        throw emailInUse();
      }
      throw error;
    }
  }

  async setStatus(id: string, dto: UpdateAccountStatusDto): Promise<AccountSummary> {
    const user = await this.requireUser(id);
    user.status = dto.status;
    const saved = await this.users.save(user);

    if (saved.status === 'deactivated') {
      await this.refreshTokens.revokeAllForUser(saved.id, new Date());
    }

    return toAccountSummary(saved);
  }

  private async requireUser(id: string): Promise<User> {
    const user = await this.users.findById(id);
    if (!user) {
      throw new NotFoundException({ code: 'ACCOUNT_NOT_FOUND', message: 'الحساب غير موجود' });
    }
    return user;
  }
}
