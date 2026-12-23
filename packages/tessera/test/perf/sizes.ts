import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { minifySync } from 'rolldown/utils'
import { read } from '../../src/eslint/nodes'

const PACKAGE = resolve(import.meta.dirname, '../..')
const DIST = join(PACKAGE, 'dist')
const SOURCES = join(PACKAGE, 'src/components')
const BYTES = 1024

export function measureStyles(): number {
  return weigh(listFiles(DIST, '.css').map((file) => readFileSync(file, 'utf8')))
}

export function measureOwnCode(name: string): number {
  return weigh(listFiles(join(DIST, 'components', name), '.js').map((file) => minifySync(file, readFileSync(file, 'utf8')).code))
}

export function listElements(): readonly string[] {
  return existsSync(SOURCES) ? readdirSync(SOURCES).filter((name) => existsSync(join(SOURCES, name, `${name}.demo.tsx`))) : []
}

export async function readExcused(name: string): Promise<ReadonlySet<string>> {
  const file = join(SOURCES, name, `${name}.doc.ts`)
  if (!existsSync(file)) return new Set()
  const module: unknown = await import(file)
  const exceptions = read(module, 'doc', 'exceptions')
  const isLarge = Array.isArray(exceptions) && exceptions.some((one) => read(one, 'what') === 'size')
  return new Set(isLarge ? ['ownCode'] : [])
}

function listFiles(folder: string, ending: string): readonly string[] {
  return readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith(ending))
    .toSorted()
    .map((file) => join(folder, file))
}

function weigh(texts: readonly string[]): number {
  return gzipSync(texts.join('\n'), { level: 9 }).byteLength / BYTES
}
