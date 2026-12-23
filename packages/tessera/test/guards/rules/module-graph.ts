import { readFileSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import ts from 'typescript'

const ENDINGS = ['', '.ts', '.tsx', '.d.ts', '/index.ts', '/index.tsx'] as const
const CODE = /\.tsx?$/

export type ModuleGraph = {
  readonly refresh: (file: string) => void
  readonly findLoop: (file: string, target: string) => readonly string[] | undefined
}

export function findModule(file: string, specifier: string): string | undefined {
  const base = resolve(dirname(file), specifier)
  return ENDINGS.map((ending) => base + ending).find((path) => statSync(path, { throwIfNoEntry: false })?.isFile())
}

export function createModuleGraph(): ModuleGraph {
  const known = new Map<string, readonly string[]>()

  const importsOf = (file: string): readonly string[] => {
    const imports = known.get(file) ?? readImports(file)
    known.set(file, imports)
    return imports
  }

  const findWay = (from: string, to: string, seen: Set<string>): readonly string[] | undefined => {
    if (from === to) return [to]
    if (seen.has(from)) return undefined
    seen.add(from)
    for (const next of importsOf(from)) {
      const way = findWay(next, to, seen)
      if (way) return [from, ...way]
    }
    return undefined
  }

  return {
    refresh: (file) => known.delete(file),
    findLoop: (file, target) => findWay(target, file, new Set()),
  }
}

function readImports(file: string): readonly string[] {
  if (!CODE.test(file)) return []
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest)
  return source.statements.flatMap((statement) => {
    const specifier = readSpecifier(statement)
    return specifier?.startsWith('.') ? (findModule(file, specifier) ?? []) : []
  })
}

function readSpecifier(statement: ts.Statement): string | undefined {
  if (ts.isImportDeclaration(statement)) {
    const isErased = statement.importClause?.phaseModifier === ts.SyntaxKind.TypeKeyword
    return isErased ? undefined : textOf(statement.moduleSpecifier)
  }
  return ts.isExportDeclaration(statement) && !statement.isTypeOnly ? textOf(statement.moduleSpecifier) : undefined
}

function textOf(specifier: ts.Expression | undefined): string | undefined {
  return specifier && ts.isStringLiteral(specifier) ? specifier.text : undefined
}
