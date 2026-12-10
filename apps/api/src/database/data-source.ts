import 'reflect-metadata';
import { config as loadEnvironment } from 'dotenv';
import { DataSource } from 'typeorm';
import { createDatabaseOptions } from './database-options.js';

loadEnvironment();

export const AppDataSource = new DataSource(
  createDatabaseOptions({
    host: process.env.DATABASE_HOST ?? '',
    port: Number(process.env.DATABASE_PORT ?? 0),
    name: process.env.DATABASE_NAME ?? '',
    user: process.env.DATABASE_USER ?? '',
    password: process.env.DATABASE_PASSWORD ?? '',
  }),
);
