import {
  SyntaxKind,
  isBinaryExpression,
  isIdentifier,
  isObjectBindingPattern,
  isPropertyAccessExpression,
  isVariableStatement,
  type BinaryExpression,
  type BindingName,
  type Expression,
  type FunctionDeclaration,
  type Node,
} from 'typescript7/ast'

export type Scope = {
  readonly bags: ReadonlyMap<string, ReadonlySet<string>>
  readonly props: ReadonlyMap<string, string>
}

const EMPTY: Scope = { bags: new Map(), props: new Map() }

export function openScope({ parameters, body }: FunctionDeclaration): Scope {
  const [parameter] = parameters
  const opened = parameter ? bindNames(EMPTY, parameter.name, new Set()) : EMPTY
  const declarations = [...(body?.statements ?? [])].filter(isVariableStatement).flatMap(({ declarationList }) => [...declarationList.declarations])
  return declarations.reduce((scope, { name, initializer }) => {
    const taken = initializer && listTaken(initializer, scope)
    return taken ? bindNames(scope, name, taken) : scope
  }, opened)
}

export function hideNames({ bags, props }: Scope, hidden: readonly string[]): Scope {
  if (hidden.length === 0) return { bags, props }
  return {
    bags: new Map([...bags].filter(([name]) => !hidden.includes(name))),
    props: new Map([...props].filter(([name]) => !hidden.includes(name))),
  }
}

export function listNames(pattern: BindingName): readonly string[] {
  return isIdentifier(pattern) ? [pattern.text] : pattern.elements.flatMap(({ name }) => (name ? listNames(name) : []))
}

export function listTaken(node: Expression, { bags }: Scope): ReadonlySet<string> | undefined {
  return isIdentifier(node) ? bags.get(node.text) : undefined
}

export function isFallback(node: Node): node is BinaryExpression {
  return isBinaryExpression(node) && node.operatorToken.kind === SyntaxKind.QuestionQuestionToken
}

export function nameProp(node: Expression, scope: Scope): string | undefined {
  if (isFallback(node)) return nameProp(node.right, scope)
  if (isPropertyAccessExpression(node)) return listTaken(node.expression, scope) && node.name.text
  return isIdentifier(node) ? scope.props.get(node.text) : undefined
}

function bindNames({ bags, props }: Scope, pattern: BindingName, taken: ReadonlySet<string>): Scope {
  if (isIdentifier(pattern)) return { bags: new Map([...bags, [pattern.text, taken]]), props }
  if (!isObjectBindingPattern(pattern)) return { bags, props }
  const rests = pattern.elements.filter(({ dotDotDotToken }) => dotDotDotToken).flatMap(({ name }) => (name ? listNames(name) : []))
  const picked = pattern.elements.flatMap(({ name, propertyName, dotDotDotToken }) => {
    if (dotDotDotToken || !name || !isIdentifier(name)) return []
    return [[name.text, propertyName && 'text' in propertyName ? propertyName.text : name.text] as const]
  })
  const takenByNow = new Set([...taken, ...picked.map(([, prop]) => prop)])
  return { bags: new Map([...bags, ...rests.map((name) => [name, takenByNow] as const)]), props: new Map([...props, ...picked]) }
}
