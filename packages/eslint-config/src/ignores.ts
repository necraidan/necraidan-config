import type { FlatConfigArray } from './types.js';

/** Globs ignored by the base config out of the box. */
export const DEFAULT_IGNORES: readonly string[] = [
  '**/dist/**',
  '**/build/**',
  '**/coverage/**',
  '**/node_modules/**',
  '**/*.min.js',
];

/** A flat-config global-ignores block. */
export function ignores(globs: readonly string[] = DEFAULT_IGNORES): FlatConfigArray {
  return [{ ignores: [...globs] }];
}
