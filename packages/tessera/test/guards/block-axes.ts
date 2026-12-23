import type { Block, Domain } from './block-table'
import { MECHANISM, STATES, type Mark } from './selectors'

export type BuiltBlock = {
  readonly type: Omit<Block, 'name'>
  readonly marks: readonly Mark[]
  readonly variables: readonly string[]
}

type Names = ReadonlySet<string>
type Problem = { readonly thing: string; readonly text: string; readonly isAbsent: boolean }

const LEVELS: ReadonlySet<string | undefined> = new Set(['in', 'free'])
const DATA = 'data-'
const PLACE = 'data-place'
const AXIS_VARIABLE = '--ts-axis-'
const CONTENT = 'children'
const NAME_OF_CONTENT = 'label'

export function compareBlock(block: Block, built: BuiltBlock, pillarMarks: readonly Mark[], later: readonly string[]): string[] {
  const problems = [...comparePlaces(block, built), ...compareAxes(block, built, pillarMarks)]
  const waiting = later.filter((key) => key.startsWith(`${block.name}.`)).map((key) => key.slice(block.name.length + 1))
  const absent = new Set(problems.filter(({ isAbsent }) => isAbsent).map(({ thing }) => thing))
  return [
    ...problems.filter(({ thing, isAbsent }) => !(isAbsent && waiting.includes(thing))).map(({ thing, text }) => `${block.name}.${thing}: ${text}`),
    ...waiting.filter((thing) => !absent.has(thing)).map((thing) => `${block.name}.${thing}: this is started, so take it off the list of later things`),
  ]
}

function comparePlaces({ name, places }: Block, { type, marks }: BuiltBlock): Problem[] {
  const slots = marks.filter(({ block, attribute }) => block === name && attribute === 'data-slot').map(({ value = '' }) => value.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase()))
  const typed = [...type.places].flatMap((place) => (place !== CONTENT ? [place] : places.has(NAME_OF_CONTENT) ? [NAME_OF_CONTENT] : []))
  return compareNames('place', places, new Set(typed), new Set(slots))
}

function compareAxes({ name, axes }: Block, { type, marks, variables }: BuiltBlock, pillarMarks: readonly Mark[]): Problem[] {
  const own = marks.filter((mark) => mark.block === name && isAboutAxis(mark))
  const shared = pillarMarks.filter((mark) => axes.has(mark.attribute.slice(DATA.length)) && isAboutAxis(mark))
  const written = variables.filter((variable) => variable.startsWith(AXIS_VARIABLE)).map((variable) => variable.slice(AXIS_VARIABLE.length))
  const styled = new Set([...[...own, ...shared].map(({ attribute }) => attribute.slice(DATA.length)), ...written])
  const values = [...axes].flatMap(([axis, domain]) => compareValues(axis, domain, type.axes.get(axis), valuesOf(axis, own), valuesOf(axis, shared)))
  return [...compareNames('axis', new Set(axes.keys()), new Set(type.axes.keys()), styled), ...values]
}

function isAboutAxis({ attribute, value }: Mark): boolean {
  if (attribute === PLACE) return !LEVELS.has(value)
  return attribute.startsWith(DATA) && !STATES.has(attribute) && !MECHANISM.has(attribute)
}

function valuesOf(axis: string, marks: readonly Mark[]): string[] {
  return marks.filter(({ attribute }) => attribute === `${DATA}${axis}`).flatMap(({ value }) => value ?? [])
}

function compareNames(kind: string, table: Names, type: Names, stylesheet: Names): Problem[] {
  const sides = { table, type, stylesheet }
  return [...new Set([...table, ...type, ...stylesheet])].flatMap((thing) => {
    const has = Object.entries(sides).flatMap(([side, names]) => (names.has(thing) ? [side] : []))
    const lacks = Object.keys(sides).filter((side) => !has.includes(side))
    if (lacks.length === 0) return []
    return [{ thing, text: `the ${kind} is in the ${has.join(' and the ')}, but not in the ${lacks.join(' and the ')}`, isAbsent: has.join() === 'table' }]
  })
}

function compareValues(axis: string, table: Domain, type: Domain | undefined, own: readonly string[], shared: readonly string[]): Problem[] {
  if (!type) return []
  const problem = (text: string): Problem => ({ thing: axis, text, isAbsent: false })
  const isClosed = table.literals.size > 0 || table.kinds.has('flag')
  const unknown = [...new Set(own)].filter((value) => isClosed && !table.literals.has(value))
  const unused = [...table.literals].filter((value) => !own.includes(value) && !shared.includes(value))
  const isStyled = unused.length <= (table.literals.size > 1 ? 1 : 0)
  return [
    ...(describe(table) === describe(type) ? [] : [problem(`the table takes ${describe(table)}, the type takes ${describe(type)}`)]),
    ...(unknown.length === 0 ? [] : [problem(`the stylesheet knows ${unknown.join(', ')}, the table does not`)]),
    ...(isStyled ? [] : [problem(`no rule for ${unused.join(', ')}; only one value may be the look without a rule`)]),
  ]
}

function describe({ literals, items, kinds }: Domain): string {
  return [...[...literals].toSorted(), ...[...items].toSorted().map((item) => `${item} in a list`), ...[...kinds].toSorted().map((kind) => `a ${kind}`)].join(', ')
}
