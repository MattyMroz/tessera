import { resolve } from 'node:path'
import { API, TypeFlags, type Checker, type Type } from 'typescript7/sync'
import type { Block, Domain, Kind } from './block-table'

type OpenDomain = { readonly literals: Set<string>; readonly items: Set<string>; readonly kinds: Set<Kind> }

const PACKAGE = resolve(import.meta.dirname, '../..')
const PROPS = /Props$/
const OWN_FILE = /\/(?:src\/blocks|test\/guards\/fixtures)\//
const NOT_AXES: ReadonlySet<string> = new Set(['as', 'children'])
const CONTENT = /\bReactNode\b|\bReactElement\b/

export function readBlockTypes(files: ReadonlyMap<string, string>): Map<string, Omit<Block, 'name'>> {
  using api = new API({ cwd: PACKAGE })
  const { options } = api.parseConfigFile(resolve(PACKAGE, 'tsconfig.json'))
  const { checker } = api.createProgram([...files.values()], options).getProject()
  return new Map([...files].map(([name, file]) => [name, readType(checker, file)]))
}

function readType(checker: Checker, file: string): Omit<Block, 'name'> {
  const module = checker.getSymbolOfSourceFile(file)
  const exported = [...(module?.getExports().values() ?? [])].filter(({ name }) => PROPS.test(name))
  const places = new Set<string>()
  const axes = new Map<string, Domain>()
  for (const symbol of exported.flatMap((one) => checker.getDeclaredTypeOfSymbol(one).getProperties())) {
    if (NOT_AXES.has(symbol.name) || !OWN_FILE.test(symbol.declarations[0]?.path ?? '')) continue
    const type = checker.getTypeOfSymbol(symbol)
    if (CONTENT.test(checker.typeToString(type))) places.add(symbol.name)
    else axes.set(symbol.name, readDomain(type))
  }
  return { places, axes }
}

function readDomain(type: Type): Domain {
  const domain: OpenDomain = { literals: new Set(), items: new Set(), kinds: new Set() }
  collect(type, domain, domain.literals)
  return domain
}

function collect(type: Type, domain: OpenDomain, literals: Set<string>): void {
  if (type.isUnionType()) {
    for (const part of type.getTypes()) collect(part, domain, literals)
    return
  }
  const item = type.getNumberIndexType()
  if (type.isStringLiteralType() || type.isNumberLiteralType()) literals.add(String(type.value))
  else if (type.isBooleanLiteralType()) domain.kinds.add('flag')
  else if (type.flags & TypeFlags.Number) domain.kinds.add('number')
  else if (type.flags & TypeFlags.String) domain.kinds.add('text')
  else if (item) {
    domain.kinds.add('list')
    collect(item, domain, domain.items)
  }
}
