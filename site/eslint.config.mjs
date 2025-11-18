import mantine from 'eslint-config-mantine'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'
import { FlatCompat } from "@eslint/eslintrc"
import { dirname } from "path";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const compat = new FlatCompat({
  baseDirectory: __dirname,
});
// @ts-check
export default defineConfig(
  ...tseslint.configs.recommended,
  ...mantine,
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  { ignores: ['**/*.{mjs,cjs,js,d.ts,d.mts}', '.next'] },
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: process.cwd(),
        project: ['./tsconfig.json'],
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'import/extensions': 'off',
      'jsx-quotes': ['warn', 'prefer-single'],
      quotes: [
        'error',
        'single',
        {
          avoidEscape: true,
          allowTemplateLiterals: true,
        },
      ],
      semi: ['error', 'never'],
      '@typescript-eslint/no-explicit-any': 'off',
    },
  }
);
