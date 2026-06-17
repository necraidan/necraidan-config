import { DEFAULT_IGNORES, ignores as ignoresLayer } from './ignores.js';
import { javascript } from './layers/javascript.js';
import { jsdoc } from './layers/jsdoc.js';
import { prettier } from './layers/prettier.js';
import { stylistic } from './layers/stylistic.js';
import { typescript } from './layers/typescript.js';
import { vitest } from './layers/vitest.js';

import type { BaseOptions, FlatConfig, FlatConfigArray } from './types.js';

/**
 * Composable builder for a generic TS/JS ESLint flat config.
 *
 * Layers are accumulated, and {@link ConfigBuilder.toConfig} always appends the
 * Prettier compatibility layer last. The instance is iterable, so it can be spread
 * directly: `defineConfig(...base())`.
 */
export class ConfigBuilder {
  readonly #layers: FlatConfigArray;
  readonly #ignores: string[];

  constructor(options: BaseOptions = {}) {
    const { typeChecked = true } = options;
    this.#ignores = [...DEFAULT_IGNORES];
    this.#layers = [...javascript(), ...typescript({ typeChecked }), ...stylistic()];
  }

  /** Append the opt-in Vitest layer (rules + globals on test files). */
  withVitest(files?: readonly string[]): this {
    this.#layers.push(...vitest(files));
    return this;
  }

  /** Append the opt-in JSDoc layer. */
  withJsdoc(): this {
    this.#layers.push(...jsdoc());
    return this;
  }

  /** Extend the global ignore globs. */
  ignores(globs: readonly string[]): this {
    this.#ignores.push(...globs);
    return this;
  }

  /** Escape hatch: merge arbitrary flat-config objects after the built-in layers. */
  append(...configs: FlatConfig[]): this {
    this.#layers.push(...configs);
    return this;
  }

  /** Materialize the final flat-config array (Prettier layer always last). */
  toConfig(): FlatConfigArray {
    return [...ignoresLayer(this.#ignores), ...this.#layers, ...prettier()];
  }

  [Symbol.iterator](): Iterator<FlatConfig> {
    return this.toConfig()[Symbol.iterator]();
  }
}

/** Entry point: create a composable config builder seeded with the generic base. */
export function base(options?: BaseOptions): ConfigBuilder {
  return new ConfigBuilder(options);
}
