import { basename } from 'node:path'
import { SymbolFlags, type Signature, type Type } from 'typescript7/sync'
import { isFunctionDeclaration, type FunctionDeclaration } from 'typescript7/ast'
import { findDeclaration, followAlias, type Code } from './code.ts'

export type Part = {
  readonly name: string
  readonly node: FunctionDeclaration
  readonly signature: Signature
}

export function isComponent({ name }: Pick<Part, 'name'>): boolean {
  return /^[A-Z]/.test(name)
}

export function readParts(code: Code, file: string): readonly Part[] {
  const { checker } = code
  const module = checker.getSymbolOfSourceFile(file)
  const exports = module ? checker.getExportsOfModule(module) : []
  const parts = exports.filter((exported) => isComponent(exported) || exported.name === basename(file, '.tsx'))
  return parts.flatMap((exported) => {
    const symbol = followAlias(code, exported)
    const [signature] = symbol.flags & SymbolFlags.Value ? checker.getTypeOfSymbol(symbol).getCallSignatures() : []
    if (!signature) return []
    const node = findDeclaration(symbol)
    if (!node || !isFunctionDeclaration(node)) throw new Error(`${exported.name} in ${file} is not written as a function, so its props cannot be read.`)
    return { name: exported.name, node, signature }
  })
}

export function typeOfProps({ checker }: Code, { signature }: Part): Type | undefined {
  const [parameter] = signature.getParameters()
  return parameter && checker.getTypeOfSymbol(parameter)
}
