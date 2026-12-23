import {
  SyntaxKind,
  isArrayLiteralExpression,
  isFunctionDeclaration,
  isFunctionLikeDeclaration,
  isIdentifier,
  isJsxAttribute,
  isJsxExpression,
  isJsxOpeningLikeElement,
  isJsxSpreadAttribute,
  type BinaryExpression,
  type Expression,
  type FunctionDeclaration,
  type JsxOpeningLikeElement,
  type Node,
  type SourceFile,
} from 'typescript7/ast'
import { findDeclaration, followAlias, type Code } from './code.ts'
import { readMakeup } from './read-makeup.ts'
import { isComponent, type Part } from './read-parts.ts'
import { hideNames, isFallback, listNames, listTaken, nameProp, openScope, type Scope } from './read-scope.ts'

export type Defaults = ReadonlyMap<string, readonly string[]>

type Default = { readonly prop: string; readonly value: string }

type Component = Pick<Part, 'name' | 'node'>

const KNOWN = new WeakMap<FunctionDeclaration, Defaults>()

export function readDefaults(code: Code, component: Component, files: readonly SourceFile[]): Defaults {
  const found = [component.node, ...listHelpers(component, files)].flatMap((node) => readFunction(code, node))
  return new Map(found.map(({ prop }) => [prop, [...new Set(found.filter((other) => other.prop === prop).map(({ value }) => value))]]))
}

function listHelpers({ name, node }: Component, files: readonly SourceFile[]): readonly FunctionDeclaration[] {
  const props = new RegExp(`\\b${name}Props\\b`)
  return files
    .flatMap(({ statements }) => statements.filter(isFunctionDeclaration))
    .filter((helper) => helper !== node && props.test(helper.parameters[0]?.type?.getText() ?? ''))
}

function readFunction(code: Code, node: FunctionDeclaration): readonly Default[] {
  const found: Default[] = []
  const visit = (child: Node, scope: Scope): void => {
    const inner = isFunctionLikeDeclaration(child) ? hideNames(scope, child.parameters.map(({ name }) => name).flatMap(listNames)) : scope
    if (isFallback(child)) found.push(...readFallback(code, child, inner))
    if (isJsxOpeningLikeElement(child)) found.push(...readPassed(code, child, inner))
    child.forEachChild((next) => visit(next, inner))
  }
  const scope = openScope(node)
  node.body?.forEachChild((child) => visit(child, scope))
  return found
}

function readFallback(code: Code, { left, right }: BinaryExpression, scope: Scope): readonly Default[] {
  const prop = nameProp(left, scope)
  const value = prop === undefined ? undefined : readValue(code, right)
  return prop === undefined || value === undefined ? [] : [{ prop, value }]
}

function readPassed(code: Code, tag: JsxOpeningLikeElement, scope: Scope): readonly Default[] {
  const taker = findTaker(code, tag)
  return [...(taker ? readTaker(code, taker) : [])].flatMap(([name, values]) => {
    const prop = findGiven(tag, name, scope)
    return prop === undefined ? [] : values.map((value) => ({ prop, value }))
  })
}

function findTaker(code: Code, { tagName }: JsxOpeningLikeElement): Component | undefined {
  if (!isIdentifier(tagName) || !isComponent({ name: tagName.text })) return undefined
  const found = code.checker.getSymbolAtLocation(tagName)
  const symbol = found && followAlias(code, found)
  const node = symbol && code.isOurs(symbol) ? findDeclaration(symbol) : undefined
  return node && isFunctionDeclaration(node) && node.name ? { name: node.name.text, node } : undefined
}

function readTaker(code: Code, taker: Component): Defaults {
  const known = KNOWN.get(taker.node)
  if (known) return known
  KNOWN.set(taker.node, new Map())
  const defaults = readDefaults(code, taker, readMakeup(code, taker.node.getSourceFile().fileName).files)
  KNOWN.set(taker.node, defaults)
  return defaults
}

function findGiven({ attributes }: JsxOpeningLikeElement, name: string, scope: Scope): string | undefined {
  const named = attributes.properties.filter(isJsxAttribute).find((attribute) => attribute.name.getText() === name)
  const value = named?.initializer
  if (named) return value && isJsxExpression(value) && value.expression ? nameProp(value.expression, scope) : undefined
  const spreads = attributes.properties.filter(isJsxSpreadAttribute).map(({ expression }) => listTaken(expression, scope))
  return spreads.some((taken) => taken && !taken.has(name)) ? name : undefined
}

function readValue(code: Code, node: Expression): string | undefined {
  if (node.kind === SyntaxKind.NullKeyword) return 'null'
  if (isArrayLiteralExpression(node) && node.elements.length === 0) return '[]'
  const type = code.checker.getTypeAtLocation(node)
  return type.isLiteralType() ? code.writeType(type) : undefined
}
