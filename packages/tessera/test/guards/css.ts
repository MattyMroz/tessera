import { lineAt, type Source } from './sources'

export type Declaration = {
  readonly line: number
  readonly property: string
  readonly value: string
  readonly around: readonly string[]
}

export type Prelude = { readonly line: number; readonly text: string; readonly around: readonly string[] }

export type Sheet = {
  readonly declarations: readonly Declaration[]
  readonly preludes: readonly Prelude[]
  readonly statements: readonly Prelude[]
}

const COMMENT = /\/\*[^]*?\*\//g
const TOKEN = /"(?:\\[^]|[^"\\])*"|'(?:\\[^]|[^'\\])*'|[{};]|[^"'{};]+/g

export function readSheet({ text }: Source): Sheet {
  const declarations: Declaration[] = []
  const preludes: Prelude[] = []
  const statements: Prelude[] = []
  const plain = text.replace(COMMENT, (comment) => comment.replace(/[^\n]/g, ' '))
  let around: readonly string[] = []
  let words = ''
  let start = 0
  for (const { 0: token, index } of plain.matchAll(TOKEN)) {
    if (!/^[{};]$/.test(token)) {
      if (words.trim() === '') start = index + token.search(/\S|$/)
      words += token
      continue
    }
    const part = { line: lineAt(plain, start), text: words.trim().replace(/\s+/g, ' '), around }
    const colon = part.text.indexOf(':')
    words = ''
    if (token === '{') {
      preludes.push(part)
      around = [...around, part.text]
    } else if (part.text.startsWith('@')) statements.push(part)
    else if (part.text !== '') declarations.push({ line: part.line, property: part.text.slice(0, colon).trim(), value: part.text.slice(colon + 1).trim(), around })
    if (token === '}') around = around.slice(0, -1)
  }
  return { declarations, preludes, statements }
}
