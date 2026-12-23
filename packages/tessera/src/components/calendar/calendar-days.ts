export const WEEK = 7
export const YEAR = 12

const DAY = /^\d{4}-\d{2}-\d{2}$/
const DAY_LETTERS = 10
const MONTH_LETTERS = 7
const WEEKS_ON_SHEET = 6
const LENGTH_OF_DAY = 86_400_000
const LAST_YEAR = 9999

export type Span = readonly [from: string, to: string]

export type Bounds = { readonly min?: string | undefined; readonly max?: string | undefined }

export function timeOf(day: string): number {
  return Date.parse(day)
}

function writeTime(time: number): string {
  return new Date(time).toISOString().slice(0, DAY_LETTERS)
}

function writeNear(time: number, day: string): string {
  const year = new Date(time).getUTCFullYear()
  return year < 1 || year > LAST_YEAR ? day : writeTime(time)
}

export function isDay(text: string | null | undefined): text is string {
  return text != null && DAY.test(text) && !Number.isNaN(timeOf(text)) && writeTime(timeOf(text)) === text
}

export function readToday(now: Date): string {
  return writeTime(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
}

export function addDays(day: string, count: number): string {
  return writeNear(timeOf(day) + count * LENGTH_OF_DAY, day)
}

export function addMonths(day: string, count: number): string {
  const [first, last] = [new Date(timeOf(firstOf(day))), new Date(timeOf(firstOf(day)))]
  first.setUTCMonth(first.getUTCMonth() + count)
  last.setUTCMonth(last.getUTCMonth() + count + 1, 0)
  return writeNear(first.setUTCDate(Math.min(new Date(timeOf(day)).getUTCDate(), last.getUTCDate())), day)
}

export function monthOf(day: string): string {
  return day.slice(0, MONTH_LETTERS)
}

export function firstOf(day: string): string {
  return `${monthOf(day)}-01`
}

export function weekdayOf(day: string): number {
  return new Date(timeOf(day)).getUTCDay()
}

export function weeksOf(day: string, weekStart: number): readonly (readonly string[])[] {
  const first = firstOf(day)
  const start = addDays(first, -placeInWeek(first, weekStart))
  return Array.from({ length: WEEKS_ON_SHEET }, (_, week) => Array.from({ length: WEEK }, (_, index) => addDays(start, week * WEEK + index)))
}

export function placeInWeek(day: string, weekStart: number): number {
  return (weekdayOf(day) - weekStart + WEEK) % WEEK
}

export function holdDay(day: string, { min, max }: Bounds): string {
  if (min !== undefined && day < min) return min
  return max !== undefined && day > max ? max : day
}

export function toSpan(first: string, second: string): Span {
  return first <= second ? [first, second] : [second, first]
}
