import { addDays, timeOf, WEEK } from './calendar-days'

const SUNDAY = '2023-01-01'
const NARROW_SPACES = /[\u2009\u202f]/g

export type WeekdayName = { readonly text: string; readonly name: string }

export type Habits = { readonly locale: string; readonly weekStart: number }

type WeekInfo = { readonly firstDay: number }

type LocaleWithWeek = Intl.Locale & { readonly getWeekInfo?: () => WeekInfo; readonly weekInfo?: WeekInfo }

const writers = new Map<string, Intl.DateTimeFormat>()

function writerOf(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `${locale} ${JSON.stringify(options)}`
  const writer = writers.get(key) ?? new Intl.DateTimeFormat(locale, { ...options, calendar: 'gregory', timeZone: 'UTC' })
  writers.set(key, writer)
  return writer
}

function write(day: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  return writerOf(locale, options).format(timeOf(day)).replaceAll(NARROW_SPACES, ' ')
}

export function writeDay(day: string, locale: string): string {
  return write(day, locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

export function writeMonth(day: string, locale: string): string {
  return write(day, locale, { year: 'numeric', month: 'long' })
}

export function nameMonth(day: string, locale: string): string {
  return write(day, locale, { month: 'long' })
}

export function createNumberWriter(locale: string): (number: number) => string {
  return new Intl.NumberFormat(locale, { useGrouping: false }).format
}

export function nameWeekdays({ locale, weekStart }: Habits): readonly WeekdayName[] {
  return Array.from({ length: WEEK }, (_, index) => {
    const day = addDays(SUNDAY, weekStart + index)
    return { text: write(day, locale, { weekday: 'narrow' }), name: write(day, locale, { weekday: 'long' }) }
  })
}

export function readHabits(locale: string): Habits {
  const known: LocaleWithWeek = new Intl.Locale(locale)
  return { locale, weekStart: ((known.getWeekInfo?.() ?? known.weekInfo)?.firstDay ?? 1) % WEEK }
}
