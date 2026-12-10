import { DirectionProvider, MantineProvider } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { theme } from '@geo/design-system';
import { ApiClientError } from '@/shared/api/http-client';
import { organizationsService } from '../api/organizations-service';
import { RegisterPage } from './register-page';

vi.mock('../api/organizations-service', () => ({
  organizationsService: {
    register: vi.fn(),
  },
}));

const registerMock = vi.mocked(organizationsService.register);

function renderPage() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });

  return render(
    <DirectionProvider initialDirection="rtl">
      <MantineProvider theme={theme}>
        <QueryClientProvider client={queryClient}>
          <MemoryRouter initialEntries={['/register']}>
            <RegisterPage />
          </MemoryRouter>
        </QueryClientProvider>
      </MantineProvider>
    </DirectionProvider>,
  );
}

function field(label: RegExp) {
  return screen.getByLabelText(label);
}

async function fillValidForm(overrides: { password?: string; confirmPassword?: string } = {}) {
  const user = userEvent.setup();
  await user.type(field(/^اسم المؤسسة/), 'مؤسسة الاختبار');
  await user.type(field(/^البريد الإلكتروني للتواصل/), 'contact@example.com');
  await user.type(field(/^اسم المسؤول/), 'مدير الاختبار');
  await user.type(field(/^البريد الإلكتروني للمسؤول/), 'admin@example.com');
  await user.type(field(/^كلمة المرور/), overrides.password ?? 'Abcdef1!');
  await user.type(
    field(/^تأكيد كلمة المرور/),
    overrides.confirmPassword ?? overrides.password ?? 'Abcdef1!',
  );
  return user;
}

describe('RegisterPage', () => {
  beforeEach(() => {
    registerMock.mockReset();
  });

  it('shows all registration fields', () => {
    renderPage();

    expect(field(/^اسم المؤسسة/)).toBeInTheDocument();
    expect(field(/^البريد الإلكتروني للتواصل/)).toBeInTheDocument();
    expect(field(/^اسم المسؤول/)).toBeInTheDocument();
    expect(field(/^البريد الإلكتروني للمسؤول/)).toBeInTheDocument();
    expect(field(/^كلمة المرور/)).toBeInTheDocument();
    expect(field(/^تأكيد كلمة المرور/)).toBeInTheDocument();
  });

  it('shows an inline error and does not send a weak password', async () => {
    renderPage();
    const user = await fillValidForm({ password: 'Abc1!', confirmPassword: 'Abc1!' });

    await user.click(screen.getByRole('button', { name: 'تسجيل المؤسسة' }));

    expect(await screen.findByText(/كلمة المرور يجب أن تكون 8 أحرف/)).toBeInTheDocument();
    expect(registerMock).not.toHaveBeenCalled();
  }, 15_000);

  it('shows a mismatch error and does not send the request', async () => {
    renderPage();
    const user = await fillValidForm({ password: 'Abcdef1!', confirmPassword: 'Abcdef2!' });

    await user.click(screen.getByRole('button', { name: 'تسجيل المؤسسة' }));

    expect(await screen.findByText('كلمتا المرور غير متطابقتين')).toBeInTheDocument();
    expect(registerMock).not.toHaveBeenCalled();
  });

  it('maps a duplicate admin email error onto the email field and keeps the values', async () => {
    registerMock.mockRejectedValueOnce(
      new ApiClientError('تعذر إكمال التسجيل', {
        code: 'REGISTRATION_CONFLICT',
        status: 409,
        details: [
          {
            field: 'adminEmail',
            message: 'البريد الإلكتروني للمسؤول مستخدم بالفعل',
          },
        ],
      }),
    );
    renderPage();
    const user = await fillValidForm();

    await user.click(screen.getByRole('button', { name: 'تسجيل المؤسسة' }));

    expect(
      await screen.findByText('البريد الإلكتروني للمسؤول مستخدم بالفعل'),
    ).toBeInTheDocument();
    expect(field(/^البريد الإلكتروني للمسؤول/)).toHaveValue('admin@example.com');
    expect(registerMock).toHaveBeenCalledTimes(1);
  });

  it('shows the success notification and the login link after registration', async () => {
    registerMock.mockResolvedValueOnce({
      organization: {
        id: 'organization-1',
        name: 'مؤسسة الاختبار',
        contactEmail: 'contact@example.com',
      },
      admin: {
        id: 'user-1',
        email: 'admin@example.com',
        role: 'ORGANIZATION_ADMIN',
        organizationId: 'organization-1',
      },
    });
    const showSpy = vi.spyOn(notifications, 'show');
    renderPage();
    const user = await fillValidForm();

    await user.click(screen.getByRole('button', { name: 'تسجيل المؤسسة' }));

    expect(
      await screen.findByRole('link', { name: 'الانتقال إلى تسجيل الدخول' }),
    ).toBeInTheDocument();
    expect(showSpy).toHaveBeenCalledWith(
      expect.objectContaining({ color: 'teal', title: 'تم التسجيل بنجاح', role: 'status' }),
    );
    expect(registerMock.mock.calls[0]?.[0]).toEqual({
      organizationName: 'مؤسسة الاختبار',
      organizationEmail: 'contact@example.com',
      adminName: 'مدير الاختبار',
      adminEmail: 'admin@example.com',
      password: 'Abcdef1!',
    });
    showSpy.mockRestore();
  });
});
