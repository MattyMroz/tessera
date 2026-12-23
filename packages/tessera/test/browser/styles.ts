import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const IMPORT = /@import\s+(?:url\()?['"]([^'"]+)['"]\)?\s*;/g
const ASSET = /url\((['"]?)(?!data:|https?:|#)([^)'"]+)\1\)/g

export const ASSET_ROUTE = '/asset/'

function fileOfImport(path: string, folder: string): string {
  return path.startsWith('.') ? resolve(folder, path) : Bun.resolveSync(path, folder)
}

export function readStyles(file: string): string {
  const folder = dirname(file)
  return readFileSync(file, 'utf8')
    .replace(ASSET, (_, _quote: string, path: string) => `url('${ASSET_ROUTE}${resolve(folder, path).replaceAll('\\', '/')}')`)
    .replace(IMPORT, (_, path: string) => readStyles(fileOfImport(path, folder)))
}
