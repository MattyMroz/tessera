import type { Block, Domain } from './block-table'
import { CONTENTS, MECHANISM, STATES, type Mark } from './selectors'

export type BuiltBlock = {
  readonly type: Omit<Block, 'name'>
  readonly marks: readonly Mark[]
  readonly variables: readonly string[]
}

type Names = ReadonlySet<string>
type Problem = { readonly thing: string; readonly text: string; readonly isOpen: boolean }

type Axis = {
  readonly name: string
  readonly table: Domain
  readonly type: Domain
  readonly own: readonly string[]
  readonly shared: readonly string[]
  readonly needsRules: boolean
}

const LEVELS: ReadonlySet<string | undefined> = new Set(['in', 'free'])
const DATA = 'data-'
const PLACE = 'data-place'
const AXIS_VARIABLE = '--ts-axis-'
const CONTENT = 'children'
const NAME_OF_CONTENT = 'label'

export function compareBlock(block: Block, built: BuiltBlock, pillarMarks: readonly Mark[], later: readonly string[]): string[] {
  const problems = [...comparePlaces(block, built), ...compareAxes(block, built, pillarMarks)]
  const waiting = later.filter((key) => key.startsWith(`${block.name}.`)).map((key) => key.slice(block.name.length + 1))
  const open = new Set(problems.filter(({ isOpen }) => isOpen).map(({ thing }) => thing))
  return [
    ...problems.filter(({ thing, isOpen }) => !(isOpen && waiting.includes(thing))).map(({ thing, text }) => `${block.name}.${thing}: ${text}`),
    ...waiting.filter((thing) => !open.has(thing)).map((thing) => `${block.name}.${thing}: the stylesheet has it, so take it off the list of later things`),
  ]
}

export function findMarksOfNobody(marks: readonly Mark[], blocks: readonly Block[]): string[] {
  const isKnown = ({ attribute, value }: Mark): boolean =>
    blocks.some(({ axes }) => {
      const domain = axes.get(attribute.slice(DATA.length))
      return domain !== undefined && (value === undefined || domain.literals.has(value))
    })
  return marks.filter((mark) => mark.block === undefined && isAboutAxis(mark) && !isKnown(mark)).map(({ attribute, value }) => `no block has ${attribute}${value === undefined ? '' : `='${value}'`}`)
}

function comparePlaces({ name, like, places }: Block, { type, marks }: BuiltBlock): Problem[] {
  const slots = marks.filter(({ attribute }) => attribute === 'data-slot').flatMap(({ block, value = '' }) => (block === name || (block === like && places.has(value)) ? [value] : []))
  const typed = [...type.places].flatMap((place) => (place !== CONTENT ? [place] : places.has(NAME_OF_CONTENT) ? [NAME_OF_CONTENT] : []))
  return compareNames('place', places, new Set(typed), new Set(slots))
}

function compareAxes({ name, axes }: Block, { type, marks, variables }: BuiltBlock, pillarMarks: readonly Mark[]): Problem[] {
  const own = marks.filter((mark) => mark.block === name && isAboutAxis(mark))
  const shared = pillarMarks.filter((mark) => axes.has(mark.attribute.slice(DATA.length)) && isAboutAxis(mark))
  const written = new Set(variables.filter((variable) => variable.startsWith(AXIS_VARIABLE)).map((variable) => variable.slice(AXIS_VARIABLE.length)))
  const ruled = new Set([...own, ...shared].map(({ attribute }) => attribute.slice(DATA.length)))
  const values = [...axes].flatMap(([axis, table]) => {
    const typed = type.axes.get(axis)
    if (!typed) return []
    return compareValues({ name: axis, table, type: typed, own: valuesOf(axis, own), shared: valuesOf(axis, shared), needsRules: ruled.has(axis) && !written.has(axis) })
  })
  return [...compareNames('axis', new Set(axes.keys()), new Set(type.axes.keys()), new Set([...ruled, ...written])), ...values]
}

function isAboutAxis({ attribute, value }: Mark): boolean {
  if (attribute === PLACE) return !LEVELS.has(value)
  return attribute.startsWith(DATA) && ![STATES, MECHANISM, CONTENTS].some((words) => words.has(attribute))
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
    return [{ thing, text: `the ${kind} is in the ${has.join(' and the ')}, but not in the ${lacks.join(' and the ')}`, isOpen: table.has(thing) && !stylesheet.has(thing) }]
  })
}

function compareValues({ name, table, type, own, shared, needsRules }: Axis): Problem[] {
  const problem = (text: string): Problem => ({ thing: name, text, isOpen: false })
  const isClosed = table.literals.size > 0 || table.kinds.has('flag')
  const unknown = [...new Set(own)].filter((value) => isClosed && !table.literals.has(value))
  const open = [...table.literals].filter((value) => !type.literals.has(value) && !own.includes(value))
  const started = { ...table, literals: new Set([...table.literals].filter((value) => !open.includes(value))) }
  const unused = [...started.literals].filter((value) => needsRules && !own.includes(value) && !shared.includes(value))
  const isStyled = unused.length <= (started.literals.size > 1 ? 1 : 0)
  return [
    ...open.map((value) => ({ thing: `${name}=${value}`, text: 'the value is in the table, but not in the type and the stylesheet', isOpen: true })),
    ...(describe(started) === describe(type) ? [] : [problem(`the table takes ${describe(started)}, the type takes ${describe(type)}`)]),
    ...(unknown.length === 0 ? [] : [problem(`the stylesheet knows ${unknown.join(', ')}, the table does not`)]),
    ...(isStyled ? [] : [problem(`no rule for ${unused.join(', ')}; only one value may be the look without a rule`)]),
  ]
}

function describe({ literals, items, kinds }: Domain): string {
  return [...[...literals].toSorted(), ...[...items].toSorted().map((item) => `${item} in a list`), ...[...kinds].toSorted().map((kind) => `a ${kind}`)].join(', ')
}
