import { evaluate, readNumber } from './number-formulas'
import { nameIn, variableOf, type PillarTable } from './number-names'
import { lengthOf, type Claim, type Expect, type Place } from './number-words'
import { SIZES } from './open'
import { LETTER_SIZE } from './pillar-values'

type Step = { readonly place: Place; readonly letter: number }
type Role = { readonly name: string; readonly capitals: boolean; readonly steps: readonly Step[] }
type Rule = { readonly name: string; readonly text: string; readonly at: string }
type Covers = (role: Role, letter: number) => boolean

const BETWEEN = /^(\d+) do (\d+) z szerokością okna$/
const LINE_BY_SIZE = /^linia (do|powyżej) (\d+) px$/
const LINE_OF_ROLE = /^linia `([\w-]+)`$/
const LINE_AROUND = 'linia tekstu, w którym stoi'
const SPACING = 'odstęp liter w em (wzór autora Intera)'
const SPACING_OF_CAPITALS = 'odstęp liter wersalików w em'
const NOT_IN_INTER = 'code'
const SPACING_SLACK = 0.0005 * LETTER_SIZE

export const NARROW = 320
export const WIDE = 2400

export function readRange(text: string): readonly Step[] {
  const [, least, most] = BETWEEN.exec(text) ?? []
  if (least === undefined || most === undefined) return []
  return [
    { place: { width: NARROW }, letter: Number(least) },
    { place: { width: WIDE }, letter: Number(most) },
  ]
}

export function readRoles({ columns, rows }: PillarTable): Role[] {
  return rows.map(({ cells }) => {
    const formula = cells[columns.indexOf('Wzór')] ?? ''
    const sized = SIZES.flatMap((size) => {
      const letter = readNumber(cells[columns.indexOf(size)]?.split(' / ')[0] ?? '')
      return letter === undefined ? [] : [{ place: { size }, letter }]
    })
    return { name: nameIn(cells[0]) ?? '', capitals: formula.includes('wersaliki'), steps: [...sized, ...readRange(formula)] }
  })
}

export function claimLetters({ name, text, at }: Rule, roles: readonly Role[], ruleNames: readonly string[]): Claim[] {
  const covers = coverageOf(name, ruleNames)
  const isLine = name.startsWith('linia ')
  return roles.flatMap((role) => {
    const letters = `--ts-type-${role.name}-size`
    const expect = isLine ? expectLine(text, letters) : expectSpacing(text, letters)
    const variable = variableOf('type', `${role.name}-${isLine ? 'line' : 'spacing'}`)
    const claim = { pillar: 'type', at, column: role.name, says: text, variable, expect, slack: isLine ? 0 : SPACING_SLACK }
    return role.steps.filter(({ letter }) => covers(role, letter)).map(({ place }) => ({ ...claim, place }))
  })
}

function coverageOf(rule: string, rules: readonly string[]): Covers {
  const withOwnRule = new Set(rules.flatMap((name) => LINE_OF_ROLE.exec(name)?.[1] ?? []))
  const [, side, limit] = LINE_BY_SIZE.exec(rule) ?? []
  if (side !== undefined) return ({ name }, letter) => !withOwnRule.has(name) && letter <= Number(limit) === (side === 'do')
  const only = LINE_OF_ROLE.exec(rule)?.[1]
  if (only !== undefined) return ({ name }) => name === only
  if (rule === SPACING_OF_CAPITALS) return ({ capitals }) => capitals
  if (rule === SPACING) return ({ name, capitals }) => !capitals && name !== NOT_IN_INTER
  return () => false
}

function expectLine(text: string, letters: string): Expect {
  if (text === LINE_AROUND) return (look) => look('--ts-type-body-line')
  evaluateLetter(text, 1)
  return (look) => ({ kind: 'length', amount: Math.round(evaluateLetter(text, lengthOf(look, letters))) })
}

function expectSpacing(text: string, letters: string): Expect {
  evaluateLetter(text, 1)
  return (look) => ({ kind: 'length', amount: evaluateLetter(text, lengthOf(look, letters)) * LETTER_SIZE })
}

function evaluateLetter(text: string, size: number): number {
  return evaluate(text, {
    snap: (length) => length,
    look: (symbol) => {
      if (symbol !== 'wielkość') throw new Error(`"${text}" has the word "${symbol}", which this test cannot read`)
      return size
    },
  })
}
