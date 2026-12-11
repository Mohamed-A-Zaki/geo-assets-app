import { randomUUID } from 'node:crypto';
import { afterAll, describe, expect, it } from 'vitest';
import {
  closeTestDataSource,
  getInitializedTestDataSource,
  resetTestDatabase,
} from './setup/database.js';

describe('API test database', () => {
  afterAll(async () => {
    await closeTestDataSource();
  });

  it('connects to the dedicated test database', async () => {
    const dataSource = await getInitializedTestDataSource();
    const rows = await dataSource.query('SELECT current_database() AS name');

    expect(rows[0].name).toBe(process.env.DATABASE_NAME ?? 'geoassets_test');
  });

  it('has all five migrated tables', async () => {
    const dataSource = await getInitializedTestDataSource();
    const rows = await dataSource.query(
      `SELECT tablename
         FROM pg_tables
        WHERE schemaname = 'public'
          AND tablename IN ('assets', 'categories', 'refresh_tokens', 'users', 'asset_number_counters')
        ORDER BY tablename`,
    );

    expect(rows.map((row: { tablename: string }) => row.tablename)).toEqual([
      'asset_number_counters',
      'assets',
      'categories',
      'refresh_tokens',
      'users',
    ]);
  });

  it('clears inserted rows when the database is reset', async () => {
    const dataSource = await getInitializedTestDataSource();

    await dataSource.query('INSERT INTO categories (id, name) VALUES ($1, $2)', [
      randomUUID(),
      'reset-check',
    ]);
    await dataSource.query('INSERT INTO asset_number_counters (year, last_value) VALUES ($1, $2)', [
      2030,
      5,
    ]);

    await resetTestDatabase();

    const rows = await dataSource.query(
      `SELECT 'categories' AS table_name, count(*)::int AS count FROM categories
       UNION ALL
       SELECT 'asset_number_counters', count(*)::int FROM asset_number_counters
       UNION ALL
       SELECT 'assets', count(*)::int FROM assets
       UNION ALL
       SELECT 'users', count(*)::int FROM users
       UNION ALL
       SELECT 'refresh_tokens', count(*)::int FROM refresh_tokens`,
    );

    expect(rows).toEqual([
      { table_name: 'categories', count: 0 },
      { table_name: 'asset_number_counters', count: 0 },
      { table_name: 'assets', count: 0 },
      { table_name: 'users', count: 0 },
      { table_name: 'refresh_tokens', count: 0 },
    ]);
  });
});
