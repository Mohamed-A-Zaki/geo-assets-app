import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';
import type { DatabaseConnectionConfig } from '../config/app-config.service.js';

export function createDatabaseOptions(config: DatabaseConnectionConfig): DataSourceOptions {
  const currentDir = import.meta.dirname;

  return {
    type: 'postgres',
    host: config.host,
    port: config.port,
    username: config.user,
    password: config.password,
    database: config.name,
    synchronize: false,
    logging: false,
    entities: [join(currentDir, 'entities/*.entity{.ts,.js}')],
    migrations: [join(currentDir, 'migrations/*{.ts,.js}')],
  };
}
