import 'reflect-metadata';
import { Controller, Get, Post } from '@nestjs/common';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import cookieParser from 'cookie-parser';
import argon2 from 'argon2';
import { randomUUID } from 'node:crypto';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter.js';
import { HealthModule } from '../src/common/health/health.module.js';
import { requireCsrfHeader } from '../src/common/middleware/csrf.middleware.js';
import { createValidationPipe } from '../src/common/pipes/create-validation-pipe.js';
import { AuthModule } from '../src/modules/auth/index.js';
import { Roles } from '../src/modules/auth/decorators/roles.decorator.js';
import { getInitializedTestDataSource, resetTestDatabase } from './setup/database.js';
import { createTestDataSourceOptions, readTestDatabaseConfig } from './setup/test-config.js';

const PASSWORD = 'Password123';
const CSRF = { 'X-Requested-With': 'XMLHttpRequest' };

class ProbeController {
  read(): { data: { ok: true } } {
    return { data: { ok: true } };
  }

  write(): { data: { ok: true } } {
    return { data: { ok: true } };
  }
}

// Vitest transforms files under `test/` without `experimentalDecorators`, so the
// route decorators are applied as functions instead of `@` syntax.
const readDescriptor = Object.getOwnPropertyDescriptor(ProbeController.prototype, 'read');
const writeDescriptor = Object.getOwnPropertyDescriptor(ProbeController.prototype, 'write');
if (!readDescriptor || !writeDescriptor) {
  throw new Error('Probe controller methods are missing');
}
Controller('probe')(ProbeController);
Get('read')(ProbeController.prototype, 'read', readDescriptor);
Post('write')(ProbeController.prototype, 'write', writeDescriptor);
Roles('system_admin')(ProbeController.prototype, 'write', writeDescriptor);

function accessCookie(response: request.Response): string {
  const header = response.headers['set-cookie'];
  const cookies: string[] = Array.isArray(header) ? header : header ? [header] : [];
  const cookie = cookies.find((value) => value.startsWith('access_token='));
  if (!cookie) {
    throw new Error('Missing access_token cookie');
  }
  return cookie.slice('access_token='.length, cookie.indexOf(';'));
}

describe('global authorization', () => {
  let app: INestApplication;
  let passwordHash: string;

  beforeAll(async () => {
    passwordHash = await argon2.hash(PASSWORD, {
      type: argon2.argon2id,
      memoryCost: 19456,
      timeCost: 2,
      parallelism: 1,
    });

    const moduleRef = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          ...createTestDataSourceOptions(readTestDatabaseConfig()),
          autoLoadEntities: true,
        }),
        HealthModule,
        AuthModule,
      ],
      controllers: [ProbeController],
    }).compile();

    app = moduleRef.createNestApplication();
    app.use(cookieParser());
    app.use(requireCsrfHeader);
    app.useGlobalPipes(createValidationPipe());
    app.useGlobalFilters(new AllExceptionsFilter());
    app.setGlobalPrefix('api/v1');
    await app.init();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  beforeEach(async () => {
    await resetTestDatabase();
    const dataSource = await getInitializedTestDataSource();
    await dataSource.query(
      `INSERT INTO users (id, email, password_hash, role, status, language)
       VALUES ($1, $2, $3, 'system_admin', 'active', 'ar'),
              ($4, $5, $3, 'viewer', 'active', 'ar'),
              ($6, $7, $3, 'viewer', 'deactivated', 'ar')`,
      [
        randomUUID(),
        'admin@example.com',
        passwordHash,
        randomUUID(),
        'viewer@example.com',
        randomUUID(),
        'deactivated@example.com',
      ],
    );
  });

  const server = () => request(app.getHttpServer());

  async function signIn(email = 'admin@example.com'): Promise<string> {
    const response = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email, password: PASSWORD })
      .expect(200);
    return accessCookie(response);
  }

  it('lets @Public routes through without an access cookie', async () => {
    await server().get('/api/v1/health').expect(200);
    await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'admin@example.com', password: PASSWORD })
      .expect(200);
    await server()
      .post('/api/v1/auth/refresh')
      .set(CSRF)
      .expect(401)
      .expect((response) => expect(response.body.error.code).toBe('INVALID_SESSION'));
  });

  it('rejects an unauthenticated protected route with 401', async () => {
    const response = await server().get('/api/v1/probe/read').expect(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });

  it('allows a viewer to read but not to call @Roles(system_admin)', async () => {
    const cookie = await signIn('viewer@example.com');

    await server().get('/api/v1/probe/read').set('Cookie', `access_token=${cookie}`).expect(200);

    const forbidden = await server()
      .post('/api/v1/probe/write')
      .set(CSRF)
      .set('Cookie', `access_token=${cookie}`)
      .expect(403);
    expect(forbidden.body.error.code).toBe('FORBIDDEN');
  });

  it('allows a system admin to call @Roles(system_admin)', async () => {
    const cookie = await signIn();

    await server()
      .post('/api/v1/probe/write')
      .set(CSRF)
      .set('Cookie', `access_token=${cookie}`)
      .expect(201);
  });

  it('rejects a deactivated account that still holds an unexpired access token', async () => {
    const cookie = await signIn('viewer@example.com');
    const dataSource = await getInitializedTestDataSource();
    await dataSource.query(`UPDATE users SET status = 'deactivated' WHERE email = $1`, [
      'viewer@example.com',
    ]);

    const response = await server()
      .get('/api/v1/probe/read')
      .set('Cookie', `access_token=${cookie}`)
      .expect(401);
    expect(response.body.error.code).toBe('ACCOUNT_DEACTIVATED');
  });

  it('keeps sign-out authenticated now that the guard is global', async () => {
    const response = await server()
      .post('/api/v1/auth/sign-out')
      .set(CSRF)
      .expect(401);
    expect(response.body.error.code).toBe('UNAUTHORIZED');
  });
});
