import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from 'vitest'
import { ruleTester } from '../../test/guards/rule-tester.ts'
import { INPUT_TYPES, ROLES, TAGS } from './html-words.ts'
import { noRebuiltElements } from './no-rebuilt-elements.ts'

const BUILT = ['button', 'checkbox', 'heading', 'input', 'slider', 'tabs'].map((name) => ({ name, isControl: true }))
const rebuilt = (written: string, element: string) => [{ messageId: 'rebuilt', data: { written, element } }]

ruleTester.run('no-rebuilt-elements', noRebuiltElements(BUILT), {
  valid: [
    '<Button onClick={save}>Save</Button>',
    '<main><section aria-label="Pages"><ul><li>One</li></ul></section></main>',
    '<input type="hidden" name="id" value="1" />',
    '<table />',
    '<div role="group" />',
    '<Menu.button />',
  ],
  invalid: [
    { code: '<button type="button">Save</button>', errors: rebuilt('<button>', 'button') },
    { code: '<h1>Library</h1>', errors: rebuilt('<h1>', 'heading') },
    { code: '<input />', errors: rebuilt('<input>', 'input') },
    { code: '<input type="email" />', errors: rebuilt('<input>', 'input') },
    { code: '<input type="range" />', errors: rebuilt('<input>', 'slider') },
    { code: '<input type={`checkbox`} />', errors: rebuilt('<input>', 'checkbox') },
    { code: '<div role="button" tabIndex={0} />', errors: rebuilt('<div role="button">', 'button') },
    { code: '<ul role={"tablist"} />', errors: rebuilt('<ul role="tablist">', 'tabs') },
  ],
})

test('every word of HTML leads to an element that the specification lists', () => {
  const specification = readFileSync(resolve(import.meta.dirname, '../../../../docs/specification.md'), 'utf8')
  const [, elements] = /\n# Elementy\n([\s\S]*?)\n# /.exec(specification) ?? []
  const isListed = (name: string): boolean => {
    const title = name.replaceAll('-', ' ').replace(/^./, (letter) => letter.toUpperCase())
    return new RegExp(`(?:^- |\\. |\\] )(?:\\*\\*)?${title}(?:\\*\\*)?(?: \\([^)]*\\))?:`, 'm').test(elements ?? '')
  }
  const named = [TAGS, INPUT_TYPES, ROLES].flatMap((words) => Object.values(words).filter((name) => name !== undefined))
  expect(isListed('unknown-thing')).toBe(false)
  expect(named.filter((name) => !isListed(name))).toEqual([])
})
