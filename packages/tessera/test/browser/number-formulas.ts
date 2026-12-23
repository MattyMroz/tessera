export type Meaning = {
  readonly look: (symbol: string) => number
  readonly snap: (length: number) => number
}

type Formula = Meaning & { readonly text: string; readonly tokens: readonly string[]; at: number }

const VULGAR = '[¼-¾⅐-⅞]'
const PLAIN = `(?:\\d+(?:,\\d+)?(?:⁄\\d+|${VULGAR})?|${VULGAR})`
const TOKEN = new RegExp(`linia \`[^\`]+\`|\`[^\`]+\`|${PLAIN}|\\p{L}+|\\S`, 'gu')
const FACTOR = new RegExp(`^(?:[\\p{L}\`\\d(]|${VULGAR})`, 'u')
const PARTS = new RegExp(`^([−+]?)(\\d+(?:,\\d+)?)?(?:(${VULGAR})|⁄(\\d+))?$`)
const CHOICES: Readonly<Record<string, typeof Math.min>> = { min: Math.min, max: Math.max }

export const NUMBER = `[−+]?${PLAIN}`

export function readNumber(text: string): number | undefined {
  const [, sign, whole, vulgar, below = '1'] = PARTS.exec(text) ?? []
  if (whole === undefined && vulgar === undefined) return undefined
  const [top = 0, bottom = 1] = (vulgar ?? '0').normalize('NFKC').split('⁄').map(Number)
  const amount = Number((whole ?? '0').replace(',', '.')) / Number(below) + top / bottom
  return sign === '−' ? -amount : amount
}

export function evaluate(text: string, meaning: Meaning): number {
  const formula: Formula = { ...meaning, text, tokens: text.match(TOKEN) ?? [], at: 0 }
  const result = readSum(formula)
  if (formula.at < formula.tokens.length) throw new Error(`"${text}" is not a formula: nothing explains "${formula.tokens[formula.at]}"`)
  return result
}

function accept(formula: Formula, token: string): boolean {
  if (formula.tokens[formula.at] !== token) return false
  formula.at += 1
  return true
}

function demand(formula: Formula, token: string): void {
  if (!accept(formula, token)) throw new Error(`"${formula.text}" is not a formula: "${token}" is missing`)
}

function readSum(formula: Formula): number {
  let sum = readProduct(formula)
  for (;;) {
    if (accept(formula, '+')) sum += readProduct(formula)
    else if (accept(formula, '−')) sum -= readProduct(formula)
    else return sum
  }
}

function readProduct(formula: Formula): number {
  let product = readTerm(formula)
  for (;;) {
    if (accept(formula, '×')) product *= formula.snap(readTerm(formula))
    else if (accept(formula, '·')) product *= readTerm(formula)
    else return product
  }
}

function readTerm(formula: Formula): number {
  let term = readFactor(formula)
  while (FACTOR.test(formula.tokens[formula.at] ?? '')) term *= readFactor(formula)
  return term
}

function readFactor(formula: Formula): number {
  if (accept(formula, '−')) return -readFactor(formula)
  if (accept(formula, '+')) return readFactor(formula)
  if (accept(formula, '(')) return readUntil(formula, ')')
  const token = formula.tokens[formula.at] ?? ''
  formula.at += 1
  const choose = CHOICES[token]
  if (choose) {
    demand(formula, '(')
    return choose(readUntil(formula, ','), readUntil(formula, ')'))
  }
  if (token === 'e') {
    demand(formula, '^')
    return Math.exp(readFactor(formula))
  }
  return readNumber(token) ?? formula.look(token)
}

function readUntil(formula: Formula, end: string): number {
  const value = readSum(formula)
  demand(formula, end)
  return value
}
