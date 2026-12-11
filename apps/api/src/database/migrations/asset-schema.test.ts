import type { QueryRunner } from 'typeorm';
import { describe, expect, it } from 'vitest';
import { AssetSchema1720000001000 } from './1720000001000-asset-schema.js';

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

describe('AssetSchema1720000001000', () => {
  it('creates the enum, tables, constraints, and indexes in up()', async () => {
    const migration = new AssetSchema1720000001000();
    const { runner, queries } = createQueryRunner();

    await migration.up(runner);

    const sql = queries.join('\n');
    expect(sql).toContain(
      `CREATE TYPE "asset_status" AS ENUM ('good', 'needs_maintenance', 'out_of_service')`,
    );

    // Case-sensitive category name and length guards (DB-004, DB-017).
    expect(sql).toContain('"name" text COLLATE "C" NOT NULL');
    expect(sql).toContain('CONSTRAINT "categories_name_key" UNIQUE ("name")');
    expect(sql).toContain('CHECK (char_length("name") BETWEEN 1 AND 200)');
    expect(sql).toContain('CHECK ("description" IS NULL OR char_length("description") <= 1000)');

    // Asset number format and uniqueness (DB-006).
    expect(sql).toContain('"asset_number" varchar(20) NOT NULL');
    expect(sql).toContain('CONSTRAINT "assets_asset_number_key" UNIQUE ("asset_number")');
    expect(sql).toContain(`CHECK ("asset_number" ~ '^AST-[0-9]{4}-[0-9]{6,}$')`);

    // Required geography location and restrict delete (DB-007, DB-008).
    expect(sql).toContain('"location" geography(Point, 4326) NOT NULL');
    expect(sql).toContain(
      'FOREIGN KEY ("category_id") REFERENCES "categories" ("id") ON DELETE RESTRICT',
    );
    expect(sql).toContain('"status" "asset_status" NOT NULL');

    // Optional text limits (DB-017).
    expect(sql).toContain('CHECK ("notes" IS NULL OR char_length("notes") <= 2000)');
    expect(sql).toContain('CHECK ("image_key" IS NULL OR char_length("image_key") <= 500)');

    // Search, proximity, filter, and ordering indexes (DB-011, DB-012).
    expect(sql).toContain('CREATE INDEX "idx_assets_location" ON "assets" USING GIST ("location")');
    expect(sql).toContain('CREATE INDEX "idx_assets_category_id" ON "assets" ("category_id")');
    expect(sql).toContain('CREATE INDEX "idx_assets_status" ON "assets" ("status")');
    expect(sql).toContain(
      'CREATE INDEX "idx_assets_status_category" ON "assets" ("status", "category_id")',
    );
    expect(sql).toContain(
      'CREATE INDEX "idx_assets_registered_at" ON "assets" ("registered_at" DESC)',
    );
    expect(sql).toContain(
      'CREATE INDEX "idx_assets_name_trgm" ON "assets" USING GIN ("name" gin_trgm_ops)',
    );
    expect(sql).toContain(
      'CREATE INDEX "idx_assets_number_trgm" ON "assets" USING GIN ("asset_number" gin_trgm_ops)',
    );

    // Per-year counter defaults to zero (DB-006).
    expect(sql).toContain('"last_value" bigint NOT NULL DEFAULT 0');
    expect(sql).toContain('CONSTRAINT "asset_number_counters_pkey" PRIMARY KEY ("year")');
    expect(sql).toContain('CHECK ("last_value" >= 0)');
  });

  it('drops only its tables and enum in down()', async () => {
    const migration = new AssetSchema1720000001000();
    const { runner, queries } = createQueryRunner();

    await migration.down(runner);

    const sql = queries.join('\n');
    expect(sql).toContain('DROP TABLE "assets"');
    expect(sql).toContain('DROP TABLE "categories"');
    expect(sql).toContain('DROP TABLE "asset_number_counters"');
    expect(sql).toContain('DROP TYPE "asset_status"');
    expect(sql.indexOf('DROP TABLE "assets"')).toBeLessThan(
      sql.indexOf('DROP TABLE "categories"'),
    );
    expect(sql.indexOf('DROP TABLE "categories"')).toBeLessThan(
      sql.indexOf('DROP TYPE "asset_status"'),
    );
    expect(sql).not.toContain('DROP EXTENSION');
  });
});
