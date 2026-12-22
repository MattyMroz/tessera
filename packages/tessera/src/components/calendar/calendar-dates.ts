// ── Constants ─────────────────────────────────────────────────────────────────

export const WEEK = 7
export const MONTHS = 12

const ROWS = 6
const SUNDAY = 7
const MONDAY = 1
const FIRST_WEEK_OF_ISO = 4
const MILLISECONDS_PER_DAY = 86_400_000
const DAY = /^(\d{4})-(\d{2})-(\d{2})$/
const LAST_YEAR = 9999
const MONTH_LETTERS = 7
const KNOWN_SUNDAY = '2023-01-01'
const KNOWN_YEAR = 2023
const FULL_DATE = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' } as const
const MONTH_AND_YEAR = { year: 'numeric', month: 'long' } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type DayParts = { readonly year: number; readonly month: number; readonly day: number }

export type Bounds = { readonly min?: string | undefined; readonly max?: string | undefined }

export type Span = readonly [from: string, to: string]

export type Band = { readonly start: number; readonly length: number }

export type WeekdayName = { readonly short: string; readonly long: string }

export type DayStroke = { readonly key: string; readonly shiftKey: boolean }

type WeekInfo = { readonly firstDay: number }

type LocaleWithWeeks = Intl.Locale & { readonly getWeekInfo?: () => WeekInfo; readonly weekInfo?: WeekInfo }

// ── Days ──────────────────────────────────────────────────────────────────────

function timeOf({ year, month, day }: DayParts): number {
  return new Date(0).setUTCFullYear(year, month - 1, day)
}

function textAt(time: number): string {
  return new Date(time).toISOString().slice(0, 10)
}

function parts(day: string): DayParts {
  const [, year = 0, month = 1, date = 1] = DAY.exec(day)?.map(Number) ?? []
  return { year, month, day: date }
}

export function dayText(day: DayParts): string {
  return textAt(timeOf(day))
}

export function readDay(text: string | null | undefined): DayParts | null {
  if (text == null || !DAY.test(text)) return null
  const read = parts(text)
  return dayText(read) === text ? read : null
}

export function addDays(day: string, count: number): string {
  const time = timeOf(parts(day)) + count * MILLISECONDS_PER_DAY
  const year = new Date(time).getUTCFullYear()
  return year < 1 || year > LAST_YEAR ? day : textAt(time)
}

export function daysInMonth(year: number, month: number): number {
  return new Date(timeOf({ year, month: month + 1, day: 0 })).getUTCDate()
}

export function addMonths(day: string, count: number): string {
  const { year, month, day: date } = parts(day)
  const at = year * MONTHS + month - 1 + count
  const to = { year: Math.floor(at / MONTHS), month: (at % MONTHS) + 1 }
  if (to.year < 1 || to.year > LAST_YEAR) return day
  return dayText({ ...to, day: Math.min(date, daysInMonth(to.year, to.month)) })
}

export function weekdayOf(day: string): number {
  return new Date(timeOf(parts(day))).getUTCDay()
}

export function todayText(now: Date): string {
  return dayText({ year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() })
}

export function isOutside(day: string, { min, max }: Bounds): boolean {
  return (min !== undefined && day < min) || (max !== undefined && day > max)
}

export function nearestDay(day: string, { min, max }: Bounds): string {
  if (min !== undefined && day < min) return min
  return max !== undefined && day > max ? max : day
}

export function spanOf(first: string, second: string): Span {
  return first <= second ? [first, second] : [second, first]
}

// ── Months ────────────────────────────────────────────────────────────────────

export function monthOf(day: string): string {
  return day.slice(0, MONTH_LETTERS)
}

export function firstDayOf(month: string): string {
  return `${month}-01`
}

export function lastDayOf(month: string): string {
  return addDays(addMonths(firstDayOf(month), 1), -1)
}

export function shiftMonth(month: string, count: number): string {
  return monthOf(addMonths(firstDayOf(month), count))
}

export function monthsApart(from: string, to: string): number {
  const [start, end] = [parts(firstDayOf(from)), parts(firstDayOf(to))]
  return (end.year - start.year) * MONTHS + end.month - start.month
}

export function weeksOf(month: string, weekStart: number): readonly (readonly string[])[] {
  const first = firstDayOf(month)
  const lead = (weekdayOf(first) - weekStart + WEEK) % WEEK
  return Array.from({ length: ROWS }, (_, row) => Array.from({ length: WEEK }, (_, column) => addDays(first, row * WEEK + column - lead)))
}

export function weekNumber(week: readonly string[], weekStart: number): number {
  const pivot = week[weekStart === MONDAY ? FIRST_WEEK_OF_ISO - 1 : WEEK - 1] ?? KNOWN_SUNDAY
  const first = dayText({ year: parts(pivot).year, month: 1, day: 1 })
  return Math.floor((timeOf(parts(pivot)) - timeOf(parts(first))) / MILLISECONDS_PER_DAY / WEEK) + 1
}

export function bandOf(week: readonly string[], month: string, [from, to]: Span): Band | null {
  const inside = week.flatMap((day, index) => (monthOf(day) === month && day >= from && day <= to ? [index] : []))
  const [start] = inside
  return start === undefined ? null : { start, length: inside.length }
}

export function dayAfter(day: string, { key, shiftKey }: DayStroke, weekStart: number, rtl: boolean): string | null {
  const forward = rtl ? -1 : 1
  const column = (weekdayOf(day) - weekStart + WEEK) % WEEK
  const months = shiftKey ? MONTHS : 1
  if (key === 'ArrowRight') return addDays(day, forward)
  if (key === 'ArrowLeft') return addDays(day, -forward)
  if (key === 'ArrowDown') return addDays(day, WEEK)
  if (key === 'ArrowUp') return addDays(day, -WEEK)
  if (key === 'Home') return addDays(day, -column)
  if (key === 'End') return addDays(day, WEEK - 1 - column)
  if (key === 'PageDown') return addMonths(day, months)
  return key === 'PageUp' ? addMonths(day, -months) : null
}

// ── Names ─────────────────────────────────────────────────────────────────────

const formats = new Map<string, Intl.DateTimeFormat>()

export function formatOf(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale} ${JSON.stringify(options)}`
  const known = formats.get(key)
  if (known) return known
  const made = new Intl.DateTimeFormat(locale, { ...options, calendar: 'gregory', timeZone: 'UTC' })
  formats.set(key, made)
  return made
}

export function writeDay(day: string, locale: string, options: Intl.DateTimeFormatOptions = FULL_DATE): string {
  return formatOf(locale, options).format(timeOf(parts(day)))
}

export function writeSpan([from, to]: Span, locale: string, options: Intl.DateTimeFormatOptions): string {
  return formatOf(locale, options).formatRange(timeOf(parts(from)), timeOf(parts(to)))
}

export function writeMonth(month: string, locale: string): string {
  return writeDay(firstDayOf(month), locale, MONTH_AND_YEAR)
}

export function monthNames(locale: string): readonly string[] {
  return Array.from({ length: MONTHS }, (_, index) => writeDay(dayText({ year: KNOWN_YEAR, month: index + 1, day: 1 }), locale, { month: 'long' }))
}

export function weekdayNames(locale: string, weekStart: number): readonly WeekdayName[] {
  return Array.from({ length: WEEK }, (_, index) => {
    const day = addDays(KNOWN_SUNDAY, weekStart + index)
    return { short: writeDay(day, locale, { weekday: 'short' }), long: writeDay(day, locale, { weekday: 'long' }) }
  })
}

export function weekStartOf(locale: string): number {
  const known: LocaleWithWeeks = new Intl.Locale(locale)
  const first = (known.getWeekInfo?.() ?? known.weekInfo)?.firstDay ?? MONDAY
  return first === SUNDAY ? 0 : first
}
