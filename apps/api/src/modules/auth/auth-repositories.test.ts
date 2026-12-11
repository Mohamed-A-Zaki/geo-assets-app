import 'reflect-metadata';
import { describe, expect, it, vi } from 'vitest';
import { getMetadataArgsStorage, type Repository } from 'typeorm';
import { RefreshToken } from './entities/refresh-token.entity.js';
import { generateUuidV7 } from './entities/uuid.js';
import { User } from './entities/user.entity.js';
import { RefreshTokenRepository } from './refresh-token.repository.js';
import { UserRepository } from './user.repository.js';

const UUID_V7 = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('auth entity metadata', () => {
  it('maps User to users with the DB-001 column names', () => {
    const storage = getMetadataArgsStorage();
    const table = storage.tables.find((entry) => entry.target === User);
    const columns = Object.fromEntries(
      storage.columns
        .filter((entry) => entry.target === User)
        .map((entry) => [entry.propertyName, entry.options.name ?? entry.propertyName]),
    );

    expect(table?.name).toBe('users');
    expect(columns).toMatchObject({
      id: 'id',
      email: 'email',
      passwordHash: 'password_hash',
      role: 'role',
      status: 'status',
      language: 'language',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    });
    expect(
      storage.columns.find(
        (entry) => entry.target === User && entry.propertyName === 'passwordHash',
      )?.options,
    ).toMatchObject({ select: false });
  });

  it('maps RefreshToken to refresh_tokens with the DB-015 relations', () => {
    const storage = getMetadataArgsStorage();
    const table = storage.tables.find((entry) => entry.target === RefreshToken);
    const columns = Object.fromEntries(
      storage.columns
        .filter((entry) => entry.target === RefreshToken)
        .map((entry) => [entry.propertyName, entry.options.name ?? entry.propertyName]),
    );
    const relations = storage.relations.filter((entry) => entry.target === RefreshToken);

    expect(table?.name).toBe('refresh_tokens');
    expect(columns).toMatchObject({
      id: 'id',
      userId: 'user_id',
      tokenHash: 'token_hash',
      familyId: 'family_id',
      replacedById: 'replaced_by_id',
      expiresAt: 'expires_at',
      revokedAt: 'revoked_at',
      createdAt: 'created_at',
    });
    expect(relations.find((entry) => entry.propertyName === 'user')?.options).toMatchObject({
      onDelete: 'CASCADE',
    });
    expect(relations.find((entry) => entry.propertyName === 'replacedBy')?.options).toMatchObject({
      onDelete: 'SET NULL',
      nullable: true,
    });
  });

  it('generates UUID v7 identifiers for new rows', () => {
    const user = new User();
    user.assignId();

    expect(user.id).toMatch(UUID_V7);
    expect(generateUuidV7()).toMatch(UUID_V7);
  });
});

describe('UserRepository', () => {
  it('looks up emails exactly, without normalizing case', async () => {
    const repository = {
      findOne: vi.fn().mockResolvedValue(null),
    } as unknown as Repository<User>;
    const users = new UserRepository(repository);

    await users.findByEmail('Mixed@Example.com');

    expect(repository.findOne).toHaveBeenCalledWith({
      where: { email: 'Mixed@Example.com' },
    });
  });
});

describe('RefreshTokenRepository', () => {
  it('revokes every token in a family', async () => {
    const repository = {
      update: vi.fn().mockResolvedValue({ affected: 2 }),
    } as unknown as Repository<RefreshToken>;
    const tokens = new RefreshTokenRepository(repository);
    const revokedAt = new Date('2026-12-11T00:00:00.000Z');

    await tokens.revokeFamily('family-1', revokedAt);

    expect(repository.update).toHaveBeenCalledWith(
      { familyId: 'family-1' },
      { revokedAt },
    );
  });
});
