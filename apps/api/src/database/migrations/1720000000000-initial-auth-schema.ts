import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Initial authentication schema: the `users` and `refresh_tokens` tables,
 * their enum types, and the PostGIS/pg_trgm extensions.
 * Implements DB-001, DB-002, DB-003, DB-005, DB-010, DB-015, and DB-018.
 */
export class InitialAuthSchema1720000000000 implements MigrationInterface {
  name = 'InitialAuthSchema1720000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS postgis;');
    await queryRunner.query('CREATE EXTENSION IF NOT EXISTS pg_trgm;');

    await queryRunner.query(`CREATE TYPE "user_role" AS ENUM ('system_admin', 'viewer');`);
    await queryRunner.query(`CREATE TYPE "user_status" AS ENUM ('active', 'deactivated');`);

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL,
        "email" text COLLATE "C" NOT NULL,
        "password_hash" text NOT NULL,
        "role" "user_role" NOT NULL,
        "status" "user_status" NOT NULL DEFAULT 'active',
        "language" varchar(2) NOT NULL DEFAULT 'ar',
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "users_pkey" PRIMARY KEY ("id"),
        CONSTRAINT "users_email_key" UNIQUE ("email"),
        CONSTRAINT "users_email_length_check" CHECK (char_length("email") BETWEEN 1 AND 254),
        CONSTRAINT "users_language_check" CHECK ("language" IN ('ar', 'en'))
      );
    `);
    await queryRunner.query('CREATE INDEX "idx_users_status" ON "users" ("status");');

    await queryRunner.query(`
      CREATE TABLE "refresh_tokens" (
        "id" uuid NOT NULL,
        "user_id" uuid NOT NULL,
        "token_hash" text NOT NULL,
        "family_id" uuid NOT NULL,
        "replaced_by_id" uuid,
        "expires_at" timestamptz NOT NULL,
        "revoked_at" timestamptz,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "refresh_tokens_pkey" PRIMARY KEY ("id"),
        CONSTRAINT "refresh_tokens_token_hash_key" UNIQUE ("token_hash"),
        CONSTRAINT "refresh_tokens_user_id_fkey"
          FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE,
        CONSTRAINT "refresh_tokens_replaced_by_id_fkey"
          FOREIGN KEY ("replaced_by_id") REFERENCES "refresh_tokens" ("id") ON DELETE SET NULL
      );
    `);
    await queryRunner.query(
      'CREATE INDEX "idx_refresh_tokens_user_id" ON "refresh_tokens" ("user_id");',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_refresh_tokens_family_id" ON "refresh_tokens" ("family_id");',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_refresh_tokens_expires_at" ON "refresh_tokens" ("expires_at");',
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "refresh_tokens";');
    await queryRunner.query('DROP TABLE "users";');
    await queryRunner.query('DROP TYPE "user_status";');
    await queryRunner.query('DROP TYPE "user_role";');
    // Keep PostGIS: the asset table (TASK-008) depends on it.
    await queryRunner.query('DROP EXTENSION IF EXISTS pg_trgm;');
  }
}
