import { describe, expect, test } from 'vitest'
import { addDays, addMonths, holdDay, isDay, placeInWeek, readToday, toSpan, weekdayOf, weeksOf } from './calendar-days'

const SUNDAY = 0
const MONDAY = 1
const SATURDAY = 6

describe('days', () => {
  test('only a real day in the form of YYYY-MM-DD is a day', () => {
    for (const day of ['2026-12-22', '2024-02-29', '0999-01-01', '9999-12-31']) expect(isDay(day)).toBe(true)
    for (const text of ['2026-02-29', '2026-13-01', '2026-00-10', '26-1-1', '2026-12-22T10:00', '2026-12', '', null, undefined]) expect(isDay(text)).toBe(false)
  })

  test.each([
    ['2026-12-31', 1, '2027-01-01'],
    ['2026-03-01', -1, '2026-02-28'],
    ['2024-02-28', 1, '2024-02-29'],
    ['2026-03-28', 2, '2026-03-30'],
    ['2026-10-24', 2, '2026-10-26'],
    ['9999-12-31', 1, '9999-12-31'],
    ['0001-01-01', -1, '0001-01-01'],
  ])('%s and %i days more is %s, over a month, a leap year, a change of the clock and never out of the years', (day, count, expected) => {
    expect(addDays(day, count)).toBe(expected)
  })

  test.each([
    ['2026-01-31', 1, '2026-02-28'],
    ['2024-01-31', 1, '2024-02-29'],
    ['2026-12-15', 1, '2027-01-15'],
    ['2026-01-15', -1, '2025-12-15'],
    ['2024-02-29', 12, '2025-02-28'],
    ['2026-05-31', -13, '2025-04-30'],
    ['0050-03-31', -1, '0050-02-28'],
    ['9999-12-31', 1, '9999-12-31'],
  ])('%s and %i months more is %s, the last day of a shorter month', (day, count, expected) => {
    expect(addMonths(day, count)).toBe(expected)
  })

  test('today is the day on the clock of the device', () => {
    expect(readToday(new Date(2026, 11, 22, 0, 30))).toBe('2026-12-22')
    expect(readToday(new Date(2026, 11, 22, 23, 30))).toBe('2026-12-22')
  })

  test('a day is held between the first and the last one', () => {
    const bounds = { min: '2026-12-10', max: '2026-12-20' }
    expect(['2026-12-01', '2026-12-10', '2026-12-15', '2026-12-31'].map((day) => holdDay(day, bounds))).toEqual(['2026-12-10', '2026-12-10', '2026-12-15', '2026-12-20'])
    expect(holdDay('1900-01-01', {})).toBe('1900-01-01')
  })

  test('a span has its ends in the order of time', () => {
    expect(toSpan('2026-12-22', '2026-12-04')).toEqual(['2026-12-04', '2026-12-22'])
    expect(toSpan('2026-12-04', '2026-12-04')).toEqual(['2026-12-04', '2026-12-04'])
  })
})

describe('weeks', () => {
  test.each(['2026-02-10', '2026-12-31', '2027-05-01', '2021-02-01'])('the month of %s has 6 weeks of 7 days that follow each other', (day) => {
    const weeks = weeksOf(day, MONDAY)
    const days = weeks.flat()
    expect(weeks).toHaveLength(6)
    expect(days).toHaveLength(42)
    expect(new Set(days).size).toBe(42)
    expect(days.every((one, index) => index === 0 || one === addDays(days[index - 1] ?? '', 1))).toBe(true)
    expect(days).toContain(day)
  })

  test('the first week begins on the first day of the week and holds the first day of the month', () => {
    for (const weekStart of [SUNDAY, MONDAY, SATURDAY]) {
      const [first = ''] = weeksOf('2026-12-22', weekStart)[0] ?? []
      expect(weekdayOf(first)).toBe(weekStart)
      expect(weeksOf('2026-12-22', weekStart)[0]).toContain('2026-12-01')
    }
  })

  test('a day knows its place in the week', () => {
    expect([SUNDAY, MONDAY, SATURDAY].map((weekStart) => placeInWeek('2026-12-22', weekStart))).toEqual([2, 1, 3])
  })
})
