import { resolve } from 'node:path'
import { API, SignatureKind, TypeFlags, type Checker, type Symbol, type Type } from 'typescript7/sync'
import type { Block, Domain, Kind } from './block-table'

type OpenDomain = { readonly literals: Set<string>; readonly items: Set<string>; readonly kinds: Set<Kind> }

const PACKAGE = resolve(import.meta.dirname, '../..')
const PROPS = /(?:Props|Places)$/
const OWN_FILE = /\/(?:src\/blocks|test\/guards\/fixtures)\//
const TAG = 'as'
const CONTENT = /\bReactNode\b|\bReactElement\b/
const REFUSED = 'undefined'

export function readBlockTypes(files: ReadonlyMap<string, string>): Map<string, Omit<Block, 'name'>> {
  using api = new API({ cwd: PACKAGE })
  const { options } = api.parseConfigFile(resolve(PACKAGE, 'tsconfig.json'))
  const { checker } = api.createProgram([...files.values()], options).getProject()
  return new Map([...files].map(([name, file]) => [name, readType(checker, file)]))
}

function readType(checker: Checker, file: string): Omit<Block, 'name'> {
  const module = checker.getSymbolOfSourceFile(file)
  const exported = [...(module?.getExports().values() ?? [])]
  const props = exported.filter(({ name }) => PROPS.test(name)).flatMap((one) => checker.getDeclaredTypeOfSymbol(one).getProperties())
  const places = new Set<string>()
  const axes = new Map<string, Domain>()
  for (const symbol of props.length > 0 ? props : exported.flatMap((one) => parametersOf(checker, one))) {
    if (symbol.name === TAG || !OWN_FILE.test(symbol.declarations[0]?.path ?? '')) continue
    const type = checker.getTypeOfSymbol(symbol)
    const written = checker.typeToString(type)
    if (written === REFUSED) continue
    if (CONTENT.test(written)) places.add(symbol.name)
    else axes.set(symbol.name, readDomain(type))
  }
  return { places, axes }
}

function parametersOf(checker: Checker, exported: Symbol): readonly Symbol[] {
  return checker.getSignaturesOfType(checker.getTypeOfSymbol(exported), SignatureKind.Call).flatMap((signature) => signature.getParameters())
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
  else if (type.flags & TypeFlags.StringLike) domain.kinds.add('text')
  else if (item) {
    domain.kinds.add('list')
    collect(item, domain, domain.items)
  }
}
