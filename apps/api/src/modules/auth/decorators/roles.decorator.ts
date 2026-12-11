import { SetMetadata } from '@nestjs/common';
import type { UserRole } from '@geo/shared-types';

export const ROLES_KEY = 'roles';

/** Restricts a handler or controller to the listed roles. */
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
