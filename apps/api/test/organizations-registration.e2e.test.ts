import { resolve } from 'node:path';
import { config as loadEnvironment } from 'dotenv';
import { Test, type TestingModule } from '@nestjs/testing';
import { TypeOrmModule } from '@nestjs/typeorm';
import type { INestApplication } from '@nestjs/common';
import argon2 from 'argon2';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { DataSource } from 'typeorm';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter.js';
import { createValidationPipe } from '../src/common/pipes/create-validation-pipe.js';
import { createDatabaseOptions } from '../src/database/database-options.js';
import { Organization } from '../src/database/entities/organization.entity.js';
import { User } from '../src/database/entities/user.entity.js';
import { OrganizationsModule } from '../src/modules/organizations/organizations.module.js';
import { UsersService } from '../src/modules/users/users.service.js';
import { clearTestDatabase, prepareTestDatabase, type TestDatabase } from './test-database.js';

loadEnvironment({ path: resolve(process.cwd(), '../../.env'), override: true });
process.env.NODE_ENV = 'test';

interface RegistrationPayload {
  organizationName: string;
  organizationEmail: string;
  adminName: string;
  adminEmail: string;
  password: string;
}

let sequence = 0;

function payload(overrides: Partial<RegistrationPayload> = {}): RegistrationPayload {
  const suffix = `${Date.now().toString(36)}-${sequence++}`;
  return {
    organizationName: `E2E Organization ${suffix}`,
    organizationEmail: `org-${suffix}@example.com`,
    adminName: `E2E Admin ${suffix}`,
    adminEmail: `admin-${suffix}@example.com`,
    password: 'Abcdef1!',
    ...overrides,
  };
}

describe('POST /organizations/register', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let database: TestDatabase;

  beforeAll(async () => {
    database = await prepareTestDatabase();
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [
        TypeOrmModule.forRoot({
          ...createDatabaseOptions(database.config),
          entities: [Organization, User],
          migrations: [],
        }),
        OrganizationsModule,
      ],
    }).compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(createValidationPipe());
    app.useGlobalFilters(new AllExceptionsFilter());
    await app.init();
    dataSource = app.get(DataSource);
  }, 30_000);

  beforeEach(async () => {
    await clearTestDatabase(dataSource);
  });

  afterAll(async () => {
    if (dataSource?.isInitialized) {
      await clearTestDatabase(dataSource);
    }
    await app?.close();
  });

  function create(payloadToSend: RegistrationPayload) {
    return request(app.getHttpServer()).post('/organizations/register').send(payloadToSend);
  }

  async function counts(): Promise<{ organizations: number; users: number }> {
    return {
      organizations: await dataSource.getRepository(Organization).count(),
      users: await dataSource.getRepository(User).count(),
    };
  }

  it('creates the organization and its one admin and returns no password', async () => {
    const body = payload();

    const response = await create(body).expect(201);

    const organization = await dataSource
      .getRepository(Organization)
      .findOneByOrFail({ email: body.organizationEmail.toLowerCase() });
    const admin = await dataSource
      .getRepository(User)
      .findOneByOrFail({ email: body.adminEmail.toLowerCase() });

    expect(response.body.data.organization).toEqual({
      id: organization.id,
      name: body.organizationName,
      contactEmail: body.organizationEmail.toLowerCase(),
    });
    expect(response.body.data.admin).toEqual({
      id: admin.id,
      email: body.adminEmail.toLowerCase(),
      role: 'ORGANIZATION_ADMIN',
      organizationId: organization.id,
    });
    expect(JSON.stringify(response.body)).not.toContain(body.password);
    expect(admin.passwordHash).toMatch(/^\$argon2id\$/);
    expect(admin.passwordHash).not.toBe(body.password);
    expect(await argon2.verify(admin.passwordHash, body.password)).toBe(true);
    expect(admin.role).toBe('ORGANIZATION_ADMIN');
    expect(admin.organizationId).toBe(organization.id);
    expect(await counts()).toEqual({ organizations: 1, users: 1 });
  });

  it('rejects a duplicate organization name in any letter case', async () => {
    const first = payload();
    await create(first).expect(201);

    const response = await create(
      payload({ organizationName: first.organizationName.toUpperCase() }),
    ).expect(409);

    expect(response.body.error.code).toBe('REGISTRATION_CONFLICT');
    expect(response.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'organizationName' })]),
    );
    expect(await counts()).toEqual({ organizations: 1, users: 1 });
  });

  it('rejects a duplicate organization contact email in any letter case', async () => {
    const first = payload();
    await create(first).expect(201);

    const response = await create(
      payload({ organizationEmail: first.organizationEmail.toUpperCase() }),
    ).expect(409);

    expect(response.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'organizationEmail' })]),
    );
    expect(await counts()).toEqual({ organizations: 1, users: 1 });
  });

  it('rejects a duplicate admin email in any letter case', async () => {
    const first = payload();
    await create(first).expect(201);

    const response = await create(payload({ adminEmail: first.adminEmail.toUpperCase() })).expect(
      409,
    );

    expect(response.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'adminEmail' })]),
    );
    expect(await counts()).toEqual({ organizations: 1, users: 1 });
  });

  it('rejects a weak password with a field error and creates nothing', async () => {
    const response = await create(payload({ password: 'Abc1!' })).expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.details).toEqual(
      expect.arrayContaining([expect.objectContaining({ field: 'password' })]),
    );
    expect(await counts()).toEqual({ organizations: 0, users: 0 });
  });

  it('rejects unknown fields and creates nothing', async () => {
    const response = await create({
      ...payload(),
      extraField: 'not allowed',
    } as RegistrationPayload).expect(400);

    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(await counts()).toEqual({ organizations: 0, users: 0 });
  });

  it('rolls back the organization when admin creation fails after the organization insert', async () => {
    const usersService = app.get(UsersService);
    const spy = vi
      .spyOn(usersService, 'createOrganizationAdmin')
      .mockRejectedValueOnce(new Error('forced admin creation failure'));

    try {
      await create(payload()).expect(500);
    } finally {
      spy.mockRestore();
    }

    expect(await counts()).toEqual({ organizations: 0, users: 0 });
  });
});
