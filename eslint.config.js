import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactPlugin from 'eslint-plugin-react'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import reactRefreshPlugin from 'eslint-plugin-react-refresh'
import prettierConfig from 'eslint-config-prettier'
import globals from 'globals'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import { A11Y_STRICT_FILES } from './eslint.a11y-files.js'

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/build/**',
      '**/node_modules/**',
      '**/coverage/**',
      '**/.next/**',
      '**/.vercel/**',
      '**/public/**',
      '**/.claude/**',
      '**/.superpowers/**',
      'backend/uploads/**',
      // Sorties locales de xcodebuild (scripts/testflight.sh, build simulateur).
      'apps/apple/.build/**',
      'design-backup/**',
      'docs/**',
      'scripts/**',
    ],
  },

  // Base JS rules
  js.configs.recommended,

  // TypeScript (non-type-aware, fast)
  ...tseslint.configs.recommended,

  // Frontend React (src/**)
  {
    files: ['src/**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      'react-refresh': reactRefreshPlugin,
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...reactHooksPlugin.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/no-unescaped-entities': 'off',
      'react/display-name': 'off',
      'react/jsx-no-target-blank': 'error',
      'react-refresh/only-export-components': 'off',
      // react-hooks/* — en warn tant qu'il reste des occurrences héritées ; les règles
      // déjà respectées partout sont en error pour ne plus régresser.
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/set-state-in-render': 'error',
      'react-hooks/use-memo': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/static-components': 'warn',
      'react-hooks/component-hook-factories': 'error',
      'react-hooks/error-boundaries': 'error',
      'react-hooks/fbt': 'error',
      'react-hooks/gating': 'error',
      'react-hooks/globals': 'warn',
      'react-hooks/immutability': 'warn',
      'react-hooks/incompatible-library': 'error',
      'react-hooks/purity': 'warn',
      'react-hooks/unsupported-syntax': 'error',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-unused-expressions': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-namespace': 'error',
      '@typescript-eslint/no-require-imports': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-useless-escape': 'warn',
      'no-case-declarations': 'off',
      'no-prototype-builtins': 'off',
      'no-constant-binary-expression': 'error',
      'no-irregular-whitespace': 'warn',
      'prefer-const': 'error',
      // Dialogues natifs bannis : confirmDialog / alertDialog / promptDialog (audit UX-03).
      'no-alert': 'error',
    },
  },

  // Accessibilité (audit 2026-12-07, RGAA 4.1 / WCAG 2.2 AA) : règles principales de
  // jsx-a11y en ERREUR sur les fichiers déjà corrigés (liste dans eslint.a11y-files.js).
  // Pas d'activation globale en avertissement : le dépôt en compterait plusieurs centaines
  // et la CI plafonne les avertissements (--max-warnings). Ajouter chaque fichier corrigé
  // à la liste pour empêcher la régression.
  {
    files: A11Y_STRICT_FILES,
    plugins: { 'jsx-a11y': jsxA11y },
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'jsx-a11y/label-has-associated-control': ['error', { assert: 'either', depth: 3 }],
      'jsx-a11y/control-has-associated-label': [
        'error',
        {
          ignoreElements: ['audio', 'canvas', 'embed', 'input', 'textarea', 'tr', 'video', 'th', 'td', 'option'],
          ignoreRoles: [
            'grid',
            'listbox',
            'menu',
            'menubar',
            'radiogroup',
            'row',
            'tablist',
            'toolbar',
            'tree',
            'treegrid',
          ],
          includeRoles: ['alert', 'dialog'],
          depth: 4,
        },
      ],
      // Autofocus volontaire dans les dialogues et champs de recherche : géré par Modal.
      'jsx-a11y/no-autofocus': 'off',
    },
  },

  // Backend (backend/src/** + backend/scripts/**)
  {
    files: ['backend/src/**/*.{ts,js}', 'backend/scripts/**/*.{ts,js}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-unused-expressions': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-namespace': 'error',
      '@typescript-eslint/no-require-imports': 'error',
      'no-empty': ['error', { allowEmptyCatch: true }],
      'no-useless-escape': 'warn',
      'no-case-declarations': 'off',
      'no-constant-binary-expression': 'error',
      'no-irregular-whitespace': 'warn',
      'prefer-const': 'error',
    },
  },

  // Test files — more lenient
  {
    files: ['**/*.test.{ts,tsx,js,jsx}', '**/__tests__/**', '**/test/**'],
    languageOptions: {
      globals: { ...globals.node, ...globals.jest, ...globals.vitest },
    },
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },

  // Vite/Node config files
  {
    files: ['*.config.{js,ts,mjs}', 'vite.config.ts', 'vitest.config.ts'],
    languageOptions: { globals: { ...globals.node } },
  },

  // Prettier compatibility — must be LAST to override formatting rules
  prettierConfig,
)
