/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** API origin (e.g. `http://localhost:3000`); the client appends `/api/v1`. */
  readonly VITE_API_URL?: string;
}
