import type { Config } from 'jest';

/**
 * Jest configuration template optimized for Next.js/React projects using TypeScript and ESM.
 * 
 * Dependencies:
 * - jest
 * - ts-jest
 * - @types/jest
 * - jest-environment-jsdom
 * - identity-obj-proxy
 */
const config: Config = {
  // Use the standard ts-jest preset supporting ES Modules (ESM)
  preset: 'ts-jest/presets/default-esm',

  // Select jsdom for browser-like testing environment needed by React components
  testEnvironment: 'jest-environment-jsdom',

  // Treat TypeScript files as ES Modules
  extensionsToTreatAsEsm: ['.ts', '.tsx'],

  // Configure ts-jest to transpile files with ESM support
  transform: {
    '^.+\\.(t|j)sx?$': [
      'ts-jest',
      {
        useESM: true,
        tsconfig: 'tsconfig.json',
      },
    ],
  },

  // Module path and asset resolution mappings
  moduleNameMapper: {
    // Map Next.js style path aliases (@/components/Button -> src/components/Button)
    '^@/(.*)$': '<rootDir>/src/$1',

    // Mock CSS module and stylesheet imports using identity-obj-proxy
    '\\.module\\.(css|sass|scss)$': 'identity-obj-proxy',
    '\\.(css|sass|scss)$': 'identity-obj-proxy',

    // Mock static asset imports (images, svgs, fonts)
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.js',
  },

  // Setup files to run after environment is set up (e.g. importing @testing-library/jest-dom)
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  // Allowed file extensions
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],

  // Ignore node_modules during transpilation
  transformIgnorePatterns: [
    '/node_modules/',
  ],

  // Code coverage setup
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
};

export default config;
