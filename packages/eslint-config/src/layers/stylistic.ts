import type { FlatConfigArray } from '../types.js';

/**
 * Opinionated, non-formatting style rules.
 *
 * Pure formatting is intentionally left to Prettier — these are readability rules
 * that change code structure, not whitespace.
 */
export function stylistic(): FlatConfigArray {
  return [
    {
      rules: {
        'no-else-return': ['error', { allowElseIf: false }],
        'no-lonely-if': 'error',
        'prefer-template': 'error',
        'prefer-arrow-callback': 'error',
      },
    },
  ];
}
