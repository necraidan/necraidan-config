import type { Linter } from 'eslint';

/** A single ESLint flat-config object. */
export type FlatConfig = Linter.Config;

/** An ordered array of ESLint flat-config objects (what `eslint.config.js` exports). */
export type FlatConfigArray = FlatConfig[];

export interface BaseOptions {
  /**
   * Enable type-aware (type-checked) lint rules.
   *
   * When `true` (default), the TypeScript layer uses typescript-eslint's
   * type-checked presets and turns on `projectService`, which requires a
   * resolvable `tsconfig.json`. Set to `false` for quick or throwaway setups
   * that have no TypeScript project.
   *
   * @default true
   */
  typeChecked?: boolean;
}
