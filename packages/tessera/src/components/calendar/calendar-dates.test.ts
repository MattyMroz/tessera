import { describe, expect, it } from 'vitest'
import {
  addDays,
  addMonths,
  bandOf,
  dayAfter,
  daysInMonth,
  isOutside,
  lastDayOf,
  monthNames,
  monthsApart,
  nearestDay,
  readDay,
  shiftMonth,
  spanOf,
  todayText,
  weekdayNames,
  weekdayOf,
  weekNumber,
  weeksOf,
  weekStartOf,
  writeDay,
  writeMonth,
} from './calendar-dates'

const SUNDAY = 0
const MONDAY = 1

function row(month: string, weekStart: number, index: number): readonly string[] {
  const week = weeksOf(month, weekStart)[index]
  if (!week) throw new Error(`${month} has no row ${index}`)
  return week
}

describe('days', () => {
  it('reads a real date only', () => {
    expect(readDay('2026-12-22')).toEqual({ year: 2026, month: 12, day: 22 })
    expect(readDay('2024-02-29')).not.toBeNull()
    for (const text of ['2026-02-29', '2026-13-01', '2026-00-10', '26-1-1', '2026-12-22T10:00', '', null, undefined]) expect(readDay(text)).toBeNull()
  })

  it.each([
    ['2026-12-31', 1, '2027-01-01'],
    ['2026-03-01', -1, '2026-02-28'],
    ['2024-02-28', 1, '2024-02-29'],
    ['2026-03-28', 2, '2026-03-30'],
    ['2026-10-24', 2, '2026-10-26'],
  ])('counts days across months, leap years and clock changes: %s + %i = %s', (day, count, expected) => {
    expect(addDays(day, count)).toBe(expected)
  })

  it.each([
    ['2026-01-31', 1, '2026-02-28'],
    ['2024-01-31', 1, '2024-02-29'],
    ['2026-12-15', 1, '2027-01-15'],
    ['2026-01-15', -1, '2025-12-15'],
    ['2024-02-29', 12, '2025-02-28'],
    ['2026-05-31', -13, '2025-04-30'],
  ])('stays in the month it goes to: %s + %i months = %s', (day, count, expected) => {
    expect(addMonths(day, count)).toBe(expected)
  })

  it('takes today from the clock of the device', () => {
    expect(todayText(new Date(2026, 11, 22, 0, 30))).toBe('2026-12-22')
    expect(todayText(new Date(2026, 11, 22, 23, 30))).toBe('2026-12-22')
  })

  it('keeps a day within its bounds', () => {
    const bounds = { min: '2026-12-10', max: '2026-12-20' }
    expect(nearestDay('2026-12-01', bounds)).toBe('2026-12-10')
    expect(nearestDay('2026-12-31', bounds)).toBe('2026-12-20')
    expect(nearestDay('2026-12-15', bounds)).toBe('2026-12-15')
    expect(isOutside('2026-12-10', bounds)).toBe(false)
    expect(isOutside('2026-12-09', bounds)).toBe(true)
    expect(isOutside('1900-01-01', {})).toBe(false)
  })

  it('puts the ends of a span in order', () => {
    expect(spanOf('2026-12-22', '2026-12-04')).toEqual(['2026-12-04', '2026-12-22'])
  })
})

describe('months', () => {
  it('knows the length and the last day of a month', () => {
    expect([1, 2, 4, 12].map((month) => daysInMonth(2026, month))).toEqual([31, 28, 30, 31])
    expect(lastDayOf('2024-02')).toBe('2024-02-29')
  })

  it('shifts and measures months', () => {
    expect(shiftMonth('2026-12', 1)).toBe('2027-01')
    expect(shiftMonth('2026-01', -13)).toBe('2024-12')
    expect(monthsApart('2026-11', '2027-02')).toBe(3)
  })

  it.each(['2026-02', '2026-12', '2027-05', '2021-02'])('draws %s in 6 weeks of 7 days that follow each other', (month) => {
    const weeks = weeksOf(month, MONDAY)
    const days = weeks.flat()
    expect(weeks).toHaveLength(6)
    expect(days).toHaveLength(42)
    expect(days.every((day, index) => index === 0 || day === addDays(days[index - 1] ?? '', 1))).toBe(true)
    expect(days.filter((day) => day.startsWith(month))).toHaveLength(Number(lastDayOf(month).slice(-2)))
  })

  it('starts the first row on the first day of the week', () => {
    expect(row('2026-12', MONDAY, 0)[0]).toBe('2026-11-30')
    expect(row('2026-12', SUNDAY, 0)[0]).toBe('2026-11-29')
    expect(weekdayOf(row('2026-12', 6, 0)[0] ?? '')).toBe(6)
  })

  it('numbers the weeks like ISO from Monday and from January 1 from Sunday', () => {
    expect(weekNumber(row('2026-12', MONDAY, 0), MONDAY)).toBe(49)
    expect(weekNumber(row('2027-01', MONDAY, 0), MONDAY)).toBe(53)
    expect(weekNumber(row('2027-01', MONDAY, 1), MONDAY)).toBe(1)
    expect(weekNumber(row('2027-01', SUNDAY, 0), SUNDAY)).toBe(1)
    expect(weekNumber(row('2027-01', SUNDAY, 1), SUNDAY)).toBe(2)
  })
})

describe('bands', () => {
  const span = spanOf('2026-12-10', '2026-12-22')

  it.each([
    [0, null],
    [1, { start: 3, length: 4 }],
    [2, { start: 0, length: 7 }],
    [3, { start: 0, length: 2 }],
    [4, null],
  ])('covers the days of row %i that belong to the span', (index, expected) => {
    expect(bandOf(row('2026-12', MONDAY, index), '2026-12', span)).toEqual(expected)
  })

  it('stops at the edge of the month', () => {
    const long = spanOf('2026-12-28', '2027-01-05')
    expect(bandOf(row('2026-12', MONDAY, 4), '2026-12', long)).toEqual({ start: 0, length: 4 })
    expect(bandOf(row('2027-01', MONDAY, 0), '2027-01', long)).toEqual({ start: 4, length: 3 })
  })
})

describe('keys', () => {
  it.each([
    ['ArrowRight', false, '2026-12-23'],
    ['ArrowLeft', false, '2026-12-21'],
    ['ArrowDown', false, '2026-12-29'],
    ['ArrowUp', false, '2026-12-15'],
    ['Home', false, '2026-12-21'],
    ['End', false, '2026-12-27'],
    ['PageDown', false, '2027-01-22'],
    ['PageUp', false, '2026-11-22'],
    ['PageDown', true, '2027-12-22'],
    ['PageUp', true, '2025-12-22'],
    ['Enter', false, null],
  ])('goes from Tuesday, December 22 with %s and shift %s to %s', (key, shiftKey, expected) => {
    expect(dayAfter('2026-12-22', { key, shiftKey }, MONDAY, false)).toBe(expected)
  })

  it('mirrors the sideways arrows from right to left', () => {
    expect(dayAfter('2026-12-22', { key: 'ArrowRight', shiftKey: false }, SUNDAY, true)).toBe('2026-12-21')
  })
})

describe('names', () => {
  it('starts the week where the locale does', () => {
    expect(['en-US', 'pl', 'en-GB', 'ar-EG', 'ja'].map(weekStartOf)).toEqual([0, 1, 1, 6, 0])
  })

  it('writes days, months and weekdays in the language of the locale', () => {
    expect(writeDay('2026-12-22', 'en-US')).toBe('Tuesday, December 22, 2026')
    expect(writeDay('2026-12-22', 'pl')).toBe('wtorek, 22 grudnia 2026')
    expect(writeMonth('2026-12', 'en-US')).toBe('December 2026')
    expect(monthNames('de')[2]).toBe('März')
    expect(weekdayNames('en-US', SUNDAY)[0]).toEqual({ short: 'Sun', long: 'Sunday' })
    expect(weekdayNames('pl', MONDAY)[0]?.long).toBe('poniedziałek')
  })
})
