import { v7 as uuidv7 } from 'uuid';

/** Application-generated UUID v7 primary keys (DB-002). */
export function generateUuidV7(): string {
  return uuidv7();
}
