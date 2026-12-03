import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import importSort from 'eslint-plugin-simple-import-sort';

export default tseslint.config(
    { ignores: ['build/**', 'public/data/**', 'public/post/**'] },
    { files: ['craco.config.ts'], languageOptions: { globals: globals.node } },
    // Webpack replaces process.env.__POSTS__ / __POST_HASHES__ at build time in these views.
    {
        files: ['src/views/{Home,Archive,Post}/index.tsx'],
        languageOptions: { globals: { process: 'readonly' } }
    },
    {
        extends: [js.configs.recommended, ...tseslint.configs.recommended],
        files: ['**/*.{ts,tsx}'],
        languageOptions: {
            ecmaVersion: 2020,
            globals: { ...globals.browser, NodeJS: true }
        },
        plugins: {
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            'simple-import-sort': importSort
        },
        rules: {
            ...reactHooks.configs.recommended.rules,
            'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
            'no-unused-vars': 'off',
            'simple-import-sort/imports': 'error',
            'simple-import-sort/exports': 'error',
            '@typescript-eslint/no-non-null-assertion': 'off',
            'no-empty': 'error',
            'no-undef': 'error',
            'block-scoped-var': 'error',
            eqeqeq: 'error',
            'no-else-return': 'error',
            'linebreak-style': ['error', 'unix'],
            'no-console': 'warn',
            'no-fallthrough': 'error',
            'no-octal': 'error',
            semi: ['error', 'always'],
            quotes: ['error', 'single', { avoidEscape: true }],
            'comma-dangle': ['error', 'never'],
            curly: 'error'
        }
    }
);
