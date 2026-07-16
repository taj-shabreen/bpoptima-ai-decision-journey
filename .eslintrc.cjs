module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // Motion/easing/timing values are only allowed to live in src/lib/motion.ts —
    // enforced by convention + PR review for now; a custom lint rule banning
    // literal duration/ease values outside that file is a reasonable follow-up
    // once the component set exists.
  },
};
