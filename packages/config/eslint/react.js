// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import base from './index.js';

/** Flat config for browser/React packages. */
export default [
  ...base,
  reactHooks.configs.flat.recommended,
  {
    languageOptions: { globals: { ...globals.browser } },
  },
];
