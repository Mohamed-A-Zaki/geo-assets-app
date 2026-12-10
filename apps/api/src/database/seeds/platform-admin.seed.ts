import argon2 from 'argon2';
import { AppDataSource } from '../data-source.js';
import { User } from '../entities/user.entity.js';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export interface PlatformAdminSeedResult {
  created: boolean;
  email: string;
}

export function assertValidSeedPassword(password: string): void {
  if (!PASSWORD_PATTERN.test(password)) {
    throw new Error(
      'PLATFORM_ADMIN_PASSWORD must be at least 8 characters and include uppercase, lowercase, digit, and symbol characters',
    );
  }
}

function readRequiredEnv(env: NodeJS.ProcessEnv, key: string): string {
  const value = env[key]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export async function seedPlatformAdmin(
  env: NodeJS.ProcessEnv = process.env,
): Promise<PlatformAdminSeedResult> {
  const name = readRequiredEnv(env, 'PLATFORM_ADMIN_NAME');
  const email = readRequiredEnv(env, 'PLATFORM_ADMIN_EMAIL').toLowerCase();
  const password = readRequiredEnv(env, 'PLATFORM_ADMIN_PASSWORD');

  assertValidSeedPassword(password);

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  const users = AppDataSource.getRepository(User);
  const existing = await users
    .createQueryBuilder('user')
    .where('lower(user.email) = :email', { email })
    .getOne();

  if (existing) {
    if (existing.role !== 'PLATFORM_ADMIN') {
      throw new Error(`An account with email ${email} already exists with role ${existing.role}`);
    }
    return { created: false, email };
  }

  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19_456,
    timeCost: 2,
    parallelism: 1,
  });

  const admin = users.create({
    name,
    email,
    passwordHash,
    role: 'PLATFORM_ADMIN',
    organizationId: null,
    organization: null,
  });
  await users.save(admin);

  return { created: true, email };
}

async function main(): Promise<void> {
  try {
    const result = await seedPlatformAdmin();
    if (result.created) {
      console.info(`Platform Admin seed: created ${result.email}`);
    } else {
      console.info(`Platform Admin seed: ${result.email} already exists; skipped`);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown seed error';
    console.error(`Platform Admin seed failed: ${message}`);
    process.exitCode = 1;
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

void main();
