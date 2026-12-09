// ESLint config (`npm run lint`). Kept dependency-free: rules and browser
// globals are listed here instead of installing @eslint/js and globals.
// `no-undef` alone would have caught the undeclared `clone` bug in bead-add-build.

const browserGlobals = Object.fromEntries(
  [
    'window',
    'document',
    'location',
    'localStorage',
    'console',
    'HTMLElement',
    'CustomEvent',
    'customElements',
    'URLSearchParams',
    'requestAnimationFrame',
    'setTimeout',
    'clearTimeout',
    'AbortController',
  ].map((name) => [name, 'readonly']),
);

const rules = {
  'no-undef': 'error',
  'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
  'no-redeclare': 'error',
  'no-dupe-keys': 'error',
  'no-unreachable': 'error',
  eqeqeq: 'error',
  'prefer-const': 'error',
  'no-var': 'error',
  'no-eval': 'error',
};

export default [
  // Tests and config files run in Node (page.evaluate callbacks run in the browser)
  {
    files: ['tests/**/*.js', '*.config.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...browserGlobals, process: 'readonly' },
    },
    rules,
  },
  {
    files: ['docs/**/*.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: browserGlobals,
    },
    rules,
  },
];
