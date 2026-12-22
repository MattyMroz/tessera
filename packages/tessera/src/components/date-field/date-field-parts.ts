import { daysInMonth, dayText, formatOf, MONTHS, readDay } from '../calendar/calendar-dates'

// ── Constants ─────────────────────────────────────────────────────────────────

export const PART_NAMES = ['year', 'month', 'day', 'hour', 'minute', 'dayPeriod'] as const

const HALF_DAY = 12
const AFTERNOON = 13
const LAST_HOUR = 23
const LAST_MINUTE = 59
const LAST_YEAR = 9999
const LONGEST_MONTH = 31
const LEAP_YEAR = 2024
const CENTURY = 100
const THIS_MILLENNIUM = 2000
const TWO_DIGITS = 2
const YEAR_DIGITS = 4
const DECIMAL = 10
const PAGES: Readonly<Record<PartName, number>> = { year: 10, month: 3, day: 7, hour: 6, minute: 15, dayPeriod: 1 }
const RIGHT_TO_LEFT_MARK = '\u200f'
const NO_PERIOD = '––'
const IDEOGRAPH = /\p{Script=Han}|\p{Script=Hangul}/u
const ISO = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}):(\d{2}))?/
const DATE_PIECES = { year: 'numeric', month: '2-digit', day: '2-digit', numberingSystem: 'latn' } as const
const TIME_PIECES = { ...DATE_PIECES, hour: '2-digit', minute: '2-digit' } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type PartName = (typeof PART_NAMES)[number]

export type Draft = { readonly [Name in PartName]?: number }

export type Piece = { readonly name: PartName; readonly text?: undefined } | { readonly name?: undefined; readonly text: string }

export type Periods = readonly [am: string, pm: string] | null

export type Pattern = {
  readonly pieces: readonly Piece[]
  readonly names: readonly PartName[]
  readonly direction: 'ltr' | 'rtl'
  readonly periods: Periods
}

export type Limits = { readonly min: number; readonly max: number }

export type Typed = { readonly text: string; readonly value: number | undefined; readonly full: boolean }

type Clock = Pick<Pattern, 'names' | 'periods'>

// ── Pattern ───────────────────────────────────────────────────────────────────

function isPart(type: string): type is PartName {
  return PART_NAMES.some((name) => name === type)
}

function piecesAt(hour: number, locale: string, withTime: boolean): Intl.DateTimeFormatPart[] {
  return formatOf(locale, withTime ? TIME_PIECES : DATE_PIECES).formatToParts(Date.UTC(LEAP_YEAR, 0, 1, hour))
}

function periodAt(hour: number, locale: string): string {
  return piecesAt(hour, locale, true).find(({ type }) => type === 'dayPeriod')?.value ?? ''
}

export function patternOf(locale: string, withTime: boolean): Pattern {
  const found = piecesAt(HALF_DAY, locale, withTime)
  const pieces = found.map(({ type, value }): Piece => (isPart(type) ? { name: type } : { text: value }))
  const names = pieces.flatMap(({ name }) => (name === undefined ? [] : [name]))
  return {
    pieces,
    names,
    direction: found.some(({ type, value }) => type === 'literal' && value.includes(RIGHT_TO_LEFT_MARK)) ? 'rtl' : 'ltr',
    periods: names.includes('dayPeriod') ? [periodAt(0, locale), periodAt(AFTERNOON, locale)] : null,
  }
}

export function partLabel(name: PartName, locale: string): string {
  return new Intl.DisplayNames(locale, { type: 'dateTimeField' }).of(name) ?? name
}

export function digitsOf(name: PartName): number {
  return name === 'year' ? YEAR_DIGITS : TWO_DIGITS
}

export function blankOf(name: PartName, locale: string): string {
  if (name === 'dayPeriod') return NO_PERIOD
  const [letter = ''] = partLabel(name, locale)
  return IDEOGRAPH.test(letter) ? letter : letter.repeat(digitsOf(name))
}

// ── Values ────────────────────────────────────────────────────────────────────

export function limitsOf(name: PartName, draft: Draft, periods: Periods): Limits {
  if (name === 'year') return { min: 1, max: LAST_YEAR }
  if (name === 'month') return { min: 1, max: MONTHS }
  if (name === 'day') return { min: 1, max: draft.month === undefined ? LONGEST_MONTH : daysInMonth(draft.year ?? LEAP_YEAR, draft.month) }
  if (name === 'hour') return periods ? { min: 1, max: HALF_DAY } : { min: 0, max: LAST_HOUR }
  return { min: 0, max: name === 'minute' ? LAST_MINUTE : 1 }
}

export function draftOf(value: string, periods: Periods): Draft {
  const [, date, hours, minutes] = ISO.exec(value) ?? []
  const day = readDay(date)
  if (!day) return {}
  if (hours === undefined || minutes === undefined) return day
  const hour = Number(hours)
  if (!periods) return { ...day, hour, minute: Number(minutes) }
  return { ...day, hour: hour % HALF_DAY || HALF_DAY, minute: Number(minutes), dayPeriod: hour < HALF_DAY ? 0 : 1 }
}

export function valueOf(draft: Draft, { names, periods }: Clock): string {
  const { year, month, day, hour, minute, dayPeriod } = draft
  if (year === undefined || month === undefined || day === undefined) return ''
  const date = dayText({ year, month, day: Math.min(day, daysInMonth(year, month)) })
  if (!names.includes('hour')) return date
  if (hour === undefined || minute === undefined || (periods && dayPeriod === undefined)) return ''
  const hours = periods ? (hour % HALF_DAY) + (dayPeriod ?? 0) * HALF_DAY : hour
  return `${date}T${[hours, minute].map((part) => String(part).padStart(TWO_DIGITS, '0')).join(':')}`
}

export function isBlank(draft: Draft): boolean {
  return PART_NAMES.every((name) => draft[name] === undefined)
}

export function withPart(draft: Draft, name: PartName, value: number | undefined): Draft {
  const next: { [Name in PartName]?: number } = { ...draft }
  if (value === undefined) delete next[name]
  else next[name] = value
  if (next.day !== undefined && name !== 'day') next.day = Math.min(next.day, limitsOf('day', next, null).max)
  return next
}

export function writePart(name: PartName, value: number, periods: Periods): string {
  if (name === 'dayPeriod') return periods?.[value === 0 ? 0 : 1] ?? ''
  return String(value).padStart(digitsOf(name), '0')
}

// ── Typing ────────────────────────────────────────────────────────────────────

export function typeDigit(name: PartName, before: string, digit: string, { min, max }: Limits): Typed {
  const fits = before.length < digitsOf(name) && Number(before + digit) <= max
  const text = fits ? before + digit : digit
  const value = Number(text)
  const full = text.length === digitsOf(name) || value * DECIMAL > max
  return { text, value: value < min || (name === 'year' && !full) ? undefined : value, full }
}

export function yearFrom(text: string): number | undefined {
  const year = Number(text)
  if (text === '' || Number.isNaN(year)) return undefined
  return year < CENTURY ? year + THIS_MILLENNIUM : year
}

export function periodFrom(letter: string, periods: Periods): number | undefined {
  const found = periods?.findIndex((period) => period.toLocaleLowerCase().startsWith(letter.toLocaleLowerCase())) ?? -1
  return found === -1 ? undefined : found
}

export function stepPart(value: number | undefined, by: number, { min, max }: Limits, start: number): number {
  if (value === undefined) return Math.min(max, Math.max(min, start))
  const count = max - min + 1
  return ((((value - min + by) % count) + count) % count) + min
}

export function stepOf(name: PartName, key: string): number {
  if (key === 'ArrowUp') return 1
  if (key === 'ArrowDown') return -1
  if (key === 'PageUp') return PAGES[name]
  return key === 'PageDown' ? -PAGES[name] : 0
}

export function readPasted(text: string, { names, periods }: Clock): Draft {
  const source = text.trim()
  if (ISO.test(source)) return draftOf(source, periods)
  const numbers = source.match(/\d+/g) ?? []
  const read = names
    .filter((name) => name !== 'dayPeriod')
    .reduce<Draft>((draft, name, index) => {
      const digits = numbers[index] ?? ''
      const value = name === 'year' ? yearFrom(digits) : digits === '' ? undefined : Number(digits)
      const { min, max } = limitsOf(name, {}, periods)
      return value === undefined || value < min || value > max ? draft : withPart(draft, name, value)
    }, {})
  const [letter] = /\p{L}/u.exec(source) ?? []
  const period = letter === undefined ? undefined : periodFrom(letter, periods)
  return period === undefined ? read : { ...read, dayPeriod: period }
}
