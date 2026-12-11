import 'reflect-metadata';
import { join } from 'node:path';
import { config as loadEnvironment } from 'dotenv';
import { DataSource } from 'typeorm';
import { createDatabaseOptions } from './database-options.js';

// Both `src/database` and `dist/database` sit four levels below the repo root,
// so the migration CLI runs from `apps/api` without a duplicated credentials file.
loadEnvironment({ path: join(import.meta.dirname, '../../../..', '.env') });

export const AppDataSource = new DataSource(
  createDatabaseOptions({
    host: process.env.DATABASE_HOST ?? '',
    port: Number(process.env.DATABASE_PORT ?? 0),
    name: process.env.DATABASE_NAME ?? '',
    user: process.env.DATABASE_USER ?? '',
    password: process.env.DATABASE_PASSWORD ?? '',
  }),
);
