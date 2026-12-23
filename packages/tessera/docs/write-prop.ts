import type { Symbol as CodeSymbol, Type } from 'typescript7/sync'
import { isParameterDeclaration, isPropertySignatureDeclaration, type Node } from 'typescript7/ast'
import type { PropFact } from './api.ts'
import { findDeclaration, type Code } from './code.ts'
import { listValues } from './literals.ts'
import { orderBySource } from './read-order.ts'
import type { Part } from './read-parts.ts'

export type Typed = {
  readonly symbol: CodeSymbol
  readonly type: Type
}

export function writeProp(code: Code, part: Part, given: readonly Typed[]): Pick<PropFact, 'type' | 'values'> {
  const widest = dropNarrower(code, given)
  const joined = joinTexts(widest.map(({ type }) => code.writeType(type)))
  const declared = widest.filter(({ symbol }) => code.isOwn(symbol)).map(({ symbol }) => () => findTypeNode(symbol))
  const type = orderBySource(code, joined, [...declared, () => part.node.parameters[0]?.type])
  const values = listValues(type)
  return { type, ...(values && { values }) }
}

function dropNarrower({ fits }: Code, given: readonly Typed[]): readonly Typed[] {
  const distinct = [...new Map(given.map((one) => [one.type.id, one])).values()]
  return distinct.filter(({ type }, index) => {
    const isInside = (other: Typed, at: number): boolean => at !== index && fits(type, other.type) && (at < index || !fits(other.type, type))
    return !distinct.some(isInside)
  })
}

function joinTexts(texts: readonly string[]): string {
  if (texts.length < 2) return texts.join('')
  return texts.map((text) => (text.includes('=>') ? `(${text})` : text)).join(' | ')
}

function findTypeNode(symbol: CodeSymbol): Node | undefined {
  const node = findDeclaration(symbol)
  return node && (isPropertySignatureDeclaration(node) || isParameterDeclaration(node)) ? node.type : undefined
}
