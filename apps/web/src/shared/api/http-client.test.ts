import { afterEach, describe, expect, it, vi } from 'vitest';
import { createHttpClient } from './http-client';

function createResponse(body: unknown, status = 200): Response {
  const text = body === undefined ? '' : JSON.stringify(body);
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => text,
  } as unknown as Response;
}

describe('createHttpClient', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('calls the versioned API base built from VITE_API_URL', async () => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000');
    vi.resetModules();

    const { createHttpClient } = await import('./http-client');
    const fetcher = vi.fn().mockResolvedValue(createResponse({ data: [] }));
    const client = createHttpClient({ fetcher });

    await client.get('/assets');

    expect(fetcher).toHaveBeenCalledWith(
      'http://localhost:3000/api/v1/assets',
      expect.anything(),
    );
  });

  it('lets an injected baseUrl override the environment with a single version segment', async () => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000');
    vi.resetModules();

    const { createHttpClient } = await import('./http-client');
    const fetcher = vi.fn().mockResolvedValue(createResponse({ data: {} }));
    const client = createHttpClient({ baseUrl: 'http://localhost:4000/', fetcher });

    await client.get('/assets');

    expect(fetcher).toHaveBeenCalledWith(
      'http://localhost:4000/api/v1/assets',
      expect.anything(),
    );
  });

  it('sends credentials on every request and the CSRF header on unsafe methods', async () => {
    const fetcher = vi.fn().mockResolvedValue(createResponse({ data: {} }));
    const client = createHttpClient({ baseUrl: 'http://localhost:3000', fetcher });

    await client.get('/auth/me');

    const getInit = fetcher.mock.calls[0]?.[1] as RequestInit;
    expect(getInit.credentials).toBe('include');
    expect(new Headers(getInit.headers).get('X-Requested-With')).toBeNull();

    for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) {
      await client.request('/assets', { method });
      const init = fetcher.mock.calls[fetcher.mock.calls.length - 1]?.[1] as RequestInit;
      expect(init.credentials).toBe('include');
      expect(new Headers(init.headers).get('X-Requested-With')).toBe('XMLHttpRequest');
    }
  });

  it('returns data and meta from a paginated envelope', async () => {
    const meta = { page: 1, limit: 20, total: 21, totalPages: 2 };
    const fetcher = vi.fn().mockResolvedValue(
      createResponse({ data: [{ id: 'account-1' }], meta }),
    );
    const client = createHttpClient({ baseUrl: 'http://localhost:3000', fetcher });

    const envelope = await client.requestEnvelope<Array<{ id: string }>>('/users?page=1&limit=20');

    expect(envelope.data).toEqual([{ id: 'account-1' }]);
    expect(envelope.meta).toEqual(meta);
  });

  it('keeps the ApiClientError envelope behavior unchanged', async () => {
    const { ApiClientError, createHttpClient } = await import('./http-client');
    const fetcher = vi.fn().mockResolvedValue(
      createResponse(
        {
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Bad input',
            details: [{ field: 'name', message: 'Required' }],
          },
        },
        422,
      ),
    );
    const client = createHttpClient({ baseUrl: 'http://localhost:3000', fetcher });

    const error = await client.get('/assets').catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiClientError);
    expect(error).toMatchObject({
      name: 'ApiClientError',
      code: 'VALIDATION_ERROR',
      status: 422,
      details: [{ field: 'name', message: 'Required' }],
    });
    expect((error as InstanceType<typeof ApiClientError>).fieldErrors).toEqual({
      name: ['Required'],
    });
  });
});
