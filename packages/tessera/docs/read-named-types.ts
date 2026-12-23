import { SymbolFlags } from 'typescript7/sync'
import { isTypeAliasDeclaration, type SourceFile, type TypeAliasDeclaration } from 'typescript7/ast'
import type { NamedType } from './api.ts'
import { findDeclaration, followAlias, writeBody, type Code } from './code.ts'
import { dropLiterals } from './literals.ts'
import { orderBySource } from './read-order.ts'

export type Mention = {
  readonly text: string
  readonly files: readonly SourceFile[]
}

const TYPE_NAME = /\b[A-Z]\w*/g

export function readNamedTypes(code: Code, mentions: readonly Mention[]): readonly NamedType[] {
  const found = new Map<string, NamedType>()
  const examined = new Map<SourceFile, Set<string>>()
  const find = (name: string, file: SourceFile): TypeAliasDeclaration | undefined => {
    const names = examined.get(file) ?? new Set()
    if (names.has(name)) return undefined
    examined.set(file, names.add(name))
    return findAlias(code, name, file)
  }
  const read = ({ text, files }: Mention): void => {
    for (const name of dropLiterals(text).match(TYPE_NAME) ?? []) {
      if (found.has(name)) continue
      const [node] = files.flatMap((file) => find(name, file) ?? [])
      if (!node) continue
      const body = orderBySource(code, writeBody(code, code.checker.getTypeFromTypeNode(node.type)), [() => node.type])
      const generics = node.typeParameters?.map((parameter) => parameter.getText()).join(', ')
      found.set(name, { name, code: `type ${name}${generics ? `<${generics}>` : ''} = ${body}` })
      read({ text: body, files: [node.getSourceFile()] })
    }
  }
  mentions.forEach(read)
  return [...found.values()]
}

function findAlias(code: Code, name: string, file: SourceFile): TypeAliasDeclaration | undefined {
  const symbol = code.checker.resolveName(name, SymbolFlags.Type | SymbolFlags.Alias, file, true)
  const target = symbol && followAlias(code, symbol)
  const node = target && code.isOurs(target) ? findDeclaration(target) : undefined
  return node && isTypeAliasDeclaration(node) ? node : undefined
}
