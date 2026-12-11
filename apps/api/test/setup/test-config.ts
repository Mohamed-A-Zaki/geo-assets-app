import { join } from 'node:path';
import { config as loadEnvironment } from 'dotenv';
import type { DataSourceOptions } from 'typeorm';
import type { DatabaseConnectionConfig } from '../../src/config/app-config.service.js';
import { createDatabaseOptions } from '../../src/database/database-options.js';

const ROOT_ENV = join(import.meta.dirname, '../../../../.env');
const MIGRATIONS_DIR = join(import.meta.dirname, '../../src/database/migrations');

/**
 * Loads the repository-root `.env` and pins the run to the test database.
 * dotenv never overrides variables that are already set, so an inline
 * `TEST_DATABASE_NAME` (or `DATABASE_HOST`/`DATABASE_PORT`) wins.
 */
export function loadTestEnvironment(): void {
  loadEnvironment({ path: ROOT_ENV });
  process.env.NODE_ENV = 'test';
  process.env.DATABASE_NAME = process.env.TEST_DATABASE_NAME ?? 'geoassets_test';
}

export function readTestDatabaseConfig(): DatabaseConnectionConfig {
  loadTestEnvironment();

  return {
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: Number(process.env.DATABASE_PORT ?? 5432),
    name: process.env.DATABASE_NAME ?? 'geoassets_test',
    user: process.env.DATABASE_USER ?? '',
    password: process.env.DATABASE_PASSWORD ?? '',
  };
}

export function createTestDataSourceOptions(config: DatabaseConnectionConfig): DataSourceOptions {
  return {
    ...createDatabaseOptions(config),
    // The source migrations folder also holds the `*.test.ts` SQL-structure tests.
    // TypeORM's default `migrations/*{.ts,.js}` glob would import those as migrations,
    // so only the numbered migration files are registered here.
    migrations: [join(MIGRATIONS_DIR, '[0-9]*{.ts,.js}')],
  };
}
