import vitestPlugin from '@vitest/eslint-plugin';

import type { FlatConfigArray } from '../types.js';

const DEFAULT_TEST_FILES = ['**/*.{test,spec}.{ts,tsx,mts,cts,js,jsx,mjs,cjs}'];

/** Opt-in layer enabling Vitest rules and globals on test files. */
export function vitest(files: readonly string[] = DEFAULT_TEST_FILES): FlatConfigArray {
  return [
    {
      files: [...files],
      plugins: { vitest: vitestPlugin },
      languageOptions: {
        globals: { ...vitestPlugin.environments.env.globals },
      },
      rules: {
        ...vitestPlugin.configs.recommended.rules,
      },
    },
  ];
}
