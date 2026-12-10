import { Client } from 'pg';
import { DataSource } from 'typeorm';
import type { DatabaseConnectionConfig } from '../src/config/app-config.service.js';
import { createDatabaseOptions } from '../src/database/database-options.js';
import { CreateOrganizationsAndUsers1796860800000 } from '../src/database/migrations/1796860800000-CreateOrganizationsAndUsers.js';

const TEST_DATABASE_NAME = process.env.TEST_DATABASE_NAME?.trim() || 'geoassets_test';
const DATABASE_NAME_PATTERN = /^[a-z_][a-z0-9_]*$/;

function readInteger(value: string | undefined, key: string): number {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`Missing or invalid ${key} for the test database`);
  }
  return parsed;
}

function connectionConfig(): DatabaseConnectionConfig {
  return {
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: readInteger(process.env.DATABASE_PORT, 'DATABASE_PORT'),
    name: TEST_DATABASE_NAME,
    user: process.env.DATABASE_USER ?? '',
    password: process.env.DATABASE_PASSWORD ?? '',
  };
}

async function ensureDatabaseExists(config: DatabaseConnectionConfig): Promise<void> {
  if (!DATABASE_NAME_PATTERN.test(config.name)) {
    throw new Error(`Invalid test database name: ${config.name}`);
  }

  const admin = new Client({
    host: config.host,
    port: config.port,
    database: 'postgres',
    user: config.user,
    password: config.password,
  });

  await admin.connect();
  try {
    const existing = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [
      config.name,
    ]);
    if (existing.rowCount === 0) {
      await admin.query(`CREATE DATABASE "${config.name}"`);
    }
  } finally {
    await admin.end();
  }
}

export interface TestDatabase {
  config: DatabaseConnectionConfig;
}

export async function prepareTestDatabase(): Promise<TestDatabase> {
  const config = connectionConfig();
  await ensureDatabaseExists(config);

  const dataSource = new DataSource({
    ...createDatabaseOptions(config),
    entities: [],
    migrations: [CreateOrganizationsAndUsers1796860800000],
  });

  await dataSource.initialize();
  try {
    await dataSource.query('CREATE EXTENSION IF NOT EXISTS postgis');
    await dataSource.runMigrations();
  } finally {
    await dataSource.destroy();
  }

  return { config };
}

export async function clearTestDatabase(dataSource: DataSource): Promise<void> {
  await dataSource.query('DELETE FROM users');
  await dataSource.query('DELETE FROM organizations');
}
