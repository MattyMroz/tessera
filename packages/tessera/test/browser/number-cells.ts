import { nameIn, type PillarTable } from './number-names'
import type { Place, Unit } from './number-words'
import { CORNERS, SIZES } from './open'

export type Cell = {
  readonly pillar: string
  readonly rule: string
  readonly table: string
  readonly row: string
  readonly name: string
  readonly column: string
  readonly text: string
  readonly at: string
  readonly unit: Unit
  readonly place: Place
}

type SortedCells = {
  readonly values: readonly Cell[]
  readonly described: readonly Cell[]
  readonly leftOut: readonly { readonly what: string; readonly cells: number; readonly reason: string }[]
}

const LEFT_OUT = [
  { rule: 'B4', first: 'Para', reason: 'colors.spec counts the contrast of every pair' },
  { rule: 'S1', first: 'Co', reason: 'states.spec looks at the elements in every state' },
  { rule: 'D1', first: 'od razu', reason: 'a change at once is the absence of motion, so it has no variable' },
  { rule: 'D4', first: '`side`', reason: 'the start is the edge of the thing itself, which is not a number' },
] as const

const MODES: Readonly<Record<string, Place>> = { Jasny: { mode: 'light' }, Ciemny: { mode: 'dark' } }
const PROSE: ReadonlySet<string> = new Set(['Co', 'Gdzie', 'Między czym'])
const TIME = 'ms'
const SHARE = /^[\d,]+ %$/
const STEP_OF_FAMILY = /^(`[a-z]+-)\d+`$/

export const FORMULA = 'Wzór'
export const COLOR = 'Kolor'

export function sortCells(tables: readonly PillarTable[]): SortedCells {
  const cells = tables.flatMap(cellsOf)
  const isLeftOut = (cell: Cell): boolean => LEFT_OUT.some((omission) => isAbout(omission, cell))
  return {
    values: cells.filter((cell) => !isLeftOut(cell) && !PROSE.has(cell.column)),
    described: cells.filter((cell) => !isLeftOut(cell) && PROSE.has(cell.column)),
    leftOut: LEFT_OUT.map((omission) => ({
      what: `${omission.rule} "${omission.first}"`,
      cells: cells.filter((cell) => isAbout(omission, cell)).length,
      reason: omission.reason,
    })),
  }
}

function isAbout({ rule, first }: (typeof LEFT_OUT)[number], cell: Cell): boolean {
  return cell.rule === rule && (cell.table === first || cell.row === first)
}

function cellsOf(sheet: PillarTable): Cell[] {
  const { pillar, rule, columns, rows } = sheet
  const steps = columns.filter((column) => isStep(placeOf(columns, column)))
  return rows.flatMap(({ line, cells }) => {
    const row = cells[0] ?? ''
    const textIn = (column: string): string => finishShare(sheet, row, column, cells[columns.indexOf(column)] ?? '')
    const isBare = textIn(FORMULA) === ''
    const isStepped = steps.some((column) => textIn(column) !== '')
    const hasMeaning = (column: string): boolean => textIn(column) !== '' || column === COLOR || (steps.includes(column) && isStepped)
    return columns.filter((column, index) => index > 0 && hasMeaning(column)).map((column) => {
      const place = placeOf(columns, column)
      const at = `docs/specification.md:${line} ${pillar}.${row.replaceAll('`', '')}`
      const unit = column === TIME ? 'time' : isStep(place) && !isBare ? 'length' : 'number'
      return { pillar, rule, table: columns[0] ?? '', row, name: nameIn(row) ?? row, column, text: textIn(column), at, unit, place }
    })
  })
}

function finishShare({ columns, rows }: PillarTable, row: string, column: string, text: string): string {
  const family = STEP_OF_FAMILY.exec(row)?.[1]
  if (family === undefined || !SHARE.test(text)) return text
  const first = rows.find(({ cells }) => cells[0]?.startsWith(family))?.cells[columns.indexOf(column)] ?? ''
  return [text, ...first.split(' % ').slice(1)].join(' ')
}

function placeOf(columns: readonly string[], column: string): Place {
  const size = SIZES.find((step) => step === column)
  const corners = CORNERS.find((step) => step === column)
  if (corners && columns.includes('none')) return { corners }
  return size ? { size } : (MODES[column] ?? {})
}

function isStep({ size, corners }: Place): boolean {
  return size !== undefined || corners !== undefined
}
