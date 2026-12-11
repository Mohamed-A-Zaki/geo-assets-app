import argon2 from 'argon2';
import { v7 as uuidv7 } from 'uuid';
import { AppDataSource } from '../data-source.js';

// TDR-018 (OWASP baseline): Argon2id, 19 MiB memory, 2 iterations, parallelism 1.
const ARGON2_OPTIONS = {
  type: argon2.argon2id,
  memoryCost: 19 * 1024,
  timeCost: 2,
  parallelism: 1,
} as const;

function fail(message: string): never {
  console.error(`[db:seed] ${message}`);
  process.exit(1);
}

/**
 * Reads the setup-only credentials. `data-source.ts` loads the repository-root
 * `.env` on import, and dotenv never overrides variables already set, so inline
 * environment values take precedence.
 */
function readSeedCredentials(): { email: string; password: string } {
  const email = process.env.SEED_ADMIN_EMAIL?.trim();
  const password = process.env.SEED_ADMIN_PASSWORD;

  if (!email) {
    fail('SEED_ADMIN_EMAIL is required. Set it in the root .env or the environment.');
  }
  if (!password) {
    fail('SEED_ADMIN_PASSWORD is required. Set it in the root .env or the environment.');
  }
  if (password.length < 8) {
    fail('SEED_ADMIN_PASSWORD must be at least 8 characters (PRD-008).');
  }
  if (email.length > 254) {
    fail('SEED_ADMIN_EMAIL must be 254 characters or fewer (DB-017).');
  }

  return { email, password };
}

async function seedFirstAdmin(): Promise<void> {
  const { email, password } = readSeedCredentials();

  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }

  try {
    const existing = await AppDataSource.query(
      'SELECT id FROM users WHERE email = $1 LIMIT 1',
      [email],
    );

    if (existing.length > 0) {
      console.log(`[db:seed] Skipped: an account with email ${email} already exists.`);
      return;
    }

    const passwordHash = await argon2.hash(password, ARGON2_OPTIONS);

    await AppDataSource.query(
      `INSERT INTO users (id, email, password_hash, role, status, language)
       VALUES ($1, $2, $3, 'system_admin', 'active', 'ar')`,
      [uuidv7(), email, passwordHash],
    );

    console.log(`[db:seed] Created the first System Admin (${email}).`);
  } finally {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  }
}

seedFirstAdmin().catch((error: unknown) => {
  console.error('[db:seed] Failed to seed the first System Admin:', error);
  process.exit(1);
});
