import { posix } from 'node:path'
import {
  SyntaxKind,
  isExportDeclaration,
  isImportDeclaration,
  isNamedImports,
  isStringLiteral,
  type ExportDeclaration,
  type ImportDeclaration,
  type SourceFile,
  type Statement,
} from 'typescript7/ast'
import type { Code } from './code.ts'

const ENDING = /\.tsx?$/
const PUBLIC_FILE = /\/(components|blocks)\/([\w-]+)\/\2$/

export type Makeup = {
  readonly files: readonly SourceFile[]
  readonly blocks: readonly string[]
  readonly elements: readonly string[]
}

export function readMakeup({ program }: Code, entry: string): Makeup {
  const floor = entry.includes('/blocks/') ? '/blocks/' : '/components/'
  const paths = new Set([entry.replace(ENDING, '')])
  const files: SourceFile[] = []
  const used = { blocks: new Set<string>(), components: new Set<string>() }
  for (const path of paths) {
    const source = program.getSourceFile(`${path}.tsx`) ?? program.getSourceFile(`${path}.ts`)
    if (!source) continue
    files.push(source)
    for (const specifier of source.statements.flatMap(readSpecifier)) {
      const target = posix.join(posix.dirname(path), specifier)
      const [, kind, name] = PUBLIC_FILE.exec(target) ?? []
      if (paths.has(target)) continue
      if (name) used[kind === 'blocks' ? 'blocks' : 'components'].add(name)
      else if (target.includes(floor)) paths.add(target)
    }
  }
  return { files, blocks: [...used.blocks].toSorted(), elements: [...used.components].toSorted() }
}

function readSpecifier(statement: Statement): readonly string[] {
  if (!isImportDeclaration(statement) && !isExportDeclaration(statement)) return []
  const { moduleSpecifier } = statement
  if (!moduleSpecifier || !isStringLiteral(moduleSpecifier) || !moduleSpecifier.text.startsWith('.')) return []
  return bringsCode(statement) ? [moduleSpecifier.text.replace(ENDING, '')] : []
}

function bringsCode(statement: ImportDeclaration | ExportDeclaration): boolean {
  if (isExportDeclaration(statement)) return !statement.isTypeOnly
  const { importClause } = statement
  if (!importClause || importClause.phaseModifier === SyntaxKind.TypeKeyword) return false
  const { name, namedBindings } = importClause
  if (name || !namedBindings || !isNamedImports(namedBindings)) return true
  return namedBindings.elements.some(({ isTypeOnly }) => !isTypeOnly)
}
