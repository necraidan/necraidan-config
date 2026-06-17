import tseslint from 'typescript-eslint';

import type { FlatConfig, FlatConfigArray } from '../types.js';

const TS_FILES = ['**/*.{ts,tsx,mts,cts}'];
const JS_FILES = ['**/*.{js,cjs,mjs,jsx}'];

/**
 * TypeScript layer built on typescript-eslint's presets.
 *
 * We spread the preset arrays directly (no `tseslint.config()` wrapper, which is
 * deprecated since typescript-eslint 8.42.0) and return a plain flat-config array.
 */
export function typescript(options: { typeChecked?: boolean } = {}): FlatConfigArray {
  const { typeChecked = true } = options;

  const presets = typeChecked
    ? [...tseslint.configs.recommendedTypeChecked, ...tseslint.configs.stylisticTypeChecked]
    : [...tseslint.configs.recommended, ...tseslint.configs.stylistic];

  const configs: FlatConfigArray = [
    ...(presets as FlatConfigArray),
    {
      files: TS_FILES,
      rules: {
        '@typescript-eslint/consistent-type-imports': [
          'error',
          { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
        ],
        '@typescript-eslint/no-unused-vars': [
          'error',
          { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
        // Handled by the core rule's TS-aware counterpart above.
        'no-unused-vars': 'off',
      },
    },
  ];

  if (typeChecked) {
    configs.push({
      files: TS_FILES,
      languageOptions: {
        parserOptions: {
          projectService: true,
        },
      },
    });
    // Plain JS files have no type information: disable type-aware rules there.
    configs.push({
      files: JS_FILES,
      ...(tseslint.configs.disableTypeChecked as FlatConfig),
    });
  }

  return configs;
}
