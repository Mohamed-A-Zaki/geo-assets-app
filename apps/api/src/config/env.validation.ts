export interface EnvironmentVariables {
  NODE_ENV: 'development' | 'production' | 'test';
  API_PORT: number;
  WEB_ORIGIN: string;
  DATABASE_HOST: string;
  DATABASE_PORT: number;
  DATABASE_NAME: string;
  DATABASE_USER: string;
  DATABASE_PASSWORD: string;
  JWT_ACCESS_SECRET: string;
  JWT_REFRESH_SECRET: string;
  SWAGGER_ENABLED: boolean;
}

const REQUIRED_KEYS = [
  'DATABASE_HOST',
  'DATABASE_PORT',
  'DATABASE_NAME',
  'DATABASE_USER',
  'DATABASE_PASSWORD',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
] as const;

const MIN_SECRET_LENGTH = 32;

function readRequiredString(config: Record<string, unknown>, key: string): string {
  const value = config[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function readInteger(config: Record<string, unknown>, key: string, fallback?: number): number {
  const raw = config[key];
  if (raw === undefined || raw === '') {
    if (fallback !== undefined) {
      return fallback;
    }
    throw new Error(`Missing required environment variable: ${key}`);
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`Environment variable ${key} must be a positive integer`);
  }
  return value;
}

function readBoolean(config: Record<string, unknown>, key: string, fallback: boolean): boolean {
  const raw = config[key];
  if (raw === undefined || raw === '') {
    return fallback;
  }
  if (typeof raw === 'boolean') {
    return raw;
  }
  const normalized = String(raw).toLowerCase();
  if (normalized === 'true' || normalized === '1') {
    return true;
  }
  if (normalized === 'false' || normalized === '0') {
    return false;
  }
  throw new Error(`Environment variable ${key} must be true or false`);
}

export function validateEnvironment(config: Record<string, unknown>): EnvironmentVariables {
  for (const key of REQUIRED_KEYS) {
    if (config[key] === undefined || config[key] === '') {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }

  for (const key of ['JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'] as const) {
    if (readRequiredString(config, key).length < MIN_SECRET_LENGTH) {
      throw new Error(`Environment variable ${key} must be at least ${MIN_SECRET_LENGTH} characters`);
    }
  }

  const nodeEnv = String(config.NODE_ENV ?? 'development');
  if (nodeEnv !== 'development' && nodeEnv !== 'production' && nodeEnv !== 'test') {
    throw new Error('NODE_ENV must be development, production, or test');
  }

  return {
    NODE_ENV: nodeEnv,
    API_PORT: readInteger(config, 'API_PORT', 3000),
    WEB_ORIGIN: String(config.WEB_ORIGIN ?? 'http://localhost:5173'),
    DATABASE_HOST: readRequiredString(config, 'DATABASE_HOST'),
    DATABASE_PORT: readInteger(config, 'DATABASE_PORT'),
    DATABASE_NAME: readRequiredString(config, 'DATABASE_NAME'),
    DATABASE_USER: readRequiredString(config, 'DATABASE_USER'),
    DATABASE_PASSWORD: readRequiredString(config, 'DATABASE_PASSWORD'),
    JWT_ACCESS_SECRET: readRequiredString(config, 'JWT_ACCESS_SECRET'),
    JWT_REFRESH_SECRET: readRequiredString(config, 'JWT_REFRESH_SECRET'),
    SWAGGER_ENABLED: readBoolean(config, 'SWAGGER_ENABLED', nodeEnv !== 'production'),
  };
}
