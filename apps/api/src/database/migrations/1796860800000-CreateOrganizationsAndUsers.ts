import type { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateOrganizationsAndUsers1796860800000 implements MigrationInterface {
  name = 'CreateOrganizationsAndUsers1796860800000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    await queryRunner.query(`
      CREATE TABLE "organizations" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "name" character varying(255) NOT NULL,
        "email" character varying(320) NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "pk_organizations" PRIMARY KEY ("id")
      )
    `);

    await queryRunner.query(
      `CREATE UNIQUE INDEX "ux_organizations_name_lower" ON "organizations" (lower("name"))`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "ux_organizations_email_lower" ON "organizations" (lower("email"))`,
    );

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "organization_id" uuid,
        "name" character varying(255) NOT NULL,
        "email" character varying(320) NOT NULL,
        "password_hash" text NOT NULL,
        "role" character varying NOT NULL,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        "updated_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "pk_users" PRIMARY KEY ("id"),
        CONSTRAINT "fk_users_organization" FOREIGN KEY ("organization_id")
          REFERENCES "organizations"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "ck_users_role_org" CHECK (
          ("role" = 'PLATFORM_ADMIN' AND "organization_id" IS NULL)
          OR ("role" = 'ORGANIZATION_ADMIN' AND "organization_id" IS NOT NULL)
        )
      )
    `);

    await queryRunner.query(
      `CREATE UNIQUE INDEX "ux_users_email_lower" ON "users" (lower("email"))`,
    );
    await queryRunner.query(
      `CREATE INDEX "ix_users_organization_id" ON "users" ("organization_id")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX "ux_users_one_org_admin" ON "users" ("organization_id") WHERE "role" = 'ORGANIZATION_ADMIN'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "users"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "organizations"`);
  }
}
