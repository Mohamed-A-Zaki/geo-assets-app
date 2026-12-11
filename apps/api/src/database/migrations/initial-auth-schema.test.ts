import type { QueryRunner } from 'typeorm';
import { describe, expect, it } from 'vitest';
import { InitialAuthSchema1720000000000 } from './1720000000000-initial-auth-schema.js';

function createQueryRunner() {
  const queries: string[] = [];
  const runner = {
    query: async (sql: string) => {
      queries.push(sql);
      return undefined;
    },
  } as unknown as QueryRunner;
  return { runner, queries };
}

describe('InitialAuthSchema1720000000000', () => {
  it('creates the extensions, enums, tables, constraints, and indexes in up()', async () => {
    const migration = new InitialAuthSchema1720000000000();
    const { runner, queries } = createQueryRunner();

    await migration.up(runner);

    const sql = queries.join('\n');
    expect(sql).toContain('CREATE EXTENSION IF NOT EXISTS postgis');
    expect(sql).toContain('CREATE EXTENSION IF NOT EXISTS pg_trgm');
    expect(sql).toContain(`CREATE TYPE "user_role" AS ENUM ('system_admin', 'viewer')`);
    expect(sql).toContain(`CREATE TYPE "user_status" AS ENUM ('active', 'deactivated')`);

    // Case-sensitive email uniqueness with length guard (DB-003, DB-017).
    expect(sql).toContain('"email" text COLLATE "C" NOT NULL');
    expect(sql).toContain('CONSTRAINT "users_email_key" UNIQUE ("email")');
    expect(sql).toContain('CHECK (char_length("email") BETWEEN 1 AND 254)');

    // Defaults and language check (DB-018).
    expect(sql).toContain(`"status" "user_status" NOT NULL DEFAULT 'active'`);
    expect(sql).toContain(`"language" varchar(2) NOT NULL DEFAULT 'ar'`);
    expect(sql).toContain(`CHECK ("language" IN ('ar', 'en'))`);
    expect(sql).toContain('CREATE INDEX "idx_users_status" ON "users" ("status")');

    // Token rotation relationships (DB-015).
    expect(sql).toContain(
      'FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE',
    );
    expect(sql).toContain(
      'FOREIGN KEY ("replaced_by_id") REFERENCES "refresh_tokens" ("id") ON DELETE SET NULL',
    );
    expect(sql).toContain('CONSTRAINT "refresh_tokens_token_hash_key" UNIQUE ("token_hash")');
    expect(sql).toContain('CREATE INDEX "idx_refresh_tokens_user_id" ON "refresh_tokens" ("user_id")');
    expect(sql).toContain(
      'CREATE INDEX "idx_refresh_tokens_family_id" ON "refresh_tokens" ("family_id")',
    );
    expect(sql).toContain(
      'CREATE INDEX "idx_refresh_tokens_expires_at" ON "refresh_tokens" ("expires_at")',
    );
  });

  it('drops the auth tables and enums but keeps PostGIS in down()', async () => {
    const migration = new InitialAuthSchema1720000000000();
    const { runner, queries } = createQueryRunner();

    await migration.down(runner);

    const sql = queries.join('\n');
    expect(sql).toContain('DROP TABLE "refresh_tokens"');
    expect(sql).toContain('DROP TABLE "users"');
    expect(sql).toContain('DROP TYPE "user_status"');
    expect(sql).toContain('DROP TYPE "user_role"');
    expect(sql).toContain('DROP EXTENSION IF EXISTS pg_trgm');
    expect(sql).not.toContain('DROP EXTENSION IF EXISTS postgis');
    expect(sql.indexOf('DROP TABLE "refresh_tokens"')).toBeLessThan(
      sql.indexOf('DROP TABLE "users"'),
    );
  });
});
