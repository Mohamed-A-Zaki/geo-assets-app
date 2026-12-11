import { Client } from 'pg';
import { DataSource } from 'typeorm';
import { createTestDataSourceOptions, readTestDatabaseConfig } from './test-config.js';

type TestDatabaseConfig = ReturnType<typeof readTestDatabaseConfig>;

function quoteIdentifier(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

async function createDatabaseIfMissing(config: TestDatabaseConfig): Promise<void> {
  const client = new Client({
    host: config.host,
    port: config.port,
    user: config.user,
    password: config.password,
    database: 'postgres',
    connectionTimeoutMillis: 5000,
  });

  try {
    await client.connect();
  } catch (error) {
    throw new Error(
      `Cannot reach the PostgreSQL test server at ${config.host}:${config.port}. ` +
        `Start it with: docker compose up -d db (${(error as Error).message})`,
    );
  }

  try {
    const existing = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [config.name]);

    if (existing.rowCount === 0) {
      try {
        await client.query(`CREATE DATABASE ${quoteIdentifier(config.name)}`);
      } catch (error) {
        throw new Error(
          `Cannot create the test database "${config.name}" at ${config.host}:${config.port}. ` +
            `Ensure the role "${config.user}" has CREATEDB, or start the server with: ` +
            `docker compose up -d db (${(error as Error).message})`,
        );
      }
    }
  } finally {
    await client.end();
  }
}

export async function setup(): Promise<() => Promise<void>> {
  const config = readTestDatabaseConfig();
  await createDatabaseIfMissing(config);

  const dataSource = new DataSource({
    ...createTestDataSourceOptions(config),
    migrationsRun: true,
  });

  try {
    await dataSource.initialize();
    await dataSource.runMigrations();
  } catch (error) {
    await dataSource.destroy().catch(() => undefined);
    throw new Error(
      `Cannot prepare the test database "${config.name}" at ${config.host}:${config.port}. ` +
        `Start it with: docker compose up -d db (${(error as Error).message})`,
    );
  }

  return async () => {
    await dataSource.destroy();
  };
}
