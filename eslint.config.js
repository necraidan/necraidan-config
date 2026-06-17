// The repo dogfoods its own published config (consumed from the built dist).
import { base } from '@necraidan/eslint-config';

export default base()
  .withVitest()
  .ignores(['**/dist/**'])
  .append({
    // Config files at the repo root are plain JS and may use console.
    files: ['*.config.js', '*.config.mjs'],
    rules: { 'no-console': 'off' },
  })
  .toConfig();
