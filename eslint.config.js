import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'

const LONGEST_FILE = 200
const LONGEST_FUNCTION = 50

export default defineConfig([
  globalIgnores(['**/dist', '**/.next', '**/out', '**/node_modules', '**/test-results', '.worktrees', '.claude', 'tmp']),
  {
    name: 'tessera/every-file',
    files: ['**/*.{js,ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.strict, reactHooks.configs.flat.recommended],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      'max-lines': ['error', LONGEST_FILE],
      'max-lines-per-function': ['error', LONGEST_FUNCTION],
      'no-restricted-syntax': [
        'error',
        { selector: 'TSEnumDeclaration', message: 'Write a tuple `as const` and derive the type from it.' },
        { selector: 'TSNonNullExpression', message: 'Check the value instead of asserting it.' },
      ],
    },
  },
])
