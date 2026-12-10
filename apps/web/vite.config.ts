import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import mantineTheme from 'tailwind-preset-mantine/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    react(),
    mantineTheme({
      input: fileURLToPath(
        new URL('../../packages/design-system/src/theme.ts', import.meta.url),
      ),
    }),
    tailwindcss(),
  ],
  envDir: fileURLToPath(new URL('../..', import.meta.url)),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
});
