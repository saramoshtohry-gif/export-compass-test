import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  {
    // RTL-safe layout (AGENTS.md): no physical left/right in styles.
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'Property[key.name=/^(margin|padding)(Left|Right)$|^(left|right)$/]',
          message:
            'Use logical properties (marginInlineStart, paddingInlineEnd, insetInlineStart) so Arabic works.',
        },
      ],
    },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'dist/**',
    'coverage/**',
    'prototype/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
