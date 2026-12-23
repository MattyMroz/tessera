import type { ESLint } from 'eslint'
import { importDirection } from './import-direction.ts'
import { noComments } from './no-comments.ts'

export const guard: ESLint.Plugin = {
  meta: { name: 'tessera-guard' },
  rules: { 'import-direction': importDirection, 'no-comments': noComments },
}
