import {
  daysInMonth,
  dayText,
  formatOf,
  isOutside,
  monthNames,
  MONTHS,
  plainSpaces,
  readDay,
  spanOf,
  writeDay,
  writeSpan,
  type Bounds,
  type Span,
} from '../calendar/calendar-dates'

// ── Constants ─────────────────────────────────────────────────────────────────

export const PART_NAMES = ['year', 'month', 'day', 'hour', 'minute', 'dayPeriod'] as const

export const QUARTER = 15

export const RANGE_MONTHS = 2

const HALF_DAY = 12
const AFTERNOON = 13
const LAST_HOUR = 23
const LAST_MINUTE = 59
const MINUTES = 60
const FIRST_FULL_YEAR = 1000
const LAST_YEAR = 9999
const LONGEST_MONTH = 31
const LEAP_YEAR = 2024
const CENTURY = 100
const THIS_MILLENNIUM = 2000
const TWO_DIGITS = 2
const YEAR_DIGITS = 4
const DATE_LETTERS = 10
const WIDE_DAY = 28
const WIDE_TIME = '22:48'
const DECIMAL = 10
const PAGES: Readonly<Record<PartName, number>> = { year: 10, month: 3, day: 7, hour: 6, minute: 15, dayPeriod: 1 }
const RIGHT_TO_LEFT_MARK = '\u200f'
const NO_PERIOD = '––'
const LIST_COMMA = /[,،、]/u
const RANGE_GLYPH = /\s*[^\s.\u200f]+\s*/u
const IDEOGRAPH = /\p{Script=Han}|\p{Script=Hangul}/u
const OTHER_DIGIT = /(?![0-9])\p{Nd}/gu
const ANY_DIGIT = /\p{Nd}/u
const ISO = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}):(\d{2}))?/
const DATE_PIECES = { year: 'numeric', month: '2-digit', day: '2-digit', numberingSystem: 'latn' } as const
const TIME_PIECES = { ...DATE_PIECES, hour: '2-digit', minute: '2-digit' } as const
const SHORT_TIME = { timeStyle: 'short' } as const
const SHORT_DATE = { dateStyle: 'medium' } as const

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

export type Ends = readonly [from: Draft, to: Draft]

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
  const pieces = found.map(({ type, value }): Piece => (isPart(type) ? { name: type } : { text: plainSpaces(value) }))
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

function digitsOf(name: PartName): number {
  return name === 'year' ? YEAR_DIGITS : TWO_DIGITS
}

export function blankOf(name: PartName, locale: string): string {
  if (name === 'dayPeriod') return NO_PERIOD
  const [letter = ''] = partLabel(name, locale)
  return IDEOGRAPH.test(letter) ? letter : letter.repeat(digitsOf(name))
}

export function markOf(text: string): string {
  return text.replace(LIST_COMMA, '')
}

export function roomOf(name: PartName, periods: Periods): string {
  return name === 'dayPeriod' ? (periods ?? []).join('\n') : '0'.repeat(digitsOf(name))
}

// ── Values ────────────────────────────────────────────────────────────────────

function lastDayIn({ year, month }: Draft): number {
  if (month === undefined) return LONGEST_MONTH
  return daysInMonth(year === undefined || year < FIRST_FULL_YEAR ? LEAP_YEAR : year, month)
}

export function limitsOf(name: PartName, draft: Draft, periods: Periods): Limits {
  if (name === 'year') return { min: 1, max: LAST_YEAR }
  if (name === 'month') return { min: 1, max: MONTHS }
  if (name === 'day') return { min: 1, max: lastDayIn(draft) }
  if (name === 'hour') return periods ? { min: 1, max: HALF_DAY } : { min: 0, max: LAST_HOUR }
  return { min: 0, max: name === 'minute' ? LAST_MINUTE : 1 }
}

export function draftOf(value: string, periods: Periods): Draft {
  const [, date, hours, minutes] = ISO.exec(value) ?? []
  const day = readDay(date)
  if (!day) return {}
  return hours === undefined || minutes === undefined ? day : withTime(day, `${hours}:${minutes}`, periods)
}

export function valueOf(draft: Draft, { names, periods }: Clock): string {
  const { year, month, day } = draft
  if (year === undefined || year < FIRST_FULL_YEAR || month === undefined || day === undefined) return ''
  const date = dayText({ year, month, day })
  if (!names.includes('hour')) return date
  const time = draftTime(draft, periods)
  return time === '' ? '' : `${date}T${time}`
}

export function dayOf(value: string): string {
  return value.slice(0, DATE_LETTERS)
}

export function timeOf(value: string): string {
  return value.slice(DATE_LETTERS + 1)
}

export function isBlank(draft: Draft): boolean {
  return PART_NAMES.every((name) => draft[name] === undefined)
}

export function withPart(draft: Draft, name: PartName, value: number | undefined): Draft {
  const next: { [Name in PartName]?: number } = { ...draft }
  if (value === undefined) delete next[name]
  else next[name] = value
  if (next.day !== undefined && name !== 'day') next.day = Math.min(next.day, lastDayIn(next))
  return next
}

export function writePart(name: PartName, value: number | undefined, periods: Periods): string {
  if (value === undefined) return ''
  if (name === 'dayPeriod') return periods?.[value === 0 ? 0 : 1] ?? ''
  return String(value).padStart(digitsOf(name), '0')
}

export function spokenPart(name: PartName, value: number | undefined, locale: string, periods: Periods): string {
  const text = writePart(name, value, periods)
  const month = name === 'month' && value !== undefined ? monthNames(locale)[value - 1] : undefined
  if (text === '') return blankOf(name, locale)
  return month === undefined ? text : `${text}, ${month}`
}

export function writeDraft(draft: Draft, { pieces, names, periods }: Pattern): string {
  if (names.some((name) => draft[name] === undefined)) return ''
  return pieces.map(({ name, text }) => (name === undefined ? text : writePart(name, draft[name], periods))).join('')
}

export function isOff(value: string, bounds: Bounds, isDisabled: ((day: string) => boolean) | undefined): boolean {
  const day = dayOf(value)
  return day !== '' && (isOutside(day, bounds) || isDisabled?.(day) === true)
}

// ── Ranges ────────────────────────────────────────────────────────────────────

export function spanIn([from, to]: Ends, pattern: Pattern): Span | null {
  const [first, last] = [valueOf(from, pattern), valueOf(to, pattern)]
  return first === '' || last === '' || first > last ? null : [first, last]
}

export function endsOf(span: Span | null): Ends {
  return span ? [draftOf(span[0], null), draftOf(span[1], null)] : [{}, {}]
}

export function sameSpan(one: Span | null, other: Span | null): boolean {
  return one === other || (one !== null && other !== null && one.join() === other.join())
}

export function inOrder(ends: Ends, pattern: Pattern): Ends {
  const [first, last] = [valueOf(ends[0], pattern), valueOf(ends[1], pattern)]
  return first === '' || last === '' ? ends : endsOf(spanOf(first, last))
}

// ── Times ─────────────────────────────────────────────────────────────────────

function clockText(hour: number, minute: number): string {
  return [hour, minute].map((part) => String(part).padStart(TWO_DIGITS, '0')).join(':')
}

function minutesOf(time: string): number {
  const [hour = 0, minute = 0] = time.split(':').map(Number)
  return hour * MINUTES + minute
}

export function timesOf(step: number, own: string): readonly string[] {
  const count = Math.ceil(((LAST_HOUR + 1) * MINUTES) / step)
  const times = Array.from({ length: count }, (_, index) => clockText(Math.floor((index * step) / MINUTES), (index * step) % MINUTES))
  return own === '' || times.includes(own) ? times : [...times, own].toSorted()
}

export function timeFrom(now: Date, step: number): string {
  const times = timesOf(step, '')
  return times.find((time) => minutesOf(time) >= now.getHours() * MINUTES + now.getMinutes()) ?? times.at(-1) ?? ''
}

export function withTime(draft: Draft, time: string, periods: Periods): Draft {
  const total = minutesOf(time)
  const hour = Math.floor(total / MINUTES)
  const day = { ...draft, minute: total % MINUTES }
  return periods ? { ...day, hour: hour % HALF_DAY || HALF_DAY, dayPeriod: hour < HALF_DAY ? 0 : 1 } : { ...day, hour }
}

export function draftTime(draft: Draft, periods: Periods): string {
  const { hour, minute, dayPeriod } = draft
  if (hour === undefined || minute === undefined || (periods && dayPeriod === undefined)) return ''
  return clockText(periods ? (hour % HALF_DAY) + (dayPeriod ?? 0) * HALF_DAY : hour, minute)
}

export function writeTime(time: string, locale: string): string {
  return plainSpaces(formatOf(locale, SHORT_TIME).format(Date.UTC(LEAP_YEAR, 0, 1, 0, minutesOf(time))))
}

// ── Texts ─────────────────────────────────────────────────────────────────────

export function writeValue(value: string, locale: string): string {
  const day = writeDay(dayOf(value), locale, SHORT_DATE)
  const time = timeOf(value)
  return time === '' ? day : `${day}, ${writeTime(time, locale)}`
}

export function writeRange(span: Span, locale: string): string {
  return writeSpan(span, locale, SHORT_DATE)
}

export function rangeMark(locale: string): string {
  const found = formatOf(locale, DATE_PIECES).formatRangeToParts(Date.UTC(LEAP_YEAR, 0, 1), Date.UTC(LEAP_YEAR + 1, 1, WIDE_DAY))
  const shared = found.filter(({ source, type }) => source === 'shared' && type === 'literal').map(({ value }) => value)
  return plainSpaces(RANGE_GLYPH.exec(shared.join(''))?.[0] ?? '')
}

function inEveryMonth(write: (day: string, month: number) => string): readonly string[] {
  return Array.from({ length: MONTHS }, (_, index) => write(dayText({ year: LEAP_YEAR, month: index + 1, day: WIDE_DAY }), index + 1))
}

export function widestValues(locale: string, withTimes: boolean): readonly string[] {
  return inEveryMonth((day) => writeValue(withTimes ? `${day}T${WIDE_TIME}` : day, locale))
}

export function widestSpans(locale: string): readonly string[] {
  return inEveryMonth((day, month) => writeRange([day, dayText({ year: LEAP_YEAR + 1, month, day: WIDE_DAY })], locale))
}

// ── Typing ────────────────────────────────────────────────────────────────────

export function latinDigits(text: string): string {
  return text.replaceAll(OTHER_DIGIT, (digit) => {
    const code = digit.codePointAt(0) ?? 0
    let value = 0
    while (value < DECIMAL - 1 && ANY_DIGIT.test(String.fromCodePoint(code - value - 1))) value += 1
    return String(value)
  })
}

export function typeDigit(name: PartName, before: string, digit: string, { min, max }: Limits): Typed {
  const fits = before.length < digitsOf(name) && Number(before + digit) <= max
  const text = fits ? before + digit : digit
  const value = Number(text)
  return { text, value: value < min ? undefined : value, full: text.length === digitsOf(name) || value * DECIMAL > max }
}

export function fullYear(year: number): number {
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
  const source = latinDigits(text).trim()
  if (ISO.test(source)) return draftOf(source, periods)
  const numbers = source.match(/\d+/g) ?? []
  const read = names
    .filter((name) => name !== 'dayPeriod')
    .reduce<Draft>((draft, name, index) => {
      const digits = numbers[index]
      if (digits === undefined) return draft
      const value = name === 'year' ? fullYear(Number(digits)) : Number(digits)
      const { min, max } = limitsOf(name, {}, periods)
      return value < min || value > max ? draft : withPart(draft, name, value)
    }, {})
  const [letter] = /\p{L}/u.exec(source) ?? []
  const period = letter === undefined ? undefined : periodFrom(letter, periods)
  return period === undefined ? read : { ...read, dayPeriod: period }
}
