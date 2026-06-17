import jsdocPlugin from 'eslint-plugin-jsdoc';

import type { FlatConfigArray } from '../types.js';

/** Opt-in layer enforcing JSDoc conventions (TypeScript-flavoured). */
export function jsdoc(): FlatConfigArray {
  return [jsdocPlugin.configs['flat/recommended-typescript-error']];
}
