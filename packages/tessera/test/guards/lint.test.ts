import { resolve } from 'node:path'
import { ESLint } from 'eslint'
import tseslint from 'typescript-eslint'
import { describe, expect, test } from 'vitest'

const ROOT = resolve(import.meta.dirname, '../../../..')
const SOURCE = 'packages/tessera/src'
const BLOCK = `${SOURCE}/blocks/box/box.tsx`
const ELEMENT = `${SOURCE}/components/button/button.tsx`
const DRIVE = `${SOURCE}/components/splitter/splitter-drive.ts`
const DEMO = `${SOURCE}/components/button/button.demo.tsx`
const PAGE = 'apps/demo/app/page.tsx'
const HARNESS = 'packages/tessera/test/browser/open.ts'

const SYNTAX = 'no-restricted-syntax'
const SLOW = 30_000

const fast = new ESLint({ cwd: ROOT, overrideConfig: [{ files: ['**/*.{ts,tsx}'], ...tseslint.configs.disableTypeChecked }] })
const typed = new ESLint({
  cwd: ROOT,
  overrideConfig: [{ files: ['**/*.ts'], languageOptions: { parserOptions: { disallowAutomaticSingleRunInference: true } } }],
})

async function broken(eslint: ESLint, file: string, code: string): Promise<readonly (string | null)[]> {
  const [result] = await eslint.lintText(code, { filePath: resolve(ROOT, file) })
  return result?.messages.map(({ ruleId, message }) => ruleId ?? message) ?? []
}

function write(count: number): string {
  return Array.from({ length: count }, (_, index) => `  console.log(${index})`).join('\n')
}

describe('the language of the repository', () => {
  test.each([
    ['any', 'export const same = (value: any) => value', '@typescript-eslint/no-explicit-any'],
    ['a non-null assertion', 'export const read = (text?: string) => text!.length', '@typescript-eslint/no-non-null-assertion'],
    ['a promise of a later value', "let text!: string\nexport function read() {\n  text = 'solid'\n  return text\n}", SYNTAX],
    ['an enum', 'export enum Look { Solid }', SYNTAX],
    ['an interface', 'export interface Look { solid: string }', '@typescript-eslint/consistent-type-definitions'],
    ['a type assertion', 'export const read = (text: unknown) => text as string', '@typescript-eslint/consistent-type-assertions'],
    ['a default in a destructured parameter', "export const Box = ({ look = 'solid' }) => <b data-look={look} />", SYNTAX],
    ['a default in a helper inside a component', 'export const Box = ({ rows }: Props) => rows.map(({ id = 0 }) => <b key={id} />)', SYNTAX],
    ['a default in a destructured constant', "'use client'\nexport function Box(props: Props) {\n  const { look = 'solid' } = props\n  return <b data-look={look} />\n}", SYNTAX],
    ['a component without its client line', 'export function Box() {\n  return <b />\n}', SYNTAX],
    ['a default export', 'export default function Box() {\n  return null\n}', SYNTAX],
    ['a default export by another name', 'const Box = 1\nexport { Box as default }', SYNTAX],
    ['an axis with its values in the type', "type BoxOwn = { readonly side: 'start' | 'end' }\nexport type BoxProps = BoxOwn", SYNTAX],
    ['two empty lines', 'export const side = 4\n\n\nexport const top = 8', 'no-multiple-empty-lines'],
    ['a comment', 'export const side = 4 // px', 'guard/no-comments'],
    ['a value remembered by hand', "import { useMemo } from 'react'\nexport const useSide = (side: number) => useMemo(() => side + 1, [side])", 'no-restricted-imports'],
    ['a line that React Compiler cannot build', '\'use client\'\nexport function Box({ read }: Props) {\n  let side = 0\n  try {\n    side = read()\n  } finally {\n    side += 1\n  }\n  return <b data-side={side} />\n}', 'react-hooks/todo'],
    ['a type import that stays in the output', "import { type ReactNode } from 'react'\nexport type Box = ReactNode", '@typescript-eslint/no-import-type-side-effects'],
    ['a function of 51 lines', `export function count() {\n${write(49)}\n}`, 'max-lines-per-function'],
    ['a function of 51 lines called at once', `;(() => {\n${write(49)}\n})()`, 'max-lines-per-function'],
    ['a file of 201 lines', write(201).replaceAll('  ', ''), 'max-lines'],
  ])('%s is refused', async (_, code, rule) => {
    expect(await broken(fast, BLOCK, code)).toEqual([rule])
  })

  test('a directive cannot switch a rule off', async () => {
    const code = '/* eslint-disable */\nexport const same = (value: any) => value'
    expect(await broken(fast, BLOCK, code)).toContain('@typescript-eslint/no-explicit-any')
    expect(await broken(fast, BLOCK, code)).toContain('guard/no-comments')
  })

  test.each([
    ['a constant tuple and a type made from it', BLOCK, "export const LOOKS = ['solid', 'soft'] as const\nexport type Look = (typeof LOOKS)[number]"],
    ['a component with its client line', BLOCK, "'use client'\nexport function Box() {\n  return <b />\n}"],
    ['a function that is not a component', BLOCK, 'export function ring() {\n  return {}\n}'],
    ['a default after the parameter', BLOCK, "export const Box = ({ look }: { look?: string }) => <b data-look={look ?? 'solid'} />"],
    ['a default for a whole parameter', BLOCK, 'export const add = (one: number, two = 1) => one + two'],
    ['a function of 50 lines', BLOCK, `export function count() {\n${write(48)}\n}`],
    ['a default export of a page', PAGE, 'export default function StartPage() {\n  return null\n}'],
    ['a default export of a configuration', 'packages/tessera/vitest.config.ts', 'export default { test: {} }'],
    ['a default export of a reporter', 'packages/tessera/test/browser/short-reporter.ts', 'export default class Short {\n  passed = 0\n}'],
  ])('%s is allowed', async (_, file, code) => {
    expect(await broken(fast, file, code)).toEqual([])
  })
})

describe('an element', () => {
  test.each([
    ['class', ELEMENT, 'export const Button = () => <b className="solid" />'],
    ['style', ELEMENT, 'export const Button = () => <b style={{ gap: 4 }} />'],
    ['style in a spread', ELEMENT, 'export const Button = () => <b {...{ style: { gap: 4 } }} />'],
    ['length', ELEMENT, "export const Button = () => <Box side='12px' />"],
    ['time in a template', ELEMENT, 'export const read = (name: string) => `${name} 240ms`'],
    ['length in a drive file', DRIVE, "export const START = '0.5rem'"],
    ['style written outside a drive file', ELEMENT, "export const hide = (row: HTMLElement) => row.style.removeProperty('translate')"],
    ['server side', ELEMENT, 'export function Button() {\n  return null\n}'],
  ])('has no %s of its own', async (_, file, code) => {
    expect(await broken(fast, file, code)).toEqual([SYNTAX])
  })

  test.each([
    ['takes both props out of a type', ELEMENT, "export type ButtonProps = Omit<{ style: string }, 'className' | 'style'>"],
    ['moves a thing in its drive file', DRIVE, "export const move = (row: HTMLElement, by: number) => row.style.setProperty('translate', `0 ${by}px`)"],
    ['speaks of a screen in its demo', DEMO, "export const TITLE = 'The page is only 1200px wide'"],
    ['gives a thing a name with a number', ELEMENT, "export const NAME = 'chapter-12-page'"],
  ])('%s', async (_, file, code) => {
    expect(await broken(fast, file, code)).toEqual([])
  })
})

describe('an app', () => {
  const PADDED = 'export const Page = () => <div className="flex gap-4 p-4" />'

  test.each([
    ['a class in the demo', 'apps/demo/site/frame.tsx', PADDED, 'tessera/no-own-look'],
    ['a class in an example of an element', DEMO, PADDED, 'tessera/no-own-look'],
    ['a style file of the demo', 'apps/demo/site/frame.tsx', "import '@/frame.css'", 'tessera/no-own-css'],
  ])('%s is refused', async (_, file, code, rule) => {
    expect(await broken(fast, file, code)).toEqual([rule])
  })

  test('the page of the demo shows elements and brings the styles of Tessera', async () => {
    const code = "import '@mattymroz/tessera/tessera.css'\nimport { Group } from '@mattymroz/tessera/group'\n\nexport const Page = () => <Group gap=\"near\" />"
    expect(await broken(fast, PAGE, code)).toEqual([])
  })
})

describe('promises and values from outside', { timeout: SLOW }, () => {
  test.each([
    ['a promise nobody waits for', 'export const save = () => {\n  fetch("/save")\n}', '@typescript-eslint/no-floating-promises'],
    ['a promise given to a listener', "addEventListener('blur', async () => {\n  await fetch('/save')\n})", '@typescript-eslint/no-misused-promises'],
    ['any from a parser', "export const saved: string = JSON.parse('1')", '@typescript-eslint/no-unsafe-assignment'],
    ['any from an error', "fetch('/save').catch((error) => console.log(String(error)))", '@typescript-eslint/use-unknown-in-catch-callback-variable'],
  ])('%s is refused', async (_, code, rule) => {
    expect(await broken(typed, HARNESS, code)).toContain(rule)
  })

  test('a promise with an owner and a checked value are allowed', async () => {
    const code = "export async function readSaved(): Promise<string> {\n  const saved: unknown = await (await fetch('/saved')).json()\n  return typeof saved === 'string' ? saved : ''\n}"
    expect(await broken(typed, HARNESS, code)).toEqual([])
  })
})
