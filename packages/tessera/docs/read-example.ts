import {
  isExpressionStatement,
  isFunctionDeclaration,
  isIdentifier,
  isImportDeclaration,
  isJsxAttribute,
  isNamedImports,
  isPropertyAccessExpression,
  isPropertyAssignment,
  isStringLiteral,
  isTypeAliasDeclaration,
  isVariableStatement,
  type ImportDeclaration,
  type Node,
  type SourceFile,
  type Statement,
} from 'typescript7/ast'

export function readExample({ statements }: SourceFile, name: string): string | undefined {
  const start = statements.find((statement) => isFunctionDeclaration(statement) && statement.name?.text === name)
  if (!start?.getText().startsWith('export ')) return undefined
  const needed = new Set<Statement>([start])
  const used = new Set<string>()
  for (const statement of needed) {
    for (const word of listWords(statement)) used.add(word)
    for (const other of statements) if (listDeclared(other).some((declared) => used.has(declared))) needed.add(other)
  }
  const directives = statements.filter((statement) => isExpressionStatement(statement) && isStringLiteral(statement.expression))
  const imports = statements.filter(isImportDeclaration).flatMap((statement) => keepUsed(statement, used))
  const code = statements.filter((statement) => needed.has(statement)).map((statement) => statement.getText())
  return [...directives.map((statement) => statement.getText()), imports.join('\n'), ...code].filter(Boolean).join('\n\n')
}

function listDeclared(statement: Statement): readonly string[] {
  if (isVariableStatement(statement)) return statement.declarationList.declarations.map(({ name }) => name.getText())
  return (isFunctionDeclaration(statement) || isTypeAliasDeclaration(statement)) && statement.name ? [statement.name.text] : []
}

function listWords(node: Node): readonly string[] {
  if (isIdentifier(node)) return [node.text]
  const label = isPropertyAccessExpression(node) || isJsxAttribute(node) || isPropertyAssignment(node) ? node.name : undefined
  const words: string[] = []
  node.forEachChild((child) => {
    if (child !== label) words.push(...listWords(child))
  })
  return words
}

function keepUsed(statement: ImportDeclaration, used: ReadonlySet<string>): readonly string[] {
  const { importClause, moduleSpecifier } = statement
  if (!importClause) return [statement.getText()]
  const { name, namedBindings } = importClause
  if (namedBindings && !isNamedImports(namedBindings)) return used.has(namedBindings.name.text) ? [statement.getText()] : []
  const named = (namedBindings?.elements ?? []).filter((element) => used.has(element.name.text)).map((element) => element.getText())
  const brought = [...(name && used.has(name.text) ? [name.text] : []), ...(named.length > 0 ? [`{ ${named.join(', ')} }`] : [])]
  const type = importClause.phaseModifier ? 'type ' : ''
  return brought.length > 0 ? [`import ${type}${brought.join(', ')} from ${moduleSpecifier.getText()}`] : []
}
