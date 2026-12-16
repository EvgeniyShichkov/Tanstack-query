import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import pluginQuery from '@tanstack/eslint-plugin-query';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            reactHooks.configs.flat.recommended,
            reactRefresh.configs.vite,
            eslintConfigPrettier,
        ],
        plugins: {
            'simple-import-sort': simpleImportSort,
        },
        languageOptions: {
            globals: globals.browser,
        },
        rules: {
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-empty-object-type': 'off',

            'simple-import-sort/exports': 'warn',
            'simple-import-sort/imports': [
                'warn',
                {
                    groups: [
                        // 1. React, Redux, TanStack, Router и остальные внешние пакеты
                        ['^react', '^@?redux', '^@tanstack', '^react-router', '^@?\\w'],
                        // 2. app (поддерживает и '@/app/...' и 'app/...')
                        ['^(@/)?app(/|$)'],
                        // 3. modules
                        ['^(@/)?modules(/|$)'],
                        // 4. core
                        ['^(@/)?core(/|$)'],
                        // 5. Относительные импорты (./ и ../), кроме стилей
                        [
                            '^\\.\\.(?!/?$)',
                            '^\\.\\./?$',
                            '^\\./(?=.*/)(?!/?$)',
                            '^\\.(?!/?$)',
                            '^\\./?$',
                        ],
                        // 6. styles (любые css/scss файлы, включая side-effect импорты)
                        ['^.+\\.s?css$'],
                    ],
                },
            ],
        },
    },
    ...pluginQuery.configs['flat/recommended'],
]);
