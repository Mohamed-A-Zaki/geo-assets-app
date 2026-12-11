import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import cookieParser from 'cookie-parser';
import argon2 from 'argon2';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter.js';
import { requireCsrfHeader } from '../src/common/middleware/csrf.middleware.js';
import { createValidationPipe } from '../src/common/pipes/create-validation-pipe.js';
import { AuthModule } from '../src/modules/auth/index.js';
import { generateUuidV7 } from '../src/modules/auth/entities/uuid.js';
import { getInitializedTestDataSource, resetTestDatabase } from './setup/database.js';
import { createTestDataSourceOptions, readTestDatabaseConfig } from './setup/test-config.js';

const PASSWORD = 'Password123';
const EIGHT_CHAR_PASSWORD = 'Passwd12';
const CSRF = { 'X-Requested-With': 'XMLHttpRequest' };

function cookieValue(response: request.Response, name: string): string {
  const header = response.headers['set-cookie'];
  const cookies: string[] = Array.isArray(header) ? header : header ? [header] : [];
  const cookie = cookies.find((value) => value.startsWith(`${name}=`));
  if (!cookie) {
    throw new Error(`Missing ${name} cookie`);
  }
  return cookie.slice(name.length + 1, cookie.indexOf(';'));
}

describe('account management', () => {
  let app: INestApplication;
  let passwordHash: string;
  let adminId: string;
  let viewerId: string;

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
        AuthModule,
      ],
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
    adminId = generateUuidV7();
    viewerId = generateUuidV7();
    const dataSource = await getInitializedTestDataSource();
    await dataSource.query(
      `INSERT INTO users (id, email, password_hash, role, status, language)
       VALUES ($1, $2, $3, 'system_admin', 'active', 'ar'),
              ($4, $5, $3, 'viewer', 'active', 'ar')`,
      [adminId, 'admin@example.com', passwordHash, viewerId, 'viewer@example.com'],
    );
  });

  const server = () => request(app.getHttpServer());

  async function signIn(email: string, password = PASSWORD): Promise<request.Response> {
    return server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email, password })
      .expect(200);
  }

  async function adminCookie(): Promise<string> {
    return cookieValue(await signIn('admin@example.com'), 'access_token');
  }

  async function seedAccounts(total: number, deactivated: number): Promise<void> {
    const dataSource = await getInitializedTestDataSource();
    for (let index = 1; index <= total; index += 1) {
      await dataSource.query(
        `INSERT INTO users (id, email, password_hash, role, status, language)
         VALUES ($1, $2, $3, 'viewer', $4, 'ar')`,
        [
          generateUuidV7(),
          `seeded${index}@example.com`,
          passwordHash,
          index <= deactivated ? 'deactivated' : 'active',
        ],
      );
    }
  }

  async function createAccount(
    email: string,
    role: 'system_admin' | 'viewer' = 'viewer',
    password = PASSWORD,
  ): Promise<request.Response> {
    return server()
      .post('/api/v1/users')
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ email, role, password })
      .expect(201);
  }

  it('lists accounts with pagination metadata', async () => {
    await seedAccounts(21, 3);

    const page = await server()
      .get('/api/v1/users?page=2&limit=20')
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(200);

    expect(page.body.meta).toEqual({ page: 2, limit: 20, total: 23, totalPages: 2 });
    expect(page.body.data).toHaveLength(3);
    expect(page.body.data[0].passwordHash).toBeUndefined();

    const defaults = await server()
      .get('/api/v1/users')
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(200);
    expect(defaults.body.meta).toEqual({ page: 1, limit: 20, total: 23, totalPages: 2 });

    const filtered = await server()
      .get('/api/v1/users?status=deactivated')
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(200);
    expect(filtered.body.meta.total).toBe(3);
    expect(filtered.body.data.every((account: { status: string }) => account.status === 'deactivated')).toBe(true);
  });

  it('creates an account that signs in with its role and enforces the password length', async () => {
    const cookie = await adminCookie();

    const tooShort = await server()
      .post('/api/v1/users')
      .set(CSRF)
      .set('Cookie', `access_token=${cookie}`)
      .send({ email: 'short@example.com', role: 'viewer', password: 'Passwd1' })
      .expect(400);
    expect(tooShort.body.error.code).toBe('VALIDATION_ERROR');
    expect(tooShort.body.error.details).toContainEqual(
      expect.objectContaining({ field: 'password' }),
    );

    const created = await server()
      .post('/api/v1/users')
      .set(CSRF)
      .set('Cookie', `access_token=${cookie}`)
      .send({ email: 'viewer2@example.com', role: 'viewer', password: EIGHT_CHAR_PASSWORD })
      .expect(201);
    expect(created.body.data).toMatchObject({ email: 'viewer2@example.com', role: 'viewer' });
    expect(created.body.data.passwordHash).toBeUndefined();

    const session = await signIn('viewer2@example.com', EIGHT_CHAR_PASSWORD);
    expect(session.body.data.role).toBe('viewer');
  });

  it('rejects an exact duplicate email but accepts the same letters in a different case', async () => {
    await createAccount('case@example.com');

    const duplicate = await server()
      .post('/api/v1/users')
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ email: 'case@example.com', role: 'viewer', password: PASSWORD })
      .expect(409);
    expect(duplicate.body.error.code).toBe('EMAIL_IN_USE');

    const differentCase = await server()
      .post('/api/v1/users')
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ email: 'Case@Example.com', role: 'viewer', password: PASSWORD })
      .expect(201);
    expect(differentCase.body.data.email).toBe('Case@Example.com');
  });

  it('edits an account email and role', async () => {
    const created = await createAccount('viewer3@example.com');
    const id = created.body.data.id as string;

    const updated = await server()
      .patch(`/api/v1/users/${id}`)
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ email: 'manager@example.com', role: 'system_admin' })
      .expect(200);
    expect(updated.body.data).toMatchObject({
      id,
      email: 'manager@example.com',
      role: 'system_admin',
    });

    const fetched = await server()
      .get(`/api/v1/users/${id}`)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(200);
    expect(fetched.body.data).toMatchObject({
      email: 'manager@example.com',
      role: 'system_admin',
    });
  });

  it('rejects a password field on edit and never changes the password', async () => {
    await createAccount('stable@example.com');

    const response = await server()
      .patch(`/api/v1/users/${viewerId}`)
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ password: 'NewPassword123' })
      .expect(400);
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details).toContainEqual(
      expect.objectContaining({ field: 'password' }),
    );

    await signIn('stable@example.com');
    await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'stable@example.com', password: 'NewPassword123' })
      .expect(401);
  });

  it('deactivates and reactivates an account, revoking its refresh tokens', async () => {
    const created = await createAccount('toggle@example.com');
    const id = created.body.data.id as string;
    const session = await signIn('toggle@example.com');
    const refreshToken = cookieValue(session, 'refresh_token');
    const accessToken = cookieValue(session, 'access_token');

    const deactivated = await server()
      .patch(`/api/v1/users/${id}/status`)
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ status: 'deactivated' })
      .expect(200);
    expect(deactivated.body.data.status).toBe('deactivated');

    const refused = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'toggle@example.com', password: PASSWORD })
      .expect(401);
    expect(refused.body.error.code).toBe('ACCOUNT_DEACTIVATED');

    await server()
      .post('/api/v1/auth/refresh')
      .set(CSRF)
      .set('Cookie', `refresh_token=${refreshToken}`)
      .expect(401);

    await server()
      .get('/api/v1/users')
      .set('Cookie', `access_token=${accessToken}`)
      .expect(401);

    const dataSource = await getInitializedTestDataSource();
    const [{ count }] = await dataSource.query(
      'SELECT count(*)::int AS count FROM refresh_tokens WHERE user_id = $1 AND revoked_at IS NULL',
      [id],
    );
    expect(count).toBe(0);

    const reactivated = await server()
      .patch(`/api/v1/users/${id}/status`)
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .send({ status: 'active' })
      .expect(200);
    expect(reactivated.body.data.status).toBe('active');

    await signIn('toggle@example.com');
  });

  it('forbids a viewer on every account route', async () => {
    const viewer = cookieValue(await signIn('viewer@example.com'), 'access_token');
    const accountId = generateUuidV7();

    const responses = [
      await server().get('/api/v1/users').set('Cookie', `access_token=${viewer}`).expect(403),
      await server().get(`/api/v1/users/${accountId}`).set('Cookie', `access_token=${viewer}`).expect(403),
      await server()
        .post('/api/v1/users')
        .set(CSRF)
        .set('Cookie', `access_token=${viewer}`)
        .send({ email: 'nope@example.com', role: 'viewer', password: PASSWORD })
        .expect(403),
      await server()
        .patch(`/api/v1/users/${accountId}`)
        .set(CSRF)
        .set('Cookie', `access_token=${viewer}`)
        .send({ role: 'system_admin' })
        .expect(403),
      await server()
        .patch(`/api/v1/users/${accountId}/status`)
        .set(CSRF)
        .set('Cookie', `access_token=${viewer}`)
        .send({ status: 'deactivated' })
        .expect(403),
    ];

    for (const response of responses) {
      expect(response.body.error.code).toBe('FORBIDDEN');
    }
  });

  it('offers no delete route', async () => {
    const response = await server()
      .delete(`/api/v1/users/${viewerId}`)
      .set(CSRF)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(404);
    expect(response.body.error.code).toBe('NOT_FOUND');

    await server()
      .get(`/api/v1/users/${viewerId}`)
      .set('Cookie', `access_token=${await adminCookie()}`)
      .expect(200);
  });
});

