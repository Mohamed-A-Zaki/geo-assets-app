import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { AccountListQuery } from '@geo/shared-types';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity.js';

export interface UserListResult {
  rows: User[];
  total: number;
}

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  findById(id: string): Promise<User | null> {
    return this.repository.findOne({ where: { id } });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.repository.findOne({ where: { email } });
  }

  findByEmailWithPassword(email: string): Promise<User | null> {
    return this.repository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.email = :email', { email })
      .getOne();
  }

  async list({
    page = 1,
    limit = 20,
    status,
  }: AccountListQuery = {}): Promise<UserListResult> {
    const [rows, total] = await this.repository.findAndCount({
      where: status ? { status } : {},
      order: { createdAt: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { rows, total };
  }

  create(input: Partial<User>): User {
    return this.repository.create(input);
  }

  save(user: User): Promise<User> {
    return this.repository.save(user);
  }
}
