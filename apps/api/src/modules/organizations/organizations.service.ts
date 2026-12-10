import { ConflictException, Injectable } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import type { ApiFieldError, OrganizationSummary, UserSummary } from '@geo/shared-types';
import { DataSource, QueryFailedError, Repository } from 'typeorm';
import { Organization } from '../../database/entities/organization.entity.js';
import { UsersService } from '../users/users.service.js';
import type { RegisterOrganizationDto } from './dto/register-organization.dto.js';

export interface RegistrationResult {
  organization: OrganizationSummary;
  admin: UserSummary;
}

interface ConflictField {
  field: string;
  message: string;
}

const ORGANIZATION_NAME_CONFLICT: ConflictField = {
  field: 'organizationName',
  message: 'اسم المؤسسة مستخدم بالفعل',
};
const ORGANIZATION_EMAIL_CONFLICT: ConflictField = {
  field: 'organizationEmail',
  message: 'البريد الإلكتروني للتواصل مستخدم بالفعل',
};
const ADMIN_EMAIL_CONFLICT: ConflictField = {
  field: 'adminEmail',
  message: 'البريد الإلكتروني للمسؤول مستخدم بالفعل',
};

const UNIQUE_CONSTRAINTS: Record<string, ConflictField> = {
  ux_organizations_name_lower: ORGANIZATION_NAME_CONFLICT,
  ux_organizations_email_lower: ORGANIZATION_EMAIL_CONFLICT,
  ux_users_email_lower: ADMIN_EMAIL_CONFLICT,
};

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizations: Repository<Organization>,
    @InjectDataSource()
    private readonly dataSource: DataSource,
    private readonly usersService: UsersService,
  ) {}

  async register(dto: RegisterOrganizationDto): Promise<RegistrationResult> {
    const organizationName = dto.organizationName.trim();
    const organizationEmail = dto.organizationEmail.trim().toLowerCase();
    const adminName = dto.adminName.trim();
    const adminEmail = dto.adminEmail.trim().toLowerCase();

    await this.assertRegistrationIsUnique(organizationName, organizationEmail, adminEmail);

    try {
      return await this.dataSource.transaction(async (manager) => {
        const organization = manager.getRepository(Organization).create({
          name: organizationName,
          email: organizationEmail,
        });
        await manager.getRepository(Organization).save(organization);

        const admin = await this.usersService.createOrganizationAdmin(manager, {
          organizationId: organization.id,
          name: adminName,
          email: adminEmail,
          password: dto.password,
        });

        return {
          organization: {
            id: organization.id,
            name: organization.name,
            contactEmail: organization.email,
          },
          admin: {
            id: admin.id,
            email: admin.email,
            role: admin.role,
            organizationId: admin.organizationId,
          },
        };
      });
    } catch (error) {
      this.rethrowAsConflict(error);
    }
  }

  private async assertRegistrationIsUnique(
    organizationName: string,
    organizationEmail: string,
    adminEmail: string,
  ): Promise<void> {
    const [nameCount, emailCount, admin] = await Promise.all([
      this.organizations
        .createQueryBuilder('organization')
        .where('lower(organization.name) = :name', { name: organizationName.toLowerCase() })
        .getCount(),
      this.organizations
        .createQueryBuilder('organization')
        .where('lower(organization.email) = :email', { email: organizationEmail })
        .getCount(),
      this.usersService.findByEmail(adminEmail),
    ]);

    const details: ApiFieldError[] = [];
    if (nameCount > 0) {
      details.push(ORGANIZATION_NAME_CONFLICT);
    }
    if (emailCount > 0) {
      details.push(ORGANIZATION_EMAIL_CONFLICT);
    }
    if (admin) {
      details.push(ADMIN_EMAIL_CONFLICT);
    }

    if (details.length > 0) {
      throw new ConflictException({
        code: 'REGISTRATION_CONFLICT',
        message: 'تعذر إكمال التسجيل',
        details,
      });
    }
  }

  private rethrowAsConflict(error: unknown): never {
    if (error instanceof QueryFailedError) {
      const driverError = error.driverError as { code?: string; constraint?: string };
      if (driverError.code === '23505' && driverError.constraint) {
        const conflict = UNIQUE_CONSTRAINTS[driverError.constraint];
        if (conflict) {
          this.throwConflict([conflict]);
        }
      }
    }
    throw error;
  }

  private throwConflict(details: ConflictField[]): never {
    throw new ConflictException({
      code: 'REGISTRATION_CONFLICT',
      message: 'تعذر إكمال التسجيل',
      details,
    });
  }
}
