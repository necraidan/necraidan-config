import eslintConfigPrettier from 'eslint-config-prettier';

import type { FlatConfigArray } from '../types.js';

/**
 * Turns off all ESLint rules that conflict with Prettier.
 *
 * MUST be placed last so it can override formatting rules enabled by earlier layers.
 */
export function prettier(): FlatConfigArray {
  return [eslintConfigPrettier];
}
