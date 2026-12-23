import { readSheet } from './css'
import type { Source } from './sources'

export type Mark = {
  readonly block: string | undefined
  readonly attribute: string
  readonly value: string | undefined
}

export type Words = { readonly attributes: ReadonlySet<string>; readonly blocks: ReadonlySet<string> }

type Selector = { readonly line: number; readonly text: string }

const SLOT = 'data-slot'
const PART = 'data-part'
const PLACE = 'data-place'
const RING = 'data-ring'

export const MECHANISM: ReadonlySet<string> = new Set(['data-block', SLOT, PART, PLACE, 'data-ground', RING, 'data-fade', 'data-press', 'hidden'])

export const DIRECTION = 'dir'

export const CONTENTS: ReadonlySet<string> = new Set(['data-start', 'data-finish', 'data-square', 'data-typed', 'data-described', 'data-labelled', 'data-sideways'])

export const STATES: ReadonlySet<string> = new Set([
  'aria-pressed',
  'aria-checked',
  'aria-selected',
  'aria-current',
  'aria-haspopup',
  'aria-expanded',
  'aria-disabled',
  'aria-busy',
  'data-chosen',
  'data-open',
  'data-disabled',
  'data-pressing',
  'data-lit',
  'data-highlighted',
  'data-held',
  'data-flown',
  'data-covered',
  'data-flying',
  'data-scrolling',
  'data-hovering',
  'data-loading',
  'data-error',
  'data-starting-style',
  'data-ending-style',
])

const ATTRIBUTE = /\[\s*([\w-]+)\s*(?:[~|^$*]?=\s*(?:"([^"]*)"|'([^']*)'|([\w-]+))\s*[is]?\s*)?\]/g
const OWNER = /\[data-block=['"]?([\w-]+)['"]?\]/
const EITHER = ':is('
const NOT_A_NAME = /:(?:nth-[\w-]+|dir|lang)\([^)]*\)|::?[\w-]+/g
const NAME = /[.#][\w-]+|(?<![\w-])[a-z][\w-]*/gi
const GLYPH = 'svg'
const WRITTEN_PART = /data-part['"]?\s*[=:]\s*["']([\w-]+)["']/g

export function readMarks(source: Source): Mark[] {
  const own = source.path.split('/')[1] ?? ''
  const selectors = readSelectors(source).flatMap(({ text }) => splitAt(text, /,/).map((selector) => splitAt(selector.trim(), /[\s>+~]/)))
  return selectors.flatMap((compounds) => {
    let around: readonly string[] = [own]
    return compounds.flatMap((compound, index) => {
      const before = around
      const branches = readBranches(compound)
      const named = branches.flatMap((branch) => OWNER.exec(branch)?.[1] ?? [])
      around = named.length > 0 ? named : before
      return branches.flatMap((branch) => {
        const owner = OWNER.exec(branch)?.[1]
        return readAttributes(branch).flatMap(({ attribute, value }) => {
          const blocks = owner !== undefined ? [owner] : index === 0 || attribute === SLOT ? before : [undefined]
          return blocks.map((block) => ({ block, attribute: attribute === RING ? PLACE : attribute, value }))
        })
      })
    })
  })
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

export function findStrayParts(styles: readonly Source[], code: readonly Source[]): string[] {
  const ruled = new Set(styles.flatMap(readParts))
  const drawn = new Set(code.flatMap(({ path, text }) => [...text.matchAll(WRITTEN_PART)].map(([, part]) => `${path.split('/')[1]}.${part}`)))
  return [
    ...[...drawn].filter((part) => !ruled.has(part)).map((part) => `${part}: the block draws this part, but no stylesheet knows it`),
    ...[...ruled].filter((part) => !drawn.has(part)).map((part) => `${part}: a stylesheet knows this part, but the block does not draw it`),
  ]
}

function readParts(source: Source): string[] {
  const selectors = readSelectors(source).flatMap(({ text }) => splitAt(text, /,/).map((selector) => splitAt(selector.trim(), /[\s>+~]/)))
  return selectors.flatMap((compounds) => {
    let owner = source.path.split('/')[1] ?? ''
    return compounds.flatMap((compound) => {
      owner = OWNER.exec(compound)?.[1] ?? owner
      return readAttributes(compound).flatMap(({ attribute, value }) => (attribute === PART && value !== undefined ? [`${owner}.${value}`] : []))
    })
  })
}

export function listEndings(selector: string): string[] {
  return splitAt(selector, /,/).flatMap((one) => {
    const last = splitAt(one.trim(), /[\s>+~]/).at(-1) ?? ''
    return last.startsWith(EITHER) ? splitEither(last).flatMap(listEndings) : [last]
  })
}

function readBranches(compound: string): readonly string[] {
  return compound.startsWith(EITHER) && OWNER.test(compound) ? splitEither(compound) : [compound]
}

function splitEither(compound: string): readonly string[] {
  let depth = 1
  let end = EITHER.length
  while (depth > 0 && end < compound.length) {
    depth += compound[end] === '(' ? 1 : compound[end] === ')' ? -1 : 0
    end += 1
  }
  return splitAt(compound.slice(EITHER.length, end - 1), /,/).map((branch) => `${branch.trim()}${compound.slice(end)}`)
}

function readSelectors(source: Source): Selector[] {
  return readSheet(source).preludes.filter(({ text, around }) => !text.startsWith('@') && !around.at(-1)?.startsWith('@keyframes'))
}

function readAttributes(text: string): Omit<Mark, 'block'>[] {
  return [...text.matchAll(ATTRIBUTE)].map(([, attribute = '', double, single, bare]) => ({ attribute, value: double ?? single ?? bare }))
}

function splitAt(selector: string, mark: RegExp): string[] {
  const parts = ['']
  let depth = 0
  for (const character of selector) {
    if (character === '(' || character === '[') depth += 1
    if (character === ')' || character === ']') depth -= 1
    if (depth === 0 && mark.test(character)) parts.push('')
    else parts.push((parts.pop() ?? '') + character)
  }
  return parts.filter((part, index) => index === 0 || part !== '')
}
