const DEFAULT_API_ORIGIN = 'http://localhost:3000';
const API_VERSION_PATH = '/api/v1';

function readEnvApiOrigin(): string | undefined {
  return typeof import.meta.env === 'object' ? import.meta.env.VITE_API_URL : undefined;
}

function stripTrailingSlashes(value: string): string {
  return value.replace(/\/+$/, '');
}

/**
 * Resolves the API origin from an explicit value, `VITE_API_URL`, or the
 * local default, always without a trailing slash.
 */
export function resolveApiOrigin(rawOrigin?: string): string {
  const candidate = rawOrigin !== undefined ? rawOrigin : readEnvApiOrigin();
  const origin = candidate?.trim();
  return stripTrailingSlashes(origin ? origin : DEFAULT_API_ORIGIN);
}

/** Builds the versioned API base (`<origin>/api/v1`) for the given origin. */
export function buildApiBaseUrl(rawOrigin?: string): string {
  return `${resolveApiOrigin(rawOrigin)}${API_VERSION_PATH}`;
}

/** Resolved API origin (no trailing slash), defaulting to localhost. */
export const apiOrigin = resolveApiOrigin();

/** Versioned API base used by every REST call (`<origin>/api/v1`). */
export const apiBaseUrl = buildApiBaseUrl();

/** Joins a path onto the versioned API base without double slashes. */
export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${apiBaseUrl}${normalizedPath}`;
}
