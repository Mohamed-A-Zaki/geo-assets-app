import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import tseslint from 'typescript-eslint';
import boundaries from 'eslint-plugin-boundaries';
import importPlugin from 'eslint-plugin-import';

const rootPath = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');

const boundariesElements = [
  // Capture names map positionally to the wildcards in the pattern; only `feature` is consumed by policies.
  { type: 'feature', pattern: '**/src/features/*/**', capture: ['root', 'feature', 'internal'] },
  { type: 'app', pattern: '**/src/app/**' },
  { type: 'shared', pattern: '**/src/shared/**' },
  { type: 'api-module', pattern: '**/src/modules/*/**', capture: ['module'] },
  { type: 'api-common', pattern: '**/src/common/**' },
  { type: 'api-config', pattern: '**/src/config/**' },
  { type: 'api-database', pattern: '**/src/database/**' },
  { type: 'design-system', pattern: '**/packages/design-system/**' },
  { type: 'shared-types', pattern: '**/packages/shared-types/**' },
  { type: 'config', pattern: '**/packages/config/**' },
];

const element = (type) => ({ element: { type } });
const elementTypes = (...types) => ({ element: { types } });

const app = element('app');
const feature = element('feature');
const featureWithCapture = { element: { type: 'feature', captured: { feature: '*' } } };
const shared = element('shared');
const designSystem = element('design-system');
const sharedTypes = element('shared-types');

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/build/**',
      '**/coverage/**',
      '**/node_modules/**',
      '**/.turbo/**',
      'SDD/**',
    ],
  },
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    plugins: {
      boundaries,
      import: importPlugin,
    },
    settings: {
      'boundaries/root-path': rootPath,
      'boundaries/elements': boundariesElements,
      'boundaries/ignore': ['**/*.d.ts'],
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: [resolve(rootPath, 'apps/web/tsconfig.json'), resolve(rootPath, 'apps/api/tsconfig.json')],
        },
        node: true,
      },
    },
    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'allow',
          policies: [
            { from: feature, disallow: { to: app } },
            {
              from: featureWithCapture,
              disallow: {
                to: {
                  element: {
                    type: 'feature',
                    captured: { feature: '!{{ from.element.captured.feature }}' },
                  },
                },
              },
            },
            { from: shared, disallow: { to: elementTypes('app', 'feature') } },
            { from: designSystem, disallow: { to: elementTypes('app', 'feature', 'shared') } },
            { from: sharedTypes, disallow: { to: elementTypes('app', 'feature', 'shared', 'design-system') } },
            { from: element('api-common'), disallow: { to: element('api-module') } },
            { from: element('api-common'), disallow: { to: element('api-database') } },
            { from: element('api-config'), disallow: { to: elementTypes('api-module', 'api-common', 'api-database') } },
            { from: element('api-database'), disallow: { to: element('api-module') } },
            { from: element('api-database'), disallow: { to: element('api-common') } },
          ],
        },
      ],
      'import/no-cycle': 'error',
    },
  },
);
