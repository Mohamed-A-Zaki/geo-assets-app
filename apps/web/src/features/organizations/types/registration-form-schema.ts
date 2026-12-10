import { isEmail, matchesField, type FormRulesRecord } from '@mantine/form';
import {
  EMAIL_MAX_LENGTH,
  ORGANIZATION_NAME_MAX_LENGTH,
  PASSWORD_PATTERN,
  PASSWORD_REQUIREMENTS_MESSAGE,
  type RegistrationFormValues,
} from './registration';

function required(value: string, message: string): string | null {
  return value.trim().length > 0 ? null : message;
}

function maxLength(value: string, limit: number, message: string): string | null {
  return value.trim().length <= limit ? null : message;
}

function email(value: string, emptyMessage: string, invalidMessage: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) {
    return emptyMessage;
  }
  if (trimmed.length > EMAIL_MAX_LENGTH) {
    return `البريد الإلكتروني يجب ألا يتجاوز ${EMAIL_MAX_LENGTH} حرفًا`;
  }
  const error = isEmail(invalidMessage)(trimmed);
  return typeof error === 'string' ? error : null;
}

export const registrationFormValidate: FormRulesRecord<RegistrationFormValues> = {
  organizationName: (value) =>
    required(value, 'اسم المؤسسة مطلوب') ??
    maxLength(value, ORGANIZATION_NAME_MAX_LENGTH, 'اسم المؤسسة يجب ألا يتجاوز 255 حرفًا'),
  organizationEmail: (value) =>
    email(
      value,
      'البريد الإلكتروني للتواصل مطلوب',
      'صيغة البريد الإلكتروني للتواصل غير صحيحة',
    ),
  adminName: (value) =>
    required(value, 'اسم المسؤول مطلوب') ??
    maxLength(value, ORGANIZATION_NAME_MAX_LENGTH, 'اسم المسؤول يجب ألا يتجاوز 255 حرفًا'),
  adminEmail: (value) =>
    email(value, 'البريد الإلكتروني للمسؤول مطلوب', 'صيغة البريد الإلكتروني للمسؤول غير صحيحة'),
  password: (value) => {
    if (!value) {
      return 'كلمة المرور مطلوبة';
    }
    return PASSWORD_PATTERN.test(value) ? null : PASSWORD_REQUIREMENTS_MESSAGE;
  },
  confirmPassword: matchesField('password', 'كلمتا المرور غير متطابقتين'),
};
