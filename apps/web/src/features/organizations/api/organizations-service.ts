import { http } from '@/shared/api/http-client';
import type { RegisterOrganizationInput, RegistrationResult } from '../types/registration';

export const organizationsService = {
  register(input: RegisterOrganizationInput): Promise<RegistrationResult> {
    return http.post<RegistrationResult>('/organizations/register', input);
  },
};
