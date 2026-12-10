import type { OrganizationSummary, UserSummary } from '@geo/shared-types';

export const ORGANIZATION_NAME_MAX_LENGTH = 255;
export const EMAIL_MAX_LENGTH = 320;

/** Mirrors the PRD-010 rule: 8+ chars with upper, lower, digit, and symbol. */
export const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

export const PASSWORD_REQUIREMENTS_MESSAGE =
  'كلمة المرور يجب أن تكون 8 أحرف على الأقل وتحتوي على حرف كبير وحرف صغير ورقم ورمز';

export const EMPTY_REGISTRATION_FORM: RegistrationFormValues = {
  organizationName: '',
  organizationEmail: '',
  adminName: '',
  adminEmail: '',
  password: '',
  confirmPassword: '',
};

export interface RegistrationFormValues {
  organizationName: string;
  organizationEmail: string;
  adminName: string;
  adminEmail: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterOrganizationInput {
  organizationName: string;
  organizationEmail: string;
  adminName: string;
  adminEmail: string;
  password: string;
}

export interface RegistrationResult {
  organization: OrganizationSummary;
  admin: UserSummary;
}
