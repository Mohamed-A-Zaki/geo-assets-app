import { useMutation } from '@tanstack/react-query';
import type { UseFormReturnType } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { ApiClientError } from '@/shared/api/http-client';
import { organizationsService } from '../api/organizations-service';
import type {
  RegisterOrganizationInput,
  RegistrationFormValues,
  RegistrationResult,
} from '../types/registration';

const FORM_FIELDS = new Set<keyof RegistrationFormValues>([
  'organizationName',
  'organizationEmail',
  'adminName',
  'adminEmail',
  'password',
]);

function isFormField(field: string): field is keyof RegistrationFormValues {
  return FORM_FIELDS.has(field as keyof RegistrationFormValues);
}

function generalErrorMessage(error: Error): string {
  if (error instanceof ApiClientError && error.message.trim()) {
    return error.message;
  }
  return 'تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مرة أخرى.';
}

/**
 * Registration mutation. API field errors are mapped onto the form inputs;
 * errors without a matching field are announced as a notification.
 */
export function useRegister(form: UseFormReturnType<RegistrationFormValues>) {
  return useMutation<RegistrationResult, Error, RegisterOrganizationInput>({
    mutationFn: organizationsService.register,
    onSuccess: () => {
      notifications.show({
        color: 'teal',
        title: 'تم التسجيل بنجاح',
        message: 'تم إنشاء المؤسسة وحساب المسؤول الأول.',
        role: 'status',
      });
    },
    onError: (error) => {
      if (error instanceof ApiClientError) {
        const entries = Object.entries(error.fieldErrors);
        if (entries.length > 0) {
          for (const [field, messages] of entries) {
            if (isFormField(field) && messages[0]) {
              form.setFieldError(field, messages[0]);
            }
          }
          return;
        }
      }

      notifications.show({
        color: 'red',
        title: 'تعذر التسجيل',
        message: generalErrorMessage(error),
        role: 'alert',
      });
    },
  });
}
