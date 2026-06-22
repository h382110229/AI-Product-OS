import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import nextPlugin from '@next/eslint-plugin-next';

/**
 * Modern Flat ESLint Configuration Template for Next.js/React & TypeScript projects.
 * Compatible with ESLint 9+.
 * 
 * Dependencies:
 * - eslint
 * - @eslint/js
 * - typescript-eslint
 * - eslint-plugin-react
 * - eslint-plugin-react-hooks
 * - @next/eslint-plugin-next
 * 
 * @type {import('eslint').Linter.Config[]}
 */
export default [
  // Global ignore configuration (replaces old .eslintignore file)
  {
    ignores: [
      '**/node_modules/**',
      '**/.next/**',
      '**/out/**',
      '**/build/**',
      '**/dist/**',
      '**/coverage/**',
      '**/*.config.*'
    ]
  },
  
  // Standard ESLint recommended rules
  js.configs.recommended,

  // typescript-eslint rules (transpiles & type checks)
  ...tseslint.configs.recommended,

  // React & Next.js rules block
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    plugins: {
      'react': reactPlugin,
      'react-hooks': reactHooksPlugin,
      '@next/next': nextPlugin,
    },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        // Automatically detect the React version from package.json
        version: 'detect',
      },
    },
    rules: {
      // React rules (recommended configurations)
      ...reactPlugin.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off', // Next.js automatically imports JSX runtime
      'react/prop-types': 'off',         // Disable prop-types validation as TS handles this

      // React Hooks rules
      ...reactHooksPlugin.configs.recommended.rules,

      // Next.js recommended and core web vitals rules
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,

      // TypeScript development helper rules
      '@typescript-eslint/no-unused-vars': ['warn', { 
        'argsIgnorePattern': '^_',
        'varsIgnorePattern': '^_' 
      }],
      '@typescript-eslint/no-explicit-any': 'warn',
      
      // Common code quality rules
      'no-console': ['warn', { allow: ['warn', 'error', 'info'] }],
      'prefer-const': 'error',
      'no-var': 'error',
    },
  },
];
