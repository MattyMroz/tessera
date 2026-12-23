import { ruleTester } from '../rule-tester.ts'
import { noComments } from './no-comments.ts'

const error = { messageId: 'comment' }

ruleTester.run('no-comments', noComments, {
  valid: ["'use client'\nexport const LINK = 'https://tessera.dev/*'", 'export const RULE = /\\/\\/.*/', '<Text>A // in a sentence</Text>'],
  invalid: [
    { code: 'export const SIDE = 4 // px', errors: [error] },
    { code: '/** The side of a cell. */\nexport const SIDE = 4', errors: [error] },
    { code: '<Group>{/* later */}</Group>', errors: [error] },
    { code: '// ── Types ──\ntype Side = number', errors: [error] },
    { code: '// eslint-disable-next-line no-var\nvar side = 4', errors: [error] },
    { code: '// @ts-expect-error\nconst side: string = 4', errors: [error] },
  ],
})
