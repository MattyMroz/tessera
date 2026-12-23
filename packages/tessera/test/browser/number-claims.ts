import { COLOR, FORMULA, sortCells, type Cell } from './number-cells'
import { evaluate, type Meaning } from './number-formulas'
import { claimLetters, readRange, readRoles } from './number-letters'
import { readNames, readPillarTables, variableOf, type NameOfVariable, type PillarTable } from './number-names'
import { lengthOf, onGround, readCell, readLevel, roundingOf, type Claim, type Expect, type Part } from './number-words'
import { CORNERS, MODES, SIZES } from './open'

type Contract = {
  readonly claims: readonly Claim[]
  readonly unread: readonly string[]
  readonly summary: string
}

const ROLES = 'P1'
const LETTERS = 'P2'
const UNROUNDED = 'stroke'
const NAME = /^`[\w-]+`$/

const WORDING: readonly (readonly [RegExp, string])[] = [
  [/^[rR] = /, ''],
  [/^jak |jak wyżej; w obu /, ''],
  [/, wersaliki$/, ''],
  [/ px$/, ''],
  [/^(.+), od (\d+)$/, 'max($1, $2)'],
  [/^r \+ (`\w+`), 0 przy 0$/, 'r + min($1, r)'],
]

export function readContract(text: string): Contract {
  const tables = readPillarTables(text)
  const { values, described, leftOut } = sortCells(tables)
  const claimsOf = readerOf(tables, values)
  const claims: Claim[] = []
  const unread: string[] = []
  for (const cell of values) {
    try {
      claims.push(...claimsOf(cell))
    } catch (error) {
      unread.push(`${cell.at}, ${cell.column}: ${error instanceof Error ? error.message : String(error)}`)
    }
  }
  const silent = described.filter((cell) => !values.some(({ rule, row }) => rule === cell.rule && row === cell.row))
  const stale = leftOut.filter(({ cells }) => cells === 0)
  const filled = values.filter((cell) => cell.text !== '').length
  return {
    claims,
    unread: [...unread, ...silent.map(({ at }) => `${at}: the row has no value`), ...stale.map(({ what }) => `${what} is left out, but the specification has no such cells`)],
    summary: [
      `${filled - unread.length} of ${filled} cells with a value read, ${claims.length} comparisons in ${new Set(values.map(({ rule }) => rule)).size} tables`,
      `${described.length} cells only describe, by their column: ${[...new Set(described.map(({ column }) => column))].join(', ')}`,
      ...leftOut.map(({ what, cells, reason }) => `${cells} cells left out, ${what}: ${reason}`),
    ].join('\n'),
  }
}

function readerOf(tables: readonly PillarTable[], values: readonly Cell[]): (cell: Cell) => Claim[] {
  const names = readNames(tables)
  const roles = tables.filter(({ rule }) => rule === ROLES).flatMap(readRoles)
  const letterRules = values.filter(({ rule }) => rule === LETTERS).map(({ name }) => name)
  return (cell) => {
    if (cell.column === FORMULA && cell.rule !== LETTERS) return claimFormula(cell, names)
    const claims = cell.rule === LETTERS ? claimLetters(cell, roles, letterRules) : claimParts(cell, names)
    if (claims.length === 0) throw new Error(`"${cell.text}" is not a value this test can read`)
    return claims
  }
}

function claimParts(cell: Cell, names: NameOfVariable): Claim[] {
  const { pillar, name, at, column, text } = cell
  const places = column === COLOR ? MODES.map((mode) => ({ mode })) : [cell.place]
  const parts = readParts(cell, names) ?? []
  const claim = { pillar, at, column, says: text, slack: roundingOf(text) }
  return parts.flatMap(({ suffix, expect }) => places.map((place) => ({ ...claim, variable: variableOf(pillar, `${name}${suffix}`), place, expect })))
}

function readParts({ pillar, rule, name, column, text, unit }: Cell, names: NameOfVariable): readonly Part[] | undefined {
  if (text === '') return column === COLOR ? [{ suffix: '-color', expect: () => ({ kind: 'nothing' }) }] : undefined
  if (pillar === 'depth') return readLevel(text)
  if (pillar === 'type' && unit === 'length') return readPair(text)
  const expect = readCell(text, unit) ?? readName(text, pillar, names, column === COLOR ? '-color' : '')
  if (!expect) return undefined
  if (column === COLOR) return [{ suffix: '-color', expect }]
  if (rule === ROLES) return [{ suffix: '-weight', expect }]
  if (pillar === 'state' && /^\d$/.test(name)) return [{ suffix: '', expect }, { suffix: '-solid', expect: onGround(expect) }]
  return [{ suffix: '', expect }]
}

function readName(text: string, pillar: string, names: NameOfVariable, suffix: string): Expect | undefined {
  if (!NAME.test(text)) return undefined
  const variable = `${names(text, pillar)}${suffix}`
  return (look) => look(variable)
}

function readPair(text: string): readonly Part[] | undefined {
  const [size, line, ...rest] = text.split(' / ').map((part) => readCell(part, 'length'))
  return size && line && rest.length === 0 ? [{ suffix: '-size', expect: size }, { suffix: '-line', expect: line }] : undefined
}

function claimFormula({ pillar, name, at, column, text }: Cell, names: NameOfVariable): Claim[] {
  const claim = { pillar, at, column, says: text, variable: names(`\`${name}\``, pillar) }
  const range = readRange(text)
  if (range.length > 0) return range.map(({ place, letter }) => ({ ...claim, place, expect: () => ({ kind: 'length', amount: letter }) }))
  const plain = readCell(text, 'length')
  if (plain) return [{ ...claim, place: {}, expect: plain }]
  const formula = WORDING.reduce((worded, [pattern, simple]) => worded.replace(pattern, simple), text)
  const finish = name === UNROUNDED ? (length: number) => length : Math.round
  const meaning = (read: (variable: string) => number): Meaning => ({ look: (symbol) => read(names(symbol, pillar)), snap: Math.round })
  evaluate(formula, meaning(() => 1))
  const expect: Expect = (look) => ({ kind: 'length', amount: finish(evaluate(formula, meaning((variable) => lengthOf(look, variable)))) })
  return SIZES.flatMap((size) => CORNERS.map((corners) => ({ ...claim, place: { size, corners }, expect })))
}
