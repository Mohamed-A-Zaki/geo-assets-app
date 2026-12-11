import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/**
 * Marks a route as reachable without an access cookie.
 *
 * It lives under `common` so shared routes like health can use it without
 * depending on a feature module.
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
