import { defineConfig, globalIgnores } from 'eslint/config';
import andrewaylett from 'eslint-config-andrewaylett';

export default defineConfig([
    globalIgnores(['**/dist', '**/build']),
    { files: ['**/*.ts', '**/*.mjs'] },
    {
        languageOptions: {
            parserOptions: {
                projectService: {
                    allowDefaultProject: ['*.js', '*.mjs'],
                },
            },
        },
    },
    andrewaylett.configs.recommendedWithTypes,
]);
