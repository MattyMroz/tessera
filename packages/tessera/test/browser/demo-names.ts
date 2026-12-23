import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SOURCE = resolve(import.meta.dirname, '../../src')
const EXAMPLE = /^export function ([A-Z]\w*)/gm
const NOT_IN_ROW = /^\s*inRow: false,?$/m
const WITH_OPEN_LAYER = 'Extremes'
const LISTS: Readonly<Record<string, readonly string[]>> = {
  menu: ['Preview#Edit', 'Preview#View'],
  select: ['Preview#Language', 'Preview#Pages', 'Preview#Font'],
}

const FILES = readdirSync(SOURCE, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.demo.tsx'))

const EXAMPLES: ReadonlyMap<string, readonly string[]> = new Map(
  FILES.map((file) => [nameOfDemo(file), [...readFileSync(resolve(SOURCE, file), 'utf8').matchAll(EXAMPLE)].flatMap(([, example]) => example ?? [])]),
)

export const DEMO_NAMES: readonly string[] = [...EXAMPLES.keys()].toSorted()

export const ELEMENT_NAMES: readonly string[] = DEMO_NAMES.filter((name) => !name.includes('/'))

export function examplesOf(name: string): readonly string[] {
  return EXAMPLES.get(name) ?? []
}

export function standsInRow(name: string): boolean {
  const doc = resolve(SOURCE, 'components', name, `${name}.doc.ts`)
  return !(existsSync(doc) && NOT_IN_ROW.test(readFileSync(doc, 'utf8')))
}

export function pagesOf(name: string): string[] {
  const calm = examplesOf(name).filter((example) => example !== WITH_OPEN_LAYER)
  const addresses = [calm, examplesOf(name).filter((example) => example === WITH_OPEN_LAYER), ...(LISTS[name] ?? []).map((list) => [list])]
  return addresses.filter((examples) => examples.length > 0).map((examples) => examples.map((example) => `${name}/${example}`).join(','))
}

export function opensList(demo: string): boolean {
  return demo.includes('#')
}

export function nameOfDemo(file: string): string {
  return file
    .replaceAll('\\', '/')
    .replace(/^components\//, '')
    .replace(/\/[^/]+$/, '')
}
