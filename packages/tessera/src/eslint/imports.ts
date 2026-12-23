import { childrenOf, read, tagOf } from './nodes.ts'

const PACKAGE = '@mattymroz/tessera/'
const ICONS = 'lucide-react'

export function readImports(program: unknown): ReadonlyMap<string, string> {
  const names = new Map<string, string>()
  for (const statement of childrenOf(program, 'body')) {
    if (statement.type !== 'ImportDeclaration') continue
    const source = String(read(statement, 'source', 'value'))
    for (const specifier of childrenOf(statement, 'specifiers')) names.set(String(read(specifier, 'local', 'name')), source)
  }
  return names
}

export function elementOf(imports: ReadonlyMap<string, string>, opening: unknown): string | undefined {
  const source = sourceOf(imports, opening)
  return source?.startsWith(PACKAGE) ? source.slice(PACKAGE.length) : undefined
}

export function isIcon(imports: ReadonlyMap<string, string>, opening: unknown): boolean {
  return sourceOf(imports, opening)?.startsWith(ICONS) ?? false
}

function sourceOf(imports: ReadonlyMap<string, string>, opening: unknown): string | undefined {
  return imports.get(tagOf(opening).split('.')[0] ?? '')
}
