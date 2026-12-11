import type { ApiError, ApiFieldError, ApiSuccess, PageMeta } from '@geo/shared-types';
import { apiBaseUrl, buildApiBaseUrl } from '@/shared/config';

export interface ApiClientErrorOptions {
  code: string;
  status: number;
  details?: ApiFieldError[];
}

export class ApiClientError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details: ApiFieldError[];

  constructor(message: string, options: ApiClientErrorOptions) {
    super(message);
    this.name = 'ApiClientError';
    this.code = options.code;
    this.status = options.status;
    this.details = options.details ?? [];
  }

  get fieldErrors(): Readonly<Record<string, string[]>> {
    const errors: Record<string, string[]> = {};
    for (const detail of this.details) {
      const messages = errors[detail.field] ?? [];
      messages.push(detail.message);
      errors[detail.field] = messages;
    }
    return errors;
  }
}

export interface ApiEnvelope<T> extends ApiSuccess<T> {
  meta?: PageMeta;
}

export interface HttpClientOptions {
  baseUrl?: string;
  fetcher?: typeof fetch;
}

export interface HttpClient {
  request: <T>(path: string, init?: RequestInit) => Promise<T>;
  requestEnvelope: <T>(path: string, init?: RequestInit) => Promise<ApiEnvelope<T>>;
  get: <T>(path: string, init?: RequestInit) => Promise<T>;
  post: <T>(path: string, body?: unknown, init?: RequestInit) => Promise<T>;
  patch: <T>(path: string, body?: unknown, init?: RequestInit) => Promise<T>;
}

const UNSAFE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isApiError(value: unknown): value is ApiError {
  if (!isRecord(value) || !isRecord(value.error)) {
    return false;
  }
  return (
    typeof value.error.code === 'string' &&
    typeof value.error.message === 'string' &&
    (value.error.details === undefined || Array.isArray(value.error.details))
  );
}

function isApiSuccess<T>(value: unknown): value is ApiSuccess<T> {
  return isRecord(value) && 'data' in value;
}

async function parsePayload(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) {
    return undefined;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

export function createHttpClient(options: HttpClientOptions = {}): HttpClient {
  const baseUrl =
    options.baseUrl !== undefined ? buildApiBaseUrl(options.baseUrl) : apiBaseUrl;
  const fetcher = options.fetcher ?? fetch;

  async function send<T>(
    path: string,
    init: RequestInit = {},
  ): Promise<ApiEnvelope<T> | undefined> {
    const method = (init.method ?? 'GET').toUpperCase();
    const headers = new Headers(init.headers);
    headers.set('Accept', 'application/json');
    if (UNSAFE_METHODS.has(method)) {
      headers.set('X-Requested-With', 'XMLHttpRequest');
    }
    if (
      init.body !== undefined &&
      init.body !== null &&
      !headers.has('Content-Type') &&
      !(init.body instanceof FormData)
    ) {
      headers.set('Content-Type', 'application/json');
    }

    const url = `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
    const response = await fetcher(url, { ...init, headers, credentials: 'include' });

    if (response.status === 204) {
      return undefined;
    }

    const payload = await parsePayload(response);

    if (!response.ok) {
      if (isApiError(payload)) {
        throw new ApiClientError(payload.error.message, {
          code: payload.error.code,
          status: response.status,
          details: payload.error.details,
        });
      }
      throw new ApiClientError(`Request failed with status ${response.status}`, {
        code: 'HTTP_ERROR',
        status: response.status,
      });
    }

    if (isApiError(payload)) {
      throw new ApiClientError(payload.error.message, {
        code: payload.error.code,
        status: response.status,
        details: payload.error.details,
      });
    }

    if (!isApiSuccess<T>(payload)) {
      throw new ApiClientError('The API response did not match the expected envelope', {
        code: 'INVALID_RESPONSE',
        status: response.status,
      });
    }

    return payload as ApiEnvelope<T>;
  }

  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const envelope = await send<T>(path, init);
    return envelope === undefined ? (undefined as T) : envelope.data;
  }

  return {
    request,
    requestEnvelope: async <T>(path: string, init?: RequestInit) => {
      const envelope = await send<T>(path, init);
      if (envelope === undefined) {
        throw new ApiClientError('The API response did not match the expected envelope', {
          code: 'INVALID_RESPONSE',
          status: 204,
        });
      }
      return envelope;
    },
    get: <T>(path: string, init?: RequestInit) => request<T>(path, { ...init, method: 'GET' }),
    post: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>(path, {
        ...init,
        method: 'POST',
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
    patch: <T>(path: string, body?: unknown, init?: RequestInit) =>
      request<T>(path, {
        ...init,
        method: 'PATCH',
        body: body === undefined ? undefined : JSON.stringify(body),
      }),
  };
}

export const http = createHttpClient();
