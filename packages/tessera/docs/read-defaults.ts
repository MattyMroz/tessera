import {
  SyntaxKind,
  isArrayLiteralExpression,
  isBinaryExpression,
  isFunctionDeclaration,
  isFunctionLikeDeclaration,
  isIdentifier,
  isObjectBindingPattern,
  isPropertyAccessExpression,
  isVariableStatement,
  type BinaryExpression,
  type BindingName,
  type Expression,
  type FunctionDeclaration,
  type Node,
  type SourceFile,
} from 'typescript7/ast'
import type { Code } from './code.ts'
import type { Part } from './read-parts.ts'

export type Defaults = ReadonlyMap<string, readonly string[]>

type Default = { readonly prop: string; readonly value: string }

type Scope = {
  readonly bags: ReadonlySet<string>
  readonly props: ReadonlyMap<string, string>
}

const EMPTY: Scope = { bags: new Set(), props: new Map() }

export function readDefaults(code: Code, part: Part, files: readonly SourceFile[]): Defaults {
  const found = [part.node, ...listHelpers(part, files)].flatMap((node) => readFunction(code, node))
  const props = new Set(found.map(({ prop }) => prop))
  return new Map([...props].map((name) => [name, [...new Set(found.filter(({ prop }) => prop === name).map(({ value }) => value))]]))
}

function listHelpers({ name, node }: Part, files: readonly SourceFile[]): readonly FunctionDeclaration[] {
  const props = new RegExp(`\\b${name}Props\\b`)
  return files
    .flatMap(({ statements }) => statements.filter(isFunctionDeclaration))
    .filter((helper) => helper !== node && props.test(helper.parameters[0]?.type?.getText() ?? ''))
}

function readFunction(code: Code, node: FunctionDeclaration): readonly Default[] {
  const found: Default[] = []
  const visit = (child: Node, scope: Scope): void => {
    const inner = isFunctionLikeDeclaration(child) ? hideNames(scope, child.parameters.map(({ name }) => name).flatMap(listNames)) : scope
    if (isFallback(child)) {
      const prop = nameProp(child.left, inner)
      const value = prop === undefined ? undefined : readValue(code, child.right)
      if (prop !== undefined && value !== undefined) found.push({ prop, value })
    }
    child.forEachChild((next) => visit(next, inner))
  }
  const scope = openScope(node)
  node.body?.forEachChild((child) => visit(child, scope))
  return found
}

function openScope({ parameters, body }: FunctionDeclaration): Scope {
  const [parameter] = parameters
  const opened = parameter ? bindNames(EMPTY, parameter.name) : EMPTY
  const declarations = [...(body?.statements ?? [])].filter(isVariableStatement).flatMap(({ declarationList }) => [...declarationList.declarations])
  return declarations.reduce((scope, { name, initializer }) => (initializer && isBag(initializer, scope) ? bindNames(scope, name) : scope), opened)
}

function bindNames({ bags, props }: Scope, pattern: BindingName): Scope {
  if (isIdentifier(pattern)) return { bags: new Set([...bags, pattern.text]), props }
  if (!isObjectBindingPattern(pattern)) return { bags, props }
  const rests = pattern.elements.filter(({ dotDotDotToken }) => dotDotDotToken).flatMap(({ name }) => (name ? listNames(name) : []))
  const picked = pattern.elements.flatMap(({ name, propertyName, dotDotDotToken }) => {
    if (dotDotDotToken || !name || !isIdentifier(name)) return []
    return [[name.text, propertyName && 'text' in propertyName ? propertyName.text : name.text] as const]
  })
  return { bags: new Set([...bags, ...rests]), props: new Map([...props, ...picked]) }
}

function hideNames({ bags, props }: Scope, hidden: readonly string[]): Scope {
  if (hidden.length === 0) return { bags, props }
  return {
    bags: new Set([...bags].filter((name) => !hidden.includes(name))),
    props: new Map([...props].filter(([name]) => !hidden.includes(name))),
  }
}

function listNames(pattern: BindingName): readonly string[] {
  return isIdentifier(pattern) ? [pattern.text] : pattern.elements.flatMap(({ name }) => (name ? listNames(name) : []))
}

function isBag(node: Expression, { bags }: Scope): boolean {
  return isIdentifier(node) && bags.has(node.text)
}

function isFallback(node: Node): node is BinaryExpression {
  return isBinaryExpression(node) && node.operatorToken.kind === SyntaxKind.QuestionQuestionToken
}

function nameProp(node: Expression, scope: Scope): string | undefined {
  if (isFallback(node)) return nameProp(node.right, scope)
  if (isPropertyAccessExpression(node)) return isBag(node.expression, scope) ? node.name.text : undefined
  return isIdentifier(node) ? scope.props.get(node.text) : undefined
}

function readValue(code: Code, node: Expression): string | undefined {
  if (node.kind === SyntaxKind.NullKeyword) return 'null'
  if (isArrayLiteralExpression(node) && node.elements.length === 0) return '[]'
  const type = code.checker.getTypeAtLocation(node)
  return type.isLiteralType() ? code.writeType(type) : undefined
}
