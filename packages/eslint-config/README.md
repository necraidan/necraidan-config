# @necraidan/eslint-config

Base ESLint 10 **flat-config**, générique TS/JS, exposée via un builder composable.

```sh
npm i -D @necraidan/eslint-config eslint
```

```js
// eslint.config.js
import { base } from '@necraidan/eslint-config';

export default base().toConfig();
```

## API

| Appel                          | Effet                                                      |
| ------------------------------ | ---------------------------------------------------------- |
| `base()`                       | Base JS + TS (type-aware) + style + désactivation Prettier |
| `base({ typeChecked: false })` | Sans règles type-aware (pas de `tsconfig` requis)          |
| `.withVitest(files?)`          | Layer opt-in Vitest (règles + globals sur les tests)       |
| `.withJsdoc()`                 | Layer opt-in JSDoc                                         |
| `.ignores(globs)`              | Étend les globs ignorés                                    |
| `.append(...configs)`          | Fusionne des blocs flat-config arbitraires                 |
| `.toConfig()`                  | Renvoie le `Linter.Config[]` final (Prettier en dernier)   |

Le builder est itérable, donc spreadable :

```js
import { defineConfig } from 'eslint/config';
import { base } from '@necraidan/eslint-config';

export default defineConfig(...base(), { rules: { 'no-console': 'off' } });
```

## Dépendances

- `eslint >= 10` — **peer** (fourni par ton projet)
- `typescript >= 5.4` — **peer optionnel** (requis seulement pour les règles type-aware)
- Les plugins (`typescript-eslint`, `eslint-config-prettier`, `@vitest/eslint-plugin`,
  `eslint-plugin-jsdoc`, `globals`) sont des **dépendances** du package — rien d'autre à installer.

Pour le formatage, voir [`@necraidan/prettier-config`](../prettier-config).
