import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import cookieParser from 'cookie-parser';
import argon2 from 'argon2';
import { createHash, randomUUID } from 'node:crypto';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter.js';
import { requireCsrfHeader } from '../src/common/middleware/csrf.middleware.js';
import { createValidationPipe } from '../src/common/pipes/create-validation-pipe.js';
import { AuthModule } from '../src/modules/auth/index.js';
import { getInitializedTestDataSource, resetTestDatabase } from './setup/database.js';
import { createTestDataSourceOptions, readTestDatabaseConfig } from './setup/test-config.js';

const PASSWORD = 'Password123';
const CSRF = { 'X-Requested-With': 'XMLHttpRequest' };

interface Cookies {
  access: string;
  refresh: string;
}

function setCookieHeaders(response: request.Response): string[] {
  const header = response.headers['set-cookie'];
  if (Array.isArray(header)) {
    return header;
  }
  return header ? [header] : [];
}

function cookieValue(response: request.Response, name: string): string {
  const header = setCookieHeaders(response).find((value) => value.startsWith(`${name}=`));
  if (!header) {
    throw new Error(`Missing ${name} cookie in ${JSON.stringify(response.headers['set-cookie'])}`);
  }
  return header.slice(name.length + 1, header.indexOf(';'));
}

function sessionCookies(response: request.Response): Cookies {
  return {
    access: cookieValue(response, 'access_token'),
    refresh: cookieValue(response, 'refresh_token'),
  };
}

function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

describe('auth session endpoints', () => {
  let app: INestApplication;
  let passwordHash: string;
  let adminId: string;
  let viewerId: string;
  let deactivatedId: string;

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
    const dataSource = await getInitializedTestDataSource();

    adminId = randomUUID();
    viewerId = randomUUID();
    deactivatedId = randomUUID();

    await dataSource.query(
      `INSERT INTO users (id, email, password_hash, role, status, language)
       VALUES ($1, $2, $3, 'system_admin', 'active', 'ar'),
              ($4, $5, $3, 'viewer', 'active', 'ar'),
              ($6, $7, $3, 'viewer', 'deactivated', 'ar')`,
      [
        adminId,
        'admin@example.com',
        passwordHash,
        viewerId,
        'viewer@example.com',
        deactivatedId,
        'deactivated@example.com',
      ],
    );
  });

  const server = () => request(app.getHttpServer());

  async function signIn(email = 'admin@example.com'): Promise<Cookies> {
    const response = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email, password: PASSWORD })
      .expect(200);
    return sessionCookies(response);
  }

  it('signs in with httpOnly secure SameSite=Lax cookies scoped by path', async () => {
    const response = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'admin@example.com', password: PASSWORD })
      .expect(200);

    expect(response.body.data).toMatchObject({
      id: adminId,
      email: 'admin@example.com',
      role: 'system_admin',
      status: 'active',
      language: 'ar',
    });
    expect(response.body.data).not.toHaveProperty('passwordHash');

    const cookies = setCookieHeaders(response);
    const access = cookies.find((value) => value.startsWith('access_token=')) ?? '';
    const refresh = cookies.find((value) => value.startsWith('refresh_token=')) ?? '';

    for (const cookie of [access, refresh]) {
      expect(cookie).toContain('HttpOnly');
      expect(cookie).toContain('Secure');
      expect(cookie).toContain('SameSite=Lax');
    }
    expect(access).toContain('Path=/api/v1');
    expect(refresh).toContain('Path=/api/v1/auth/refresh');
  });

  it('returns the same generic 401 for a wrong password and an unknown email', async () => {
    const wrongPassword = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'admin@example.com', password: 'WrongPassword1' })
      .expect(401);
    const unknownEmail = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'missing@example.com', password: PASSWORD })
      .expect(401);

    expect(wrongPassword.body.error).toEqual(unknownEmail.body.error);
    expect(wrongPassword.body.error.code).toBe('INVALID_CREDENTIALS');
    expect(
      setCookieHeaders(wrongPassword).some((value) => value.startsWith('access_token=')),
    ).toBe(false);
  });

  it('refuses a deactivated account', async () => {
    const response = await server()
      .post('/api/v1/auth/sign-in')
      .set(CSRF)
      .send({ email: 'deactivated@example.com', password: PASSWORD })
      .expect(401);

    expect(response.body.error.code).toBe('ACCOUNT_DEACTIVATED');
  });

  it('rejects unsafe requests without the X-Requested-With header', async () => {
    const response = await server()
      .post('/api/v1/auth/sign-in')
      .send({ email: 'admin@example.com', password: PASSWORD })
      .expect(403);

    expect(response.body.error.code).toBe('CSRF_ERROR');
  });

  it('rotates the refresh token and rejects reuse by revoking the family', async () => {
    const first = await signIn();

    const rotated = await server()
      .post('/api/v1/auth/refresh')
      .set(CSRF)
      .set('Cookie', `refresh_token=${first.refresh}`)
      .expect(200);
    const second = sessionCookies(rotated);
    expect(second.refresh).not.toBe(first.refresh);

    const dataSource = await getInitializedTestDataSource();
    const [oldRow] = await dataSource.query<{ revoked_at: Date | null; replaced_by_id: string | null; family_id: string }[]>(
      'SELECT revoked_at, replaced_by_id, family_id FROM refresh_tokens WHERE token_hash = $1',
      [hashToken(first.refresh)],
    );
    expect(oldRow.revoked_at).not.toBeNull();
    expect(oldRow.replaced_by_id).not.toBeNull();

    await server()
      .post('/api/v1/auth/refresh')
      .set(CSRF)
      .set('Cookie', `refresh_token=${first.refresh}`)
      .expect(401);

    const [remaining] = await dataSource.query<{ count: number }[]>(
      'SELECT count(*)::int AS count FROM refresh_tokens WHERE family_id = $1 AND revoked_at IS NULL',
      [oldRow.family_id],
    );
    expect(remaining.count).toBe(0);
  });

  it('revokes the refresh token and clears both cookies on sign-out', async () => {
    const cookies = await signIn();

    const response = await server()
      .post('/api/v1/auth/sign-out')
      .set(CSRF)
      .set('Cookie', `access_token=${cookies.access}; refresh_token=${cookies.refresh}`)
      .expect(204);

    const headers = setCookieHeaders(response);
    expect(headers.some((value) => value.startsWith('access_token=;'))).toBe(true);
    expect(headers.some((value) => value.startsWith('refresh_token=;'))).toBe(true);
    expect(headers.join(';')).toContain('Expires=Thu, 01 Jan 1970');

    const dataSource = await getInitializedTestDataSource();
    const [row] = await dataSource.query<{ revoked_at: Date | null }[]>(
      'SELECT revoked_at FROM refresh_tokens WHERE token_hash = $1',
      [hashToken(cookies.refresh)],
    );
    expect(row.revoked_at).not.toBeNull();
  });

  it('returns the current user from the access cookie and rejects a missing one', async () => {
    const cookies = await signIn();

    const response = await server()
      .get('/api/v1/auth/me')
      .set('Cookie', `access_token=${cookies.access}`)
      .expect(200);
    expect(response.body.data).toMatchObject({ id: adminId, email: 'admin@example.com' });
    expect(response.body.data).not.toHaveProperty('passwordHash');

    await server().get('/api/v1/auth/me').expect(401);
  });

  it('updates the account language and rejects an unsupported value', async () => {
    const cookies = await signIn();

    const updated = await server()
      .patch('/api/v1/auth/me')
      .set(CSRF)
      .set('Cookie', `access_token=${cookies.access}`)
      .send({ language: 'en' })
      .expect(200);
    expect(updated.body.data.language).toBe('en');

    const dataSource = await getInitializedTestDataSource();
    const [row] = await dataSource.query<{ language: string }[]>(
      'SELECT language FROM users WHERE id = $1',
      [adminId],
    );
    expect(row.language).toBe('en');

    const invalid = await server()
      .patch('/api/v1/auth/me')
      .set(CSRF)
      .set('Cookie', `access_token=${cookies.access}`)
      .send({ language: 'fr' })
      .expect(400);
    expect(invalid.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('allows a viewer on the authenticated session route', async () => {
    const cookies = await signIn('viewer@example.com');

    const response = await server()
      .get('/api/v1/auth/me')
      .set('Cookie', `access_token=${cookies.access}`)
      .expect(200);
    expect(response.body.data.role).toBe('viewer');
    expect(response.body.data.id).toBe(viewerId);
  });
});
