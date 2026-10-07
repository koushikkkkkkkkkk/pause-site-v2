import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/**', 'node_modules/**', 'test-results/**', '*-audit/**', '.opencode/**', '.agents/**', '.agent/**'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js', 'api/**/*.js', '*.config.{js,mjs}', 'tests/**/*.mjs', 'scripts/**/*.mjs'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: { 'no-unused-vars': ['error', { argsIgnorePattern: '^_' }], 'no-constant-binary-expression': 'error' },
  },
];
