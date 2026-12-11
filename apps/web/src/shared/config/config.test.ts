import { afterEach, describe, expect, it, vi } from 'vitest';

const ENV_KEY = 'VITE_API_URL';

describe('shared/config', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('defaults the origin and versioned base when VITE_API_URL is unset', async () => {
    vi.stubEnv(ENV_KEY, '');
    vi.resetModules();

    const config = await import('./index');

    expect(config.apiOrigin).toBe('http://localhost:3000');
    expect(config.apiBaseUrl).toBe('http://localhost:3000/api/v1');
    expect(config.apiUrl('/assets')).toBe('http://localhost:3000/api/v1/assets');
  });

  it('reads the origin from VITE_API_URL and appends a single version segment', async () => {
    vi.stubEnv(ENV_KEY, 'http://localhost:4000');
    vi.resetModules();

    const config = await import('./index');

    expect(config.apiOrigin).toBe('http://localhost:4000');
    expect(config.apiBaseUrl).toBe('http://localhost:4000/api/v1');
  });

  it('strips trailing slashes so the versioned base has no double slash', async () => {
    vi.stubEnv(ENV_KEY, 'http://localhost:3000/');
    vi.resetModules();

    const config = await import('./index');

    expect(config.apiBaseUrl).toBe('http://localhost:3000/api/v1');
    expect(config.apiUrl('/assets')).toBe('http://localhost:3000/api/v1/assets');
    expect(config.apiUrl('assets')).toBe('http://localhost:3000/api/v1/assets');
  });
});
