import js from '@eslint/js';
import stencil from '@stencil/eslint-plugin';
import eslintConfigPrettier from 'eslint-config-prettier';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const stencilRules = {
  ...stencil.configs.base.overrides[0].rules,
  ...Object.fromEntries(
    Object.entries(stencil.configs.recommended.rules).filter(([ruleName]) =>
      ruleName.startsWith('stencil/'),
    ),
  ),
};

export default [
  {
    ignores: ['node_modules/**', 'www/**', 'dist/**', 'loader/**', '.stencil/**'],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['scripts/**/*.mjs', '*.mjs'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: {
      stencil,
    },
    languageOptions: {
      globals: {
        ...globals.browser,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      ...stencilRules,
      // Functional components and non-component files do not export Stencil classes.
      'stencil/single-export': 'off',
      // Use standard strict JSDoc where helpful without blocking lean feature files.
      'stencil/required-jsdoc': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
    },
  },
  {
    files: ['src/config/**/*.ts', 'src/**/*.schema.ts'],
    rules: {
      'stencil/ban-side-effects': 'off',
    },
  },
  {
    files: ['stencil.config.ts'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  eslintConfigPrettier,
];
