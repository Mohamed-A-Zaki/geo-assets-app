import type { Language, UserRole, UserStatus } from '@geo/shared-types';
import {
  BeforeInsert,
  Check,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  UpdateDateColumn,
} from 'typeorm';
import { generateUuidV7 } from './uuid.js';

@Entity({ name: 'users' })
@Check('users_language_check', `"language" IN ('ar', 'en')`)
export class User {
  @PrimaryColumn({ type: 'uuid' })
  id!: string;

  @Column({ type: 'text' })
  email!: string;

  @Column({ name: 'password_hash', type: 'text', select: false })
  passwordHash!: string;

  @Column({ type: 'enum', enum: ['system_admin', 'viewer'], enumName: 'user_role' })
  role!: UserRole;

  @Column({
    type: 'enum',
    enum: ['active', 'deactivated'],
    enumName: 'user_status',
    default: 'active',
  })
  status!: UserStatus;

  @Column({ type: 'varchar', length: 2, default: 'ar' })
  language!: Language;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;

  @BeforeInsert()
  assignId(): void {
    if (!this.id) {
      this.id = generateUuidV7();
    }
  }
}
