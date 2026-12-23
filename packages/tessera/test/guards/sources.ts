import { readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export type Source = { readonly path: string; readonly text: string }

const SOURCE = resolve(import.meta.dirname, '../../src')
const TEXT_FILE = /\.(?:css|tsx?)$/

export const PATHS: readonly string[] = readdirSync(SOURCE, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => resolve(entry.parentPath, entry.name).slice(SOURCE.length + 1).replaceAll('\\', '/'))
  .toSorted()

export const SOURCES: readonly Source[] = PATHS.filter((path) => TEXT_FILE.test(path)).map((path) => ({ path, text: readFileSync(resolve(SOURCE, path), 'utf8') }))

export function findSources(pattern: RegExp): Source[] {
  return SOURCES.filter(({ path }) => pattern.test(path))
}

export function lineAt(text: string, index: number): number {
  return text.slice(0, index).split('\n').length
}
