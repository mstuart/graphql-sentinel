import typescriptEslint from '@typescript-eslint/eslint-plugin';
import core from 'ultracite/eslint/core';

export default [
  ...core,
  {
    // This rule detects empty test files and should only run for tests.
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    ignores: ['**/*.test.*', '**/*.spec.*', '**/__tests__/**'],
    rules: {
      'sonarjs/no-empty-test-file': 'off',
    },
  },
  {
    rules: {
      // Preserve the project's existing style policy during the toolchain upgrade.
      'sonarjs/shorthand-property-grouping': 'off',
      'unicorn/no-top-level-side-effects': ['error', { checkUnknownCalls: false }],
      'unicorn/prefer-minimal-ternary': [
        'error',
        { checkComputedMemberAccess: false, checkVaryingBase: false },
      ],
      'unicorn/prefer-ternary': [
        'error',
        'always',
        { checkComputedMemberAccess: false, checkVaryingBase: false },
      ],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        project: false,
      },
    },
    rules: {
      ...typescriptEslint.configs['flat/disable-type-checked'].rules,
      'require-await': 'off',
    },
  },
  {
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      'unicorn/consistent-arrow-return-style': 'off',
    },
  },
  {
    files: [
      'src/index.ts',
      'src/plugins/index.ts',
      'src/proxy/index.ts',
      'src/scanner/index.ts',
      'stylelint.config.mjs',
    ],
    rules: {
      'unicorn/no-barrel-files': 'off',
    },
  },
  {
    ignores: ['package.json', 'tsconfig.json'],
  },
];
