import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Asset registry schema: `categories`, `assets`, `asset_number_counters`, and the
 * `asset_status` enum. Depends on the PostGIS and pg_trgm extensions created by the
 * authentication migration. Implements DB-001, DB-004, DB-006, DB-007, DB-008,
 * DB-009, DB-010, DB-011, DB-012, and DB-017.
 */
export class AssetSchema1720000001000 implements MigrationInterface {
  name = 'AssetSchema1720000001000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "asset_status" AS ENUM ('good', 'needs_maintenance', 'out_of_service');`,
    );

    await queryRunner.query(`
      CREATE TABLE "categories" (
        "id" uuid NOT NULL,
        "name" text COLLATE "C" NOT NULL,
        "description" text,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "categories_pkey" PRIMARY KEY ("id"),
        CONSTRAINT "categories_name_key" UNIQUE ("name"),
        CONSTRAINT "categories_name_length_check" CHECK (char_length("name") BETWEEN 1 AND 200),
        CONSTRAINT "categories_description_length_check"
          CHECK ("description" IS NULL OR char_length("description") <= 1000)
      );
    `);

    await queryRunner.query(`
      CREATE TABLE "assets" (
        "id" uuid NOT NULL,
        "asset_number" varchar(20) NOT NULL,
        "name" text NOT NULL,
        "category_id" uuid NOT NULL,
        "status" "asset_status" NOT NULL,
        "location" geography(Point, 4326) NOT NULL,
        "notes" text,
        "image_key" text,
        "registered_at" timestamptz NOT NULL DEFAULT now(),
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "assets_pkey" PRIMARY KEY ("id"),
        CONSTRAINT "assets_asset_number_key" UNIQUE ("asset_number"),
        CONSTRAINT "assets_asset_number_format_check"
          CHECK ("asset_number" ~ '^AST-[0-9]{4}-[0-9]{6,}$'),
        CONSTRAINT "assets_name_length_check" CHECK (char_length("name") BETWEEN 1 AND 200),
        CONSTRAINT "assets_category_id_fkey"
          FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT,
        CONSTRAINT "assets_notes_length_check"
          CHECK ("notes" IS NULL OR char_length("notes") <= 2000),
        CONSTRAINT "assets_image_key_length_check"
          CHECK ("image_key" IS NULL OR char_length("image_key") <= 500)
      );
    `);

    await queryRunner.query(
      'CREATE INDEX "idx_assets_location" ON "assets" USING GIST ("location");',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_assets_category_id" ON "assets" ("category_id");',
    );
    await queryRunner.query('CREATE INDEX "idx_assets_status" ON "assets" ("status");');
    await queryRunner.query(
      'CREATE INDEX "idx_assets_status_category" ON "assets" ("status", "category_id");',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_assets_registered_at" ON "assets" ("registered_at" DESC);',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_assets_name_trgm" ON "assets" USING GIN ("name" gin_trgm_ops);',
    );
    await queryRunner.query(
      'CREATE INDEX "idx_assets_number_trgm" ON "assets" USING GIN ("asset_number" gin_trgm_ops);',
    );

    await queryRunner.query(`
      CREATE TABLE "asset_number_counters" (
        "year" integer NOT NULL,
        "last_value" bigint NOT NULL DEFAULT 0,
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "asset_number_counters_pkey" PRIMARY KEY ("year"),
        CONSTRAINT "asset_number_counters_last_value_check" CHECK ("last_value" >= 0)
      );
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE "assets";');
    await queryRunner.query('DROP TABLE "categories";');
    await queryRunner.query('DROP TABLE "asset_number_counters";');
    await queryRunner.query('DROP TYPE "asset_status";');
  }
}
