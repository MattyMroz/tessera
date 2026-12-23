import { readSheet } from './css'
import type { Source } from './sources'

export type Mark = {
  readonly block: string
  readonly attribute: string
  readonly value: string | undefined
}

export type Words = { readonly attributes: ReadonlySet<string>; readonly blocks: ReadonlySet<string> }

type Selector = { readonly line: number; readonly text: string }

export const MECHANISM: ReadonlySet<string> = new Set(['data-block', 'data-slot', 'data-place', 'data-ground'])

export const STATES: ReadonlySet<string> = new Set([
  'aria-pressed',
  'aria-checked',
  'aria-selected',
  'aria-current',
  'aria-haspopup',
  'aria-expanded',
  'aria-disabled',
  'data-chosen',
  'data-open',
  'data-disabled',
  'data-pressing',
  'data-lit',
  'data-highlighted',
  'data-held',
  'data-starting-style',
  'data-ending-style',
])

const ATTRIBUTE = /\[\s*([\w-]+)\s*(?:[~|^$*]?=\s*(?:"([^"]*)"|'([^']*)'|([\w-]+))\s*[is]?\s*)?\]/g
const OWNER = /\[data-block=['"]?([\w-]+)['"]?\]/
const NOT_A_NAME = /:(?:nth-[\w-]+|dir|lang)\([^)]*\)|::?[\w-]+/g
const NAME = /[.#][\w-]+|(?<![\w-])[a-z][\w-]*/gi
const GLYPH = 'svg'

export function readMarks(source: Source): Mark[] {
  const own = source.path.split('/')[1] ?? ''
  return readSelectors(source).flatMap(({ text }) =>
    splitCompounds(text).flatMap((compound) => {
      const block = OWNER.exec(compound)?.[1] ?? own
      return readAttributes(compound).map((mark) => ({ block, ...mark }))
    }),
  )
}

export function findForeignSelectors(source: Source, words: Words): string[] {
  return readSelectors(source).flatMap(({ line, text }) => {
    const marks = readAttributes(text)
    const names = text.replace(ATTRIBUTE, ' ').replace(NOT_A_NAME, ' ').match(NAME) ?? []
    const problems = [
      ...(text.includes(':has(') ? [':has()'] : []),
      ...marks.filter(({ attribute }) => !words.attributes.has(attribute)).map(({ attribute }) => `the attribute ${attribute}`),
      ...marks.filter(({ attribute, value }) => attribute === 'data-block' && value !== undefined && !words.blocks.has(value)).map(({ value }) => `the block ${value}`),
      ...names.filter((name) => name !== GLYPH).map((name) => `the name ${name}`),
    ]
    return problems.map((problem) => `${source.path}:${line}: a selector has ${problem}`)
  })
}

function readSelectors(source: Source): Selector[] {
  return readSheet(source).preludes.filter(({ text, around }) => !text.startsWith('@') && !around.at(-1)?.startsWith('@keyframes'))
}

function readAttributes(text: string): Omit<Mark, 'block'>[] {
  return [...text.matchAll(ATTRIBUTE)].map(([, attribute = '', double, single, bare]) => ({ attribute, value: double ?? single ?? bare }))
}

function splitCompounds(selector: string): string[] {
  const compounds = ['']
  let depth = 0
  for (const character of selector) {
    if (character === '(' || character === '[') depth += 1
    if (character === ')' || character === ']') depth -= 1
    if (depth === 0 && /[\s>+~,]/.test(character)) compounds.push('')
    else compounds.push((compounds.pop() ?? '') + character)
  }
  return compounds.filter(Boolean)
}
