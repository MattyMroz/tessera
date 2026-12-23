import { addDays, addMonths, monthOf, placeInWeek, WEEK, weeksOf, YEAR, type Bounds, type Span } from './calendar-days'
import { createNumberWriter, nameMonth, writeDay, writeMonth, type Habits } from './calendar-names'

export type View = 'days' | 'months' | 'years'

export type SheetCell = { readonly id: string; readonly text: string; readonly name: string; readonly isOutside: boolean }

export type Sheet = { readonly title: string; readonly columns: number; readonly rows: readonly (readonly SheetCell[])[] }


export type Stroke = { readonly key: string; readonly shiftKey: boolean }

const PAIR = 2
const DAY_LETTERS = 10
const YEAR_LETTERS = 4
const MONTHS_ON_SHEET: Readonly<Record<View, number>> = { days: 1, months: YEAR, years: YEAR * YEAR }

export const NEXT_VIEW: Readonly<Record<View, View>> = { days: 'months', months: 'years', years: 'days' }

export function createSheet(view: View, day: string, { locale, weekStart }: Habits): Sheet {
  const title = titleOf(view, day, locale)
  const write = createNumberWriter(locale)
  if (view === 'days') {
    const cell = (id: string): SheetCell => ({ id, text: write(Number(id.slice(-2))), name: writeDay(id, locale), isOutside: monthOf(id) !== monthOf(day) })
    return { title, columns: WEEK, rows: weeksOf(day, weekStart).map((week) => week.map(cell)) }
  }
  const [first] = edgesOf(view, day)
  const cells = Array.from({ length: YEAR }, (_, index): SheetCell => {
    const start = addMonths(dayIn(first), view === 'months' ? index : index * YEAR)
    if (view === 'months') return { id: monthOf(start), text: nameMonth(start, locale), name: writeMonth(start, locale), isOutside: false }
    return { id: start.slice(0, YEAR_LETTERS), text: write(yearOf(start)), name: write(yearOf(start)), isOutside: false }
  })
  return { title, columns: PAIR, rows: Array.from({ length: YEAR / PAIR }, (_, row) => cells.slice(row * PAIR, row * PAIR + PAIR)) }
}

export function titleOf(view: View, day: string, locale: string): string {
  if (view === 'days') return writeMonth(day, locale)
  const [first, last] = edgesOf(view, day).map((year) => createNumberWriter(locale)(Number(year)))
  return first === last ? `${first}` : `${first} – ${last}`
}

export function turnSheet(view: View, day: string, count: number): string {
  return addMonths(day, count * MONTHS_ON_SHEET[view])
}

export function canTurn(view: View, day: string, count: number, bounds: Bounds): boolean {
  const next = turnSheet(view, day, count)
  const [first, last] = edgesOf(view, next)
  return next !== day && !isBefore(last, bounds) && !isAfter(first, bounds)
}

export function isBeyond(id: string, bounds: Bounds): boolean {
  return isBefore(id, bounds) || isAfter(id, bounds)
}

export function holds([from, to]: Span, id: string): boolean {
  return id >= from.slice(0, id.length) && id <= to.slice(0, id.length)
}

export function dayIn(id: string): string {
  return `${id}-01-01`.slice(0, DAY_LETTERS)
}

export function findStop({ rows }: Sheet, focused: string | undefined, wanted: readonly (string | undefined)[]): string | undefined {
  const cells = rows.flat()
  const cellOf = (day: string | undefined): SheetCell | undefined => cells.find(({ id }) => day?.startsWith(id))
  return (cellOf(focused) ?? wanted.map(cellOf).find((cell) => cell && !cell.isOutside))?.id
}

export function moveByKey(view: View, day: string, { key, shiftKey }: Stroke, weekStart: number, ahead: 1 | -1): string | undefined {
  const isDays = view === 'days'
  const columns = isDays ? WEEK : PAIR
  const place = isDays ? placeInWeek(day, weekStart) : (view === 'months' ? Number(monthOf(day).slice(-2)) - 1 : yearOf(day)) % PAIR
  const steps = new Map([
    ['ArrowRight', ahead],
    ['ArrowLeft', -ahead],
    ['ArrowDown', columns],
    ['ArrowUp', -columns],
    ['Home', -place],
    ['End', columns - 1 - place],
  ])
  const sheets = new Map([
    ['PageDown', 1],
    ['PageUp', -1],
  ])
  const [step, sheet] = [steps.get(key), sheets.get(key)]
  if (step !== undefined) return isDays ? addDays(day, step) : addMonths(day, step * (view === 'months' ? 1 : YEAR))
  return sheet === undefined ? undefined : turnSheet(view, day, sheet * (isDays && shiftKey ? YEAR : 1))
}

function edgesOf(view: View, day: string): Span {
  if (view === 'days') return [monthOf(day), monthOf(day)]
  const [year, start] = [day.slice(0, YEAR_LETTERS), addMonths(dayIn(day.slice(0, YEAR_LETTERS)), -(yearOf(day) % YEAR) * YEAR)]
  return view === 'months' ? [year, year] : [start.slice(0, YEAR_LETTERS), addMonths(start, (YEAR - 1) * YEAR).slice(0, YEAR_LETTERS)]
}

function isBefore(id: string, { min }: Bounds): boolean {
  return min !== undefined && id < min.slice(0, id.length)
}

function isAfter(id: string, { max }: Bounds): boolean {
  return max !== undefined && id > max.slice(0, id.length)
}

function yearOf(day: string): number {
  return Number(day.slice(0, YEAR_LETTERS))
}
