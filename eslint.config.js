import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * ESLint configuration (flat config, ESLint v9)
 * Run with: npm run lint
 * Catches common mistakes such as undefined variables, unused imports
 * and incorrect use of React hooks.
 */
export default [
  { ignores: ['dist', 'node_modules', 'coverage'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    settings: { react: { version: 'detect' } },
    plugins: { react, 'react-hooks': reactHooks },
    rules: {
      ...js.configs.recommended.rules,
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules,
      ...reactHooks.configs.recommended.rules,
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off', // allow plain ' and " in JSX text
      'no-unused-vars': ['warn', { varsIgnorePattern: '^React$', args: 'none', caughtErrors: 'none' }]
    }
  },
  {
    // Test files use Vitest globals (describe, it, expect, vi)
    files: ['src/__tests__/**', 'src/setupTests.js'],
    languageOptions: { globals: { ...globals.vitest } }
  }
];
