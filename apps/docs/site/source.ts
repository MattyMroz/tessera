import { resolve } from 'node:path'
import ts from 'typescript'

// ── Constants ─────────────────────────────────────────────────────────────────

const CONTENT = resolve(process.cwd(), 'content')
const OPTIONS: ts.CompilerOptions = { jsx: ts.JsxEmit.Preserve, noLib: true, noResolve: true }
const KINDS = ['word', 'name', 'string', 'number', 'comment', 'sign'] as const
const COMMENT = /(?<comment>\/\/.*|\/\*[^]*?\*\/)/g
const PATTERNS: Readonly<Record<string, RegExp>> = {
  css: /(?<comment>\/\*[^]*?\*\/)|(?<string>'[^']*'|"[^"]*")|(?<word>@[\w-]+)|(?<sign>[{}()[\]:;,]+)/g,
  terminal: /(?<comment>(?<=^|\s)#.*)|(?<string>'[^']*'|"[^"]*")|(?<name>(?<=^\s*)[\w-]+)/gm,
}

// ── Types ─────────────────────────────────────────────────────────────────────

type Kind = (typeof KINDS)[number]

type Mark = { readonly kind: Kind; readonly from: number; readonly to: number }

export type Token = { readonly kind: Kind | 'plain'; readonly text: string }

// ── Demos ─────────────────────────────────────────────────────────────────────

function statementOf(node: ts.Node): ts.Node {
  return ts.isSourceFile(node.parent) ? node : statementOf(node.parent)
}

function declarationsOf(name: ts.Identifier, checker: ts.TypeChecker): readonly ts.Declaration[] {
  const { parent } = name
  const symbol = ts.isShorthandPropertyAssignment(parent) ? checker.getShorthandAssignmentValueSymbol(parent) : checker.getSymbolAtLocation(name)
  return symbol?.declarations ?? []
}

function usedBy(demo: ts.Statement, checker: ts.TypeChecker): ReadonlySet<ts.Node> {
  const used = new Set<ts.Node>([demo])
  const visit = (node: ts.Node): void => {
    for (const declaration of ts.isIdentifier(node) ? declarationsOf(node, checker) : []) {
      const statement = statementOf(declaration)
      used.add(ts.isImportDeclaration(statement) ? declaration : statement)
    }
    ts.forEachChild(node, visit)
  }
  for (const node of used) visit(node)
  return used
}

function importLine({ importClause, moduleSpecifier }: ts.ImportDeclaration, used: ReadonlySet<ts.Node>): string[] {
  const bindings = importClause?.namedBindings
  const names = bindings && ts.isNamedImports(bindings) ? bindings.elements.filter((element) => used.has(element)).map((element) => element.getText()) : []
  const whole = importClause?.name && used.has(importClause) ? [importClause.name.text] : []
  const what = [...whole, ...(names.length > 0 ? [`{ ${names.join(', ')} }`] : [])]
  return what.length > 0 ? [`import ${what.join(', ')} from ${moduleSpecifier.getText()}`] : []
}

export function demoSource(component: string, demo: string): string {
  const path = resolve(CONTENT, component, 'demos.tsx')
  const program = ts.createProgram([path], OPTIONS)
  const file = program.getSourceFile(path)
  const body = file?.statements.find((node) => ts.isFunctionDeclaration(node) && node.name?.text === demo)
  if (!file || !body) throw new Error(`content/${component}/demos.tsx has no function ${demo}`)
  const used = usedBy(body, program.getTypeChecker())
  const imports = file.statements.filter(ts.isImportDeclaration).flatMap((node) => importLine(node, used))
  const shown = file.statements.filter((node) => used.has(node)).map((node) => node.getFullText())
  return `${imports.join('\n')}\n\n${shown.join('').trim()}`.trim()
}

// ── Tokens ────────────────────────────────────────────────────────────────────

function kindOf(node: ts.Node): Kind | undefined {
  const { kind, parent } = node
  if (kind >= ts.SyntaxKind.FirstKeyword && kind <= ts.SyntaxKind.LastKeyword) return 'word'
  if (kind >= ts.SyntaxKind.FirstPunctuation && kind <= ts.SyntaxKind.LastPunctuation) return 'sign'
  if (ts.isNumericLiteral(node)) return 'number'
  if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node) || ts.isRegularExpressionLiteral(node)) return 'string'
  const names = ts.isJsxOpeningLikeElement(parent) || ts.isJsxClosingElement(parent) || ts.isFunctionDeclaration(parent)
  return names && ts.isIdentifier(node) ? 'name' : undefined
}

function leavesOf(node: ts.Node, file: ts.SourceFile): ts.Node[] {
  const children = node.getChildren(file).filter((child) => !ts.isJSDoc(child))
  return children.length > 0 ? children.flatMap((child) => leavesOf(child, file)) : [node]
}

function patternMarks(code: string, pattern: RegExp, start = 0): Mark[] {
  return [...code.matchAll(pattern)].flatMap(({ 0: text, index, groups }) => {
    const kind = KINDS.find((name) => groups?.[name] !== undefined)
    return kind ? [{ kind, from: start + index, to: start + index + text.length }] : []
  })
}

function syntaxMarks(code: string): Mark[] {
  const file = ts.createSourceFile('example.tsx', code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const marks: Mark[] = []
  let at = 0
  for (const leaf of leavesOf(file, file)) {
    const from = leaf.getStart(file)
    const kind = kindOf(leaf)
    marks.push(...patternMarks(code.slice(at, from), COMMENT, at))
    if (kind && leaf.end > from) marks.push({ kind, from, to: leaf.end })
    at = leaf.end
  }
  return marks
}

export function tokensOf(code: string, title: string): Token[] {
  const pattern = PATTERNS[title.slice(title.lastIndexOf('.') + 1)]
  const tokens: Token[] = []
  let at = 0
  for (const { kind, from, to } of pattern ? patternMarks(code, pattern) : syntaxMarks(code)) {
    if (from > at) tokens.push({ kind: 'plain', text: code.slice(at, from) })
    tokens.push({ kind, text: code.slice(from, to) })
    at = to
  }
  return at < code.length ? [...tokens, { kind: 'plain', text: code.slice(at) }] : tokens
}
