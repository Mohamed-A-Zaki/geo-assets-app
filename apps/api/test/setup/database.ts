import { DataSource } from 'typeorm';
import { createTestDataSourceOptions, readTestDatabaseConfig } from './test-config.js';

const TEST_TABLES = 'assets, categories, refresh_tokens, users, asset_number_counters';

let testDataSource: DataSource | undefined;

/** Lazily creates the worker-local data source pointed at the test database. */
export function getTestDataSource(): DataSource {
  testDataSource ??= new DataSource(createTestDataSourceOptions(readTestDatabaseConfig()));
  return testDataSource;
}

export async function getInitializedTestDataSource(): Promise<DataSource> {
  const dataSource = getTestDataSource();

  if (!dataSource.isInitialized) {
    await dataSource.initialize();
  }

  return dataSource;
}

/** Empties every application table so tests do not depend on each other. */
export async function resetTestDatabase(): Promise<void> {
  const dataSource = await getInitializedTestDataSource();
  await dataSource.query(`TRUNCATE TABLE ${TEST_TABLES} RESTART IDENTITY CASCADE`);
}

export async function closeTestDataSource(): Promise<void> {
  if (testDataSource?.isInitialized) {
    await testDataSource.destroy();
  }

  testDataSource = undefined;
}
