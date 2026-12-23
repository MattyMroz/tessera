import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const SOURCE = resolve(import.meta.dirname, '../../src')

export const DEMO_NAMES: readonly string[] = readdirSync(SOURCE, { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.demo.tsx'))
  .map(nameOfDemo)
  .toSorted()

export const ELEMENT_NAMES: readonly string[] = DEMO_NAMES.filter((name) => !name.includes('/'))

export function nameOfDemo(file: string): string {
  return file
    .replaceAll('\\', '/')
    .replace(/^components\//, '')
    .replace(/\/[^/]+$/, '')
}
