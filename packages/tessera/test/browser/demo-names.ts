import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const SOURCE = resolve(import.meta.dirname, '../../src')
const EXAMPLE = /^export function ([A-Z]\w*)/gm

const FILES = readdirSync(SOURCE, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.demo.tsx'))

const EXAMPLES: ReadonlyMap<string, readonly string[]> = new Map(
  FILES.map((file) => [nameOfDemo(file), [...readFileSync(resolve(SOURCE, file), 'utf8').matchAll(EXAMPLE)].flatMap(([, example]) => example ?? [])]),
)

export const DEMO_NAMES: readonly string[] = [...EXAMPLES.keys()].toSorted()

export const ELEMENT_NAMES: readonly string[] = DEMO_NAMES.filter((name) => !name.includes('/'))

export function examplesOf(name: string): readonly string[] {
  return EXAMPLES.get(name) ?? []
}

export function nameOfDemo(file: string): string {
  return file
    .replaceAll('\\', '/')
    .replace(/^components\//, '')
    .replace(/\/[^/]+$/, '')
}
