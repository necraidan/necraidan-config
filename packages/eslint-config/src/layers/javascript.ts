import js from '@eslint/js';
import globals from 'globals';

import type { FlatConfigArray } from '../types.js';

/** Base JavaScript layer: ESLint recommended + a few opinionated correctness rules. */
export function javascript(): FlatConfigArray {
  return [
    js.configs.recommended,
    {
      languageOptions: {
        ecmaVersion: 2023,
        sourceType: 'module',
        globals: { ...globals.node },
      },
      rules: {
        'no-console': 'warn',
        'no-debugger': 'warn',
        'no-var': 'error',
        'prefer-const': 'error',
        eqeqeq: ['error', 'smart'],
        'object-shorthand': 'error',
        'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      },
    },
  ];
}
