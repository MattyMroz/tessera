import { resolve } from 'node:path'
import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import reactHooks from 'eslint-plugin-react-hooks'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import { tessera } from './packages/tessera/src/eslint/index.ts'
import { guard } from './packages/tessera/test/guards/rules/index.ts'

const ROOT = import.meta.dirname
const LONGEST_FILE = 200
const LONGEST_FUNCTION = 50

const CHECKS_OUTSIDE_VALUES = []

const NEEDS_DEFAULT_EXPORT = [
  '**/*.config.{js,ts}',
  'apps/demo/app/**/{layout,page,template,loading,error,global-error,not-found,default,sitemap,robots,manifest,icon}.{ts,tsx}',
  'packages/tessera/test/browser/short-reporter.ts',
]

const LANGUAGE = [
  { selector: 'TSEnumDeclaration', message: 'Write a tuple `as const` and derive the type from it.' },
  { selector: ':matches(VariableDeclarator, PropertyDefinition)[definite=true]', message: 'Give it a value or `| undefined` instead of `!`.' },
]

const COMPILED = [
  {
    selector: 'ObjectPattern > Property > AssignmentPattern',
    message: 'Write the default once, as `value ?? fallback`: React Compiler stops the build on a default inside destructuring.',
  },
]

const CLIENT_CODE = [
  {
    selector: 'Program:not(:has(> ExpressionStatement[directive="use client"])) > ExportNamedDeclaration > FunctionDeclaration[id.name=/^[A-Z]/]',
    message: "Start the file with 'use client': what React Compiler makes of a component cannot run on the server.",
  },
]

const LISTED_AXES = [
  {
    selector: 'TSTypeAliasDeclaration[id.name=/Own$/] TSUnionType > TSLiteralType ~ TSLiteralType',
    message: 'Keep the values of an axis in a list `as const` and take the type from it, so a page and a test read the same list.',
  },
]

const NAMED_EXPORTS = [
  {
    selector: ':matches(ExportDefaultDeclaration, ExportSpecifier[exported.name="default"])',
    message: 'Export it by name: only Next and configuration files need a default export.',
  },
]

const UNIT = String.raw`/\d(px|r?(em|ch|ex|cap|lh)|[sld]?v([whib]|min|max)|cq([whib]|min|max)|fr|m?s|deg|turn|%)(?![\w%])/`

const NO_LOOK = [
  {
    selector: ':matches(JSXAttribute[name.name=/^(class|className|style)$/], ObjectExpression > Property[key.name=/^(className|style)$/])',
    message: 'An element has no look of its own: give the block an axis or a place.',
  },
  {
    selector: `:matches(Literal[value=${UNIT}], TemplateElement[value.raw=${UNIT}])`,
    message: 'An element knows no number: take the value from a pillar.',
  },
]

const NO_DOM_LOOK = [
  {
    selector: 'MemberExpression[property.name=/^(className|classList|style)$/]',
    message: 'Leave the look to the block; what has to move by hand stands in <element>-drive.ts.',
  },
]

const banned = (...lists) => ({ 'no-restricted-syntax': ['error', ...lists.flat()] })

const breaksTheBuild = ['invariant', 'syntax', 'todo', 'unsupported-syntax', 'incompatible-library', 'exhaustive-deps']

const typeAware = [
  'await-thenable',
  'no-floating-promises',
  'no-misused-promises',
  'prefer-promise-reject-errors',
  'use-unknown-in-catch-callback-variable',
  'no-unsafe-argument',
  'no-unsafe-assignment',
  'no-unsafe-call',
  'no-unsafe-member-access',
  'no-unsafe-return',
]

const errors = (plugin, names) => Object.fromEntries(names.map((name) => [`${plugin}/${name}`, 'error']))

export default defineConfig([
  globalIgnores(['**/dist', '**/.next', '**/out', '**/node_modules', '**/test-results', '**/next-env.d.ts', '.worktrees', '.claude', 'tmp']),
  {
    name: 'tessera/every-file',
    files: ['**/*.{js,ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.strict, reactHooks.configs.flat.recommended],
    plugins: { guard },
    linterOptions: { noInlineConfig: true },
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      ...banned(LANGUAGE, NAMED_EXPORTS),
      ...errors('react-hooks', breaksTheBuild),
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports', disallowTypeAnnotations: false }],
      '@typescript-eslint/no-import-type-side-effects': 'error',
      'guard/no-comments': 'error',
      'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }],
      'max-lines': ['error', LONGEST_FILE],
      'max-lines-per-function': ['error', { max: LONGEST_FUNCTION, IIFEs: true }],
      'no-restricted-imports': [
        'error',
        { name: 'react', importNames: ['memo', 'useCallback', 'useMemo'], message: 'React Compiler remembers values; nothing does it by hand.' },
      ],
    },
  },
  {
    name: 'tessera/types',
    files: ['packages/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'],
    languageOptions: { parserOptions: { project: ['packages/*/tsconfig.json', 'apps/*/tsconfig.json'], tsconfigRootDir: ROOT } },
    rules: {
      ...errors('@typescript-eslint', typeAware),
      'guard/import-direction': ['error', { source: resolve(ROOT, 'packages/tessera/src') }],
    },
  },
  {
    name: 'tessera/compiled',
    files: ['packages/tessera/src/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'],
    ignores: ['**/*.{spec,test}.ts', 'packages/tessera/src/eslint/**'],
    rules: banned(LANGUAGE, NAMED_EXPORTS, COMPILED),
  },
  {
    name: 'tessera/blocks',
    files: ['packages/tessera/src/blocks/**/*.tsx'],
    ignores: ['**/*.demo.tsx'],
    rules: banned(LANGUAGE, NAMED_EXPORTS, COMPILED, CLIENT_CODE, LISTED_AXES),
  },
  {
    name: 'tessera/elements',
    files: ['packages/tessera/src/components/**/*.{ts,tsx}'],
    ignores: ['**/*.{demo,spec,test}.{ts,tsx}'],
    rules: banned(LANGUAGE, NAMED_EXPORTS, COMPILED, CLIENT_CODE, NO_LOOK, NO_DOM_LOOK),
  },
  {
    name: 'tessera/elements-that-touch-the-dom',
    files: ['packages/tessera/src/components/**/*-drive.ts'],
    rules: banned(LANGUAGE, NAMED_EXPORTS, COMPILED, NO_LOOK),
  },
  {
    name: 'tessera/apps',
    files: ['apps/**/*.{ts,tsx}', 'packages/tessera/src/components/**/*.demo.tsx'],
    extends: [tessera.configs.recommended],
  },
  { name: 'tessera/drawing-of-measures', files: ['apps/demo/site/measures/*.tsx'], rules: { 'tessera/no-own-look': 'off' } },
  { name: 'tessera/default-exports', files: NEEDS_DEFAULT_EXPORT, rules: banned(LANGUAGE) },
  ...CHECKS_OUTSIDE_VALUES.map((file) => ({
    name: `tessera/checks-outside-values/${file}`,
    files: [file],
    rules: { '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'as' }] },
  })),
])
