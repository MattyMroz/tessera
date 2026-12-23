import type { Symbol as CodeSymbol, Type } from 'typescript7/sync'
import {
  isIndexedAccessTypeNode,
  isInterfaceDeclaration,
  isLiteralTypeNode,
  isStringLiteral,
  isTypeAliasDeclaration,
  isTypeLiteralNode,
  isTypeReferenceNode,
  type IndexedAccessTypeNode,
  type LiteralTypeNode,
  type Node,
  type TypeReferenceNode,
} from 'typescript7/ast'
import { findDeclaration, followAlias, type Code } from './code.ts'
import { listUnordered, orderLiterals, quote } from './literals.ts'

type Read = (node: Node) => readonly string[]

export function orderBySource(code: Code, type: string, finders: readonly (() => Node | undefined)[]): string {
  const order: string[] = []
  for (const find of finders) {
    if (listUnordered(type, order).length === 0) break
    const node = find()
    if (node) order.push(...readOrder(code, node))
  }
  return orderLiterals(type, order)
}

function readOrder(code: Code, start: Node): readonly string[] {
  const seen = new Set<Node>()
  const read: Read = (node) => {
    if (seen.has(node) || isTypeLiteralNode(node) || isInterfaceDeclaration(node)) return []
    seen.add(node)
    if (isLiteralTypeNode(node)) return [readLiteral(node)]
    if (isIndexedAccessTypeNode(node)) return readMember(code, node, read)
    if (isTypeReferenceNode(node)) return readReference(code, node, read)
    return readChildren(node, read)
  }
  return isTypeLiteralNode(start) ? readChildren(start, read) : read(start)
}

function readLiteral({ literal }: LiteralTypeNode): string {
  return isStringLiteral(literal) ? quote(literal.text) : literal.getText()
}

function writeLiteral(code: Code, type: Type): string {
  return type.isStringLiteralType() ? quote(type.value) : code.writeType(type)
}

function readChildren(node: Node, read: Read): readonly string[] {
  const found: string[] = []
  node.forEachChild((child) => {
    found.push(...read(child))
  })
  return found
}

function readMember(code: Code, { objectType, indexType }: IndexedAccessTypeNode, read: Read): readonly string[] {
  const { checker } = code
  const owner = checker.getTypeFromTypeNode(objectType)
  if (owner.isTupleType()) return checker.getTypeArguments(owner).map((item) => writeLiteral(code, item))
  const member = isLiteralTypeNode(indexType) && isStringLiteral(indexType.literal) ? owner.getProperty(indexType.literal.text) : undefined
  return member ? readDeclaration(member, read) : []
}

function readReference(code: Code, node: TypeReferenceNode, read: Read): readonly string[] {
  const found = code.checker.getSymbolAtLocation(node.typeName)
  const symbol = found && followAlias(code, found)
  const named = symbol && code.isOwn(symbol) ? readDeclaration(symbol, read) : []
  return [...named, ...(node.typeArguments ?? []).flatMap(read)]
}

function readDeclaration(symbol: CodeSymbol, read: Read): readonly string[] {
  const node = findDeclaration(symbol)
  if (!node) return []
  return isTypeAliasDeclaration(node) ? read(node.type) : readChildren(node, read)
}
