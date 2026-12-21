import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import ts from 'typescript'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Token = { readonly kind: 'word' | 'name' | 'string' | 'comment' | 'sign' | 'plain'; readonly text: string }

const CONTENT = resolve(process.cwd(), 'content')
const TOKEN = /(\/\/[^\n]*)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)|\b(import|from|export|function|return|const|let|type|as|if|else|true|false|null|undefined|new|await|async)\b|(<\/?[A-Z][\w.]*|\/?>)|([{}()[\];,=<>.:?&|!+*-]+)/g

// ── Demos ─────────────────────────────────────────────────────────────────────

function named(node: ts.Statement, name: string): boolean {
  return ts.isFunctionDeclaration(node) && node.name?.text === name
}

function usedIn(code: string, names: readonly string[]): string[] {
  return names.filter((name) => new RegExp(`\\b${name}\\b`).test(code))
}

function importLine(node: ts.ImportDeclaration, code: string): string[] {
  const clause = node.importClause
  const from = ts.isStringLiteral(node.moduleSpecifier) ? node.moduleSpecifier.text : ''
  const bindings = clause?.namedBindings
  const names = bindings && ts.isNamedImports(bindings) ? usedIn(code, bindings.elements.map((element) => element.name.text)) : []
  const whole = clause?.name ? usedIn(code, [clause.name.text]) : []
  const what = [...whole, ...(names.length > 0 ? [`{ ${names.join(', ')} }`] : [])]
  return what.length > 0 ? [`import ${what.join(', ')} from '${from}'`] : []
}

export function demoSource(component: string, demo: string): string {
  const text = readFileSync(resolve(CONTENT, component, 'demos.tsx'), 'utf8')
  const file = ts.createSourceFile('demos.tsx', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
  const body = file.statements.find((node) => named(node, demo))
  if (!body) throw new Error(`content/${component}/demos.tsx has no function ${demo}`)
  const code = body.getText(file)
  const constants = file.statements.filter(ts.isVariableStatement).filter((node) => usedIn(code, node.declarationList.declarations.map(({ name }) => name.getText(file))).length > 0)
  const shown = [...constants.map((node) => node.getText(file)), code].join('\n\n')
  const imports = file.statements.filter(ts.isImportDeclaration).flatMap((node) => importLine(node, shown))
  return `${imports.join('\n')}\n\n${shown}`
}

// ── Tokens ────────────────────────────────────────────────────────────────────

export function tokensOf(code: string): Token[] {
  const tokens: Token[] = []
  let at = 0
  for (const match of code.matchAll(TOKEN)) {
    if (match.index > at) tokens.push({ kind: 'plain', text: code.slice(at, match.index) })
    const [text, comment, string, word, name] = match
    tokens.push({ kind: comment ? 'comment' : string ? 'string' : word ? 'word' : name ? 'name' : 'sign', text })
    at = match.index + text.length
  }
  return at < code.length ? [...tokens, { kind: 'plain', text: code.slice(at) }] : tokens
}
