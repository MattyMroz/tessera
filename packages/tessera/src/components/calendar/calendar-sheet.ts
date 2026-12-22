import {
  addMonths,
  dayAfter,
  isOutside,
  MONTHS,
  monthOf,
  nearestDay,
  spanOf,
  WEEK,
  weeksOf,
  writeDay,
  writeMonth,
  type Bounds,
  type DayStroke,
  type Span,
} from './calendar-dates'

// ── Constants ─────────────────────────────────────────────────────────────────

export const VIEWS = ['days', 'months', 'years'] as const

const LETTERS = { days: 10, months: 7, years: 4 } as const
const MONTHS_IN = { days: 1, months: MONTHS, years: MONTHS * MONTHS } as const
const COLUMNS = 3
const ROWS = MONTHS / COLUMNS
const HALF = 0.5

// ── Types ─────────────────────────────────────────────────────────────────────

export type View = (typeof VIEWS)[number]

export type Cell = { readonly id: string; readonly text: string; readonly name: string; readonly outside: boolean }

export type Sheet = { readonly title: string; readonly rows: readonly (readonly Cell[])[] }

export type Place = { readonly locale: string; readonly weekStart: number }

export type Band = { readonly column: number; readonly start: number; readonly length: number; readonly opens: boolean; readonly closes: boolean }

// ── Ids ───────────────────────────────────────────────────────────────────────

export function idIn(day: string, view: View): string {
  return day.slice(0, LETTERS[view])
}

export function dayIn(id: string): string {
  return `${id}-01-01`.slice(0, LETTERS.days)
}

export function isBlocked(id: string, view: View, { min, max }: Bounds): boolean {
  return (min !== undefined && id < idIn(min, view)) || (max !== undefined && id > idIn(max, view))
}

export function inYear(day: string, year: string): string {
  return dayIn(`${year}${monthOf(day).slice(LETTERS.years)}`)
}

export function stopIn(months: readonly string[], wanted: readonly (string | null)[], bounds: Bounds): string {
  const shown = (day: string | null): day is string => day !== null && months.includes(monthOf(day)) && !isOutside(day, bounds)
  return wanted.find(shown) ?? nearestDay(dayIn(months[0] ?? ''), bounds)
}

// ── Sheets ────────────────────────────────────────────────────────────────────

function firstYear(day: string): number {
  return Math.floor(Number(idIn(day, 'years')) / MONTHS) * MONTHS
}

function block(cell: (index: number) => Cell): readonly (readonly Cell[])[] {
  return Array.from({ length: ROWS }, (_, row) => Array.from({ length: COLUMNS }, (_, column) => cell(row * COLUMNS + column)))
}

function digits(locale: string): Intl.NumberFormat {
  return new Intl.NumberFormat(locale, { useGrouping: false })
}

export function titleOf(view: View, day: string, locale: string): string {
  if (view === 'days') return writeMonth(monthOf(day), locale)
  const numbers = digits(locale)
  if (view === 'months') return numbers.format(Number(idIn(day, 'years')))
  const first = firstYear(day)
  return `${numbers.format(first)} – ${numbers.format(first + MONTHS - 1)}`
}

export function sheetOf(view: View, day: string, { locale, weekStart }: Place): Sheet {
  const title = titleOf(view, day, locale)
  const numbers = digits(locale)
  if (view === 'days') {
    const month = monthOf(day)
    const rows = weeksOf(month, weekStart).map((week) =>
      week.map((id) => ({ id, text: numbers.format(Number(id.slice(-2))), name: writeDay(id, locale), outside: monthOf(id) !== month })),
    )
    return { title, rows }
  }
  if (view === 'months') {
    const january = dayIn(idIn(day, 'years'))
    const rows = block((index) => {
      const id = monthOf(addMonths(january, index))
      return { id, text: writeDay(dayIn(id), locale, { month: 'short' }), name: writeMonth(id, locale), outside: false }
    })
    return { title, rows }
  }
  const rows = block((index) => {
    const year = firstYear(day) + index
    const text = numbers.format(year)
    return { id: String(year).padStart(LETTERS.years, '0'), text, name: text, outside: false }
  })
  return { title, rows }
}

export function turned(view: View, day: string, by: number): string {
  return addMonths(day, by * MONTHS_IN[view])
}

export function canTurn(view: View, day: string, by: number, bounds: Bounds): boolean {
  const next = turned(view, day, by)
  if (next === day) return false
  if (view === 'days') return !isBlocked(monthOf(next), 'months', bounds)
  const nearest = view === 'months' ? Number(idIn(next, 'years')) : firstYear(next) + (by > 0 ? 0 : MONTHS - 1)
  return !isBlocked(String(nearest).padStart(LETTERS.years, '0'), 'years', bounds)
}

// ── Keys ──────────────────────────────────────────────────────────────────────

export function idAfter(view: View, id: string, stroke: DayStroke, weekStart: number, rtl: boolean): string | null {
  if (view === 'days') return dayAfter(id, stroke, weekStart, rtl)
  const unit = view === 'months' ? 1 : MONTHS
  const index = view === 'months' ? Number(id.slice(-2)) - 1 : Number(id) % MONTHS
  const column = index % COLUMNS
  const forward = rtl ? -1 : 1
  const steps: Readonly<Record<string, number>> = {
    ArrowRight: forward,
    ArrowLeft: -forward,
    ArrowDown: COLUMNS,
    ArrowUp: -COLUMNS,
    Home: -column,
    End: COLUMNS - 1 - column,
    PageDown: MONTHS,
    PageUp: -MONTHS,
  }
  const step = Object.hasOwn(steps, stroke.key) ? steps[stroke.key] : undefined
  return step === undefined ? null : idIn(addMonths(dayIn(id), step * unit), view)
}

// ── Bands ─────────────────────────────────────────────────────────────────────

export function bandIn(row: readonly (Cell | null)[], [from, to]: Span, ends: Span): Band | null {
  const inside = row.flatMap((cell, column) => (cell && cell.id >= from && cell.id <= to ? [column] : []))
  const [column] = inside
  if (column === undefined || row.length !== WEEK) return null
  const covered = (id: string | undefined): boolean => id === ends[0] || id === ends[1]
  const opens = covered(row[column]?.id)
  const closes = covered(row[column + inside.length - 1]?.id)
  const start = opens ? HALF : 0
  const length = inside.length - start - (closes ? HALF : 0)
  return length <= HALF ? null : { column, start, length, opens, closes }
}

export function previewOf(anchor: string | null, over: string | null, chosen: Span | null): Span | null {
  if (anchor === null) return chosen
  return spanOf(anchor, over ?? anchor)
}
