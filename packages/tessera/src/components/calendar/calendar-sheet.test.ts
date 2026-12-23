import { describe, expect, test } from 'vitest'
import { nameWeekdays, readHabits } from './calendar-names'
import { canTurn, createSheet, dayIn, findStop, holds, isBeyond, moveByKey, NEXT_VIEW, titleOf, turnSheet, type View } from './calendar-sheet'

const DAY = '2026-12-22'
const ENGLISH = { locale: 'en-US', weekStart: 0 }
const POLISH = { locale: 'pl', weekStart: 1 }
const MONDAY = 1

function press(view: View, day: string, key: string, shiftKey = false, ahead: 1 | -1 = 1): string | undefined {
  return moveByKey(view, day, { key, shiftKey }, MONDAY, ahead)
}

describe('names', () => {
  test('the week begins where the country begins it', () => {
    expect(['en-US', 'pl', 'en-GB', 'ar-EG', 'ja'].map((locale) => readHabits(locale).weekStart)).toEqual([0, 1, 1, 6, 0])
  })

  test('weekdays have one letter for the eye and a whole name for the reader', () => {
    expect(nameWeekdays(ENGLISH)[0]).toEqual({ text: 'S', name: 'Sunday' })
    expect(nameWeekdays(POLISH).map(({ text }) => text)).toEqual(['P', 'W', 'Ś', 'C', 'P', 'S', 'N'])
    expect(nameWeekdays(POLISH)[0]?.name).toBe('poniedziałek')
  })

  test('the title is the month, the year or the first and the last of twelve years', () => {
    expect((['days', 'months', 'years'] as const).map((view) => titleOf(view, DAY, 'en-US'))).toEqual(['December 2026', '2026', '2016 – 2027'])
    expect(titleOf('days', DAY, 'pl')).toBe('grudzień 2026')
  })
})

describe('sheets', () => {
  test('days have a number for the eye and a whole date for the reader, and know when they are of another month', () => {
    const { columns, rows } = createSheet('days', DAY, ENGLISH)
    expect([columns, rows.length]).toEqual([7, 6])
    expect(rows[0]?.[1]).toEqual({ id: '2026-11-30', text: '30', name: 'Monday, November 30, 2026', isOutside: true })
    expect(rows[3]?.[2]).toEqual({ id: DAY, text: '22', name: 'Tuesday, December 22, 2026', isOutside: false })
  })

  test('months and years stand in 6 rows of 2, as high as the days', () => {
    const [months, years] = [createSheet('months', DAY, POLISH), createSheet('years', DAY, POLISH)]
    for (const { columns, rows } of [months, years]) expect([columns, rows.length, rows.flat().length]).toEqual([2, 6, 12])
    expect(months.rows[5]?.[1]).toEqual({ id: '2026-12', text: 'grudzień', name: 'grudzień 2026', isOutside: false })
    expect(years.rows.flat().map(({ id }) => id)).toEqual(Array.from({ length: 12 }, (_, index) => String(2016 + index)))
  })

  test('the title goes from days to months, to years and back to days', () => {
    expect([NEXT_VIEW.days, NEXT_VIEW.months, NEXT_VIEW.years]).toEqual(['months', 'years', 'days'])
  })

  test('a turn goes by a month, a year or twelve years', () => {
    expect((['days', 'months', 'years'] as const).map((view) => turnSheet(view, '2026-12-31', 1))).toEqual(['2027-01-31', '2027-12-31', '2038-12-31'])
  })

  test('a turn stops at the last sheet with a day to choose', () => {
    const bounds = { min: '2026-12-23', max: '2027-02-12' }
    expect([canTurn('days', DAY, -1, bounds), canTurn('days', DAY, 1, bounds)]).toEqual([false, true])
    expect([canTurn('days', '2027-02-01', 1, bounds), canTurn('days', '2027-02-01', -1, bounds)]).toEqual([false, true])
    expect([canTurn('months', DAY, -1, bounds), canTurn('months', DAY, 1, bounds)]).toEqual([false, true])
    expect([canTurn('years', DAY, -1, bounds), canTurn('years', DAY, 1, bounds)]).toEqual([false, false])
    expect([canTurn('days', '9999-12-31', 1, {}), canTurn('days', DAY, 1, {})]).toEqual([false, true])
  })

})

describe('spans and bounds', () => {
  test('a span holds its days, and every month and year with one of them', () => {
    const ids = ['2026-12-27', '2026-12-28', '2027-01-03', '2027-01-04', '2026-11', '2026-12', '2027-01', '2027-02', '2025', '2027']
    expect(ids.filter((id) => holds(['2026-12-28', '2027-01-03'], id))).toEqual(['2026-12-28', '2027-01-03', '2026-12', '2027-01', '2027'])
  })

  test('a day, a month and a year are beyond the bounds when none of their days can be chosen', () => {
    const ids = ['2026-12-22', '2026-12-23', '2027-02-13', '2026-11', '2026-12', '2027-03', '2025', '2026']
    expect(ids.filter((id) => isBeyond(id, { min: '2026-12-23', max: '2027-02-12' }))).toEqual(['2026-12-22', '2027-02-13', '2026-11', '2027-03', '2025'])
    expect(ids.filter((id) => isBeyond(id, {}))).toEqual([])
  })
})

describe('the stop of Tab', () => {
  const sheet = createSheet('days', DAY, ENGLISH)

  test('stands on the focused day of the sheet, or on the first wanted day of the month', () => {
    expect(findStop(sheet, '2027-01-02', ['2026-12-10', DAY])).toBe('2027-01-02')
    expect(findStop(sheet, '2027-03-02', ['2026-12-10', DAY])).toBe('2026-12-10')
    expect(findStop(sheet, undefined, [undefined, '2027-01-02', DAY])).toBe(DAY)
  })

  test('stands on a month and on a year', () => {
    expect(findStop(createSheet('months', DAY, ENGLISH), undefined, [DAY])).toBe('2026-12')
    expect(findStop(createSheet('years', '2030-01-01', ENGLISH), undefined, [DAY, '2030-01-01'])).toBe('2030')
  })
})

describe('keys', () => {
  test.each([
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
    ['Enter', false, undefined],
  ])('%s with Shift %s goes from Tuesday, December 22 to %s', (key, shiftKey, expected) => {
    expect(press('days', DAY, key, shiftKey)).toBe(expected)
  })

  test('the sideways arrows are mirrored from right to left', () => {
    expect([press('days', DAY, 'ArrowRight', false, -1), press('days', DAY, 'ArrowLeft', false, -1)]).toEqual(['2026-12-21', '2026-12-23'])
  })

  test('months and years go by one, by a row and by a sheet', () => {
    const keys = ['ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageDown']
    expect(keys.map((key) => press('months', dayIn('2026-12'), key))).toEqual(['2026-11-01', '2026-10-01', '2027-02-01', '2026-11-01', '2026-12-01', '2027-12-01'])
    expect(keys.map((key) => press('years', dayIn('2026'), key))).toEqual(['2025-01-01', '2024-01-01', '2028-01-01', '2026-01-01', '2027-01-01', '2038-01-01'])
  })
})
