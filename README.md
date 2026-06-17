# necraidan-config

Monorepo de configuration partagée publiée sur npm sous le scope **`@necraidan`** :
ESLint + Prettier aujourd'hui, utilitaires TS/JS génériques plus tard.

## Packages

| Package                                                    | Rôle                                                       | État    |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ------- |
| [`@necraidan/eslint-config`](./packages/eslint-config)     | Base ESLint 10 flat-config **générique TS/JS**, composable | publié  |
| [`@necraidan/prettier-config`](./packages/prettier-config) | Config Prettier 3.8 partagée (objet `Config`)              | publié  |
| `@necraidan/utils`                                         | Utilitaires TS/JS génériques                               | à venir |

## Installation & usage

### ESLint

```sh
npm i -D @necraidan/eslint-config eslint
```

```js
// eslint.config.js
import { base } from '@necraidan/eslint-config';

export default base().toConfig();

// avec layers opt-in
// export default base().withVitest().withJsdoc().toConfig();

// sans règles type-aware (repo jetable, pas de tsconfig)
// export default base({ typeChecked: false }).toConfig();

// forme spread + override
// import { defineConfig } from 'eslint/config';
// export default defineConfig(...base(), { rules: { 'no-console': 'off' } });
```

### Prettier

```sh
npm i -D @necraidan/prettier-config prettier
```

```jsonc
// package.json — forme la plus simple
{ "prettier": "@necraidan/prettier-config" }
```

```js
// prettier.config.js — si tu dois étendre
import base from '@necraidan/prettier-config';
export default { ...base, plugins: [...(base.plugins ?? []), '...'] };
```

> `@necraidan/eslint-config` et `@necraidan/prettier-config` sont **découplés** :
> eslint-config inclut seulement `eslint-config-prettier` (désactive les règles de
> formatage). Les deux peuvent tourner ensemble sans conflit.

## Choix d'architecture (et pourquoi)

- **Monorepo npm workspaces** — une seule base de code, packages versionnés et
  publiés indépendamment ; ajout des utils plus tard sans nouveau repo.
- **Base ESLint générique** (pas de framework) exposée via un **builder composable**
  `base()` — les surcouches Angular/React viendront en layers opt-in, sans toucher
  le cœur. Layers = `Linter.Config[]` typés `satisfies` (on évite `tseslint.config()`,
  déprécié depuis typescript-eslint 8.42.0, et l'incompat de types de `defineConfig()`).
- **Prettier dans un package séparé** — les consommateurs prettier-only évitent tout
  l'arbre de peer-deps d'ESLint, et le champ `"prettier": "@necraidan/prettier-config"`
  marche directement (l'export par défaut **est** l'objet `Config`).
- **Convention de dépendances flat-config** — les plugins sont en `dependencies`, seul
  `eslint` est en `peerDependency` (`>=10`). C'est la recommandation officielle ESLint
  pour les configs partagées (l'inverse de l'ancienne règle eslintrc).
- **ESM-only, compilé par `tsc`** — `"type": "module"`, on publie le `dist` (JS + `.d.ts`),
  jamais le `.ts` brut. Pas de bundler : bundler des plugins dans une config partagée
  casse leur résolution.
- **Releases via Changesets + GitHub Actions** — versioning indépendant par package,
  PR de version automatique, publish sur npm au merge.
- **Publication sur npm public** sous `@necraidan`, avec **provenance** via npm Trusted
  Publishing (OIDC). Le tout premier publish de chaque package est manuel (un Trusted
  Publisher ne peut pas être configuré tant que le package n'existe pas).

## Développement

Ce repo **dogfoode sa propre config** (il se lint et se formate avec ses packages).

```sh
npm ci
npm run build       # tsc, tous les workspaces
npm run lint        # ESLint sur le repo lui-même
npm run typecheck
npm run format      # Prettier --write
```

### Publier une nouvelle version

```sh
npx changeset       # décrire le changement + bump (patch/minor/major)
git commit && git push
# → un robot ouvre la PR « Version Packages » ; son merge publie sur npm
```

## Licence

MIT
