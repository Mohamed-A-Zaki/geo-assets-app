import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { UserRole } from '@geo/shared-types';
import argon2 from 'argon2';
import type { EntityManager } from 'typeorm';
import { Repository } from 'typeorm';
import { User } from '../../database/entities/user.entity.js';

export interface CreateOrganizationAdminInput {
  organizationId: string;
  name: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.users
      .createQueryBuilder('user')
      .where('lower(user.email) = :email', { email: email.trim().toLowerCase() })
      .getOne();
  }

  async createOrganizationAdmin(
    manager: EntityManager,
    input: CreateOrganizationAdminInput,
  ): Promise<User> {
    const passwordHash = await argon2.hash(input.password, {
      type: argon2.argon2id,
      memoryCost: 19_456,
      timeCost: 2,
      parallelism: 1,
    });

    const role: UserRole = 'ORGANIZATION_ADMIN';
    const user = manager.getRepository(User).create({
      organizationId: input.organizationId,
      name: input.name,
      email: input.email,
      passwordHash,
      role,
    });
    return manager.getRepository(User).save(user);
  }
}
