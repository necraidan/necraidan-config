# @necraidan/prettier-config

Configuration Prettier 3 partagée, générique, sans plugin embarqué.

```sh
npm i -D @necraidan/prettier-config prettier
```

La façon la plus simple — champ `prettier` du `package.json` :

```jsonc
{ "prettier": "@necraidan/prettier-config" }
```

Ou via un fichier de config si tu dois étendre :

```js
// prettier.config.js
export { default } from '@necraidan/prettier-config';
```

```js
// prettier.config.js — avec ajout d'un plugin
import base from '@necraidan/prettier-config';

export default {
  ...base,
  plugins: [...(base.plugins ?? []), '@trivago/prettier-plugin-sort-imports'],
};
```

## Réglages

`printWidth: 100`, `singleQuote: true`, `trailingComma: 'all'`, `semi: true`,
`arrowParens: 'always'`, `endOfLine: 'lf'`, `tabWidth: 2`.

L'export par défaut **est** l'objet `Config` Prettier (également exporté nommé `base`).
