const TEXT = String.raw`'(?:[^'\\]|\\.)*'`
const NUMBER = String.raw`(?<![\w$.])-?\d+(?:\.\d+)?(?![\w$])`
const LITERAL = `(?:${TEXT}|${NUMBER})`
const LITERALS = new RegExp(LITERAL, 'g')
const LISTS = new RegExp(`${LITERAL}(?: \\| ${LITERAL})+`, 'g')
const ONLY_LITERALS = new RegExp(`^${LITERAL}(?: \\| ${LITERAL})*$`)

export function quote(value: string): string {
  return `'${value.replaceAll(/['\\]/g, String.raw`\$&`)}'`
}

function unquote(literal: string): string {
  return literal.startsWith("'") ? literal.slice(1, -1).replaceAll(/\\(.)/g, '$1') : literal
}

export function listUnordered(type: string, order: readonly string[]): readonly string[] {
  return (type.match(LISTS) ?? []).flatMap((list) => list.match(LITERALS) ?? []).filter((literal) => !order.includes(literal))
}

export function orderLiterals(type: string, order: readonly string[]): string {
  const placeOf = (literal: string): number => (order.includes(literal) ? order.indexOf(literal) : order.length)
  return type.replaceAll(LISTS, (list) => (list.match(LITERALS) ?? []).toSorted((first, second) => placeOf(first) - placeOf(second)).join(' | '))
}

export function listValues(type: string): readonly string[] | undefined {
  return ONLY_LITERALS.test(type) ? (type.match(LITERALS) ?? []).map(unquote) : undefined
}

export function dropLiterals(type: string): string {
  return type.replaceAll(LITERALS, '')
}
