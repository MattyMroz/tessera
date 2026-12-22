import { describe, expect, it } from 'vitest'
import { spanOf } from './calendar-dates'
import { bandIn, canTurn, dayIn, idAfter, idIn, inYear, isBlocked, previewOf, sheetOf, stopIn, titleOf, turned, type Cell, type Place } from './calendar-sheet'

const AMERICAN: Place = { locale: 'en-US', weekStart: 0 }
const POLISH: Place = { locale: 'pl', weekStart: 1 }
const BOUNDS = { min: '2026-11-10', max: '2027-02-05' }

function week(month: string, index: number): readonly Cell[] {
  const row = sheetOf('days', `${month}-01`, POLISH).rows[index]
  if (!row) throw new Error(`${month} has no week ${index}`)
  return row
}

describe('ids', () => {
  it('cuts a day to the precision of a view and back to its first day', () => {
    expect((['days', 'months', 'years'] as const).map((view) => idIn('2026-12-22', view))).toEqual(['2026-12-22', '2026-12', '2026'])
    expect(['2026-12-22', '2026-12', '2026'].map(dayIn)).toEqual(['2026-12-22', '2026-12-01', '2026-01-01'])
  })

  it('blocks only what lies wholly outside of the bounds', () => {
    expect(isBlocked('2026-11-09', 'days', BOUNDS)).toBe(true)
    expect(isBlocked('2026-11', 'months', BOUNDS)).toBe(false)
    expect(isBlocked('2026-10', 'months', BOUNDS)).toBe(true)
    expect(isBlocked('2027', 'years', BOUNDS)).toBe(false)
    expect(isBlocked('2028', 'years', BOUNDS)).toBe(true)
  })

  it('takes the same month of another year, also from a leap day', () => {
    expect(inYear('2026-12-22', '2024')).toBe('2024-12-01')
    expect(inYear('2028-02-29', '2027')).toBe('2027-02-01')
  })

  it('puts the tab stop on the first wanted day in view, or on the first day that can be chosen', () => {
    const months = ['2026-11', '2026-12']
    expect(stopIn(months, [null, '2027-01-04', '2026-12-24', '2026-12-22'], {})).toBe('2026-12-24')
    expect(stopIn(months, ['2026-11-02', '2026-12-22'], BOUNDS)).toBe('2026-12-22')
    expect(stopIn(months, [null], BOUNDS)).toBe('2026-11-10')
    expect(stopIn(months, [], {})).toBe('2026-11-01')
  })
})

describe('sheets', () => {
  it('draws 6 weeks and marks the days of the neighbours', () => {
    const { title, rows } = sheetOf('days', '2026-12-22', AMERICAN)
    expect(title).toBe('December 2026')
    expect(rows.map((row) => row.length)).toEqual([7, 7, 7, 7, 7, 7])
    expect(rows[0]?.map(({ outside }) => outside)).toEqual([true, true, false, false, false, false, false])
    expect(rows[3]?.[2]).toEqual({ id: '2026-12-22', text: '22', name: 'Tuesday, December 22, 2026', outside: false })
  })

  it('draws the months of a year and a dozen of years in 4 rows of 3', () => {
    const months = sheetOf('months', '2026-12-22', POLISH)
    expect(months.title).toBe('2026')
    expect(months.rows.map((row) => row.length)).toEqual([3, 3, 3, 3])
    expect(months.rows[3]?.[2]).toEqual({ id: '2026-12', text: 'gru', name: 'grudzień 2026', outside: false })
    const years = sheetOf('years', '2026-12-22', POLISH)
    expect(years.title).toBe('2016 – 2027')
    expect(years.rows.flat().map(({ id }) => id).slice(-2)).toEqual(['2026', '2027'])
  })

  it('writes the numbers of the locale', () => {
    expect(titleOf('months', '2026-12-22', 'ar-EG')).toBe('٢٠٢٦')
  })
})

describe('turning', () => {
  it.each([
    ['days', 1, '2027-01-22'],
    ['days', -1, '2026-11-22'],
    ['months', 1, '2027-12-22'],
    ['years', -1, '2014-12-22'],
  ] as const)('turns %s by %i to %s', (view, by, expected) => {
    expect(turned(view, '2026-12-22', by)).toBe(expected)
  })

  it('stops at the last sheet with something to choose', () => {
    expect(canTurn('days', '2027-01-15', 1, BOUNDS)).toBe(true)
    expect(canTurn('days', '2027-02-15', 1, BOUNDS)).toBe(false)
    expect(canTurn('days', '2026-11-15', -1, BOUNDS)).toBe(false)
    expect(canTurn('months', '2026-12-15', 1, BOUNDS)).toBe(true)
    expect(canTurn('months', '2026-12-15', -1, BOUNDS)).toBe(false)
    expect(canTurn('years', '2026-12-15', 1, BOUNDS)).toBe(false)
    expect(canTurn('years', '2026-12-15', 1, {})).toBe(true)
  })
})

describe('keys', () => {
  it.each([
    ['months', '2026-12', 'ArrowRight', '2027-01'],
    ['months', '2026-12', 'ArrowDown', '2027-03'],
    ['months', '2026-05', 'Home', '2026-04'],
    ['months', '2026-05', 'End', '2026-06'],
    ['months', '2026-05', 'PageUp', '2025-05'],
    ['years', '2026', 'ArrowUp', '2023'],
    ['years', '2026', 'PageDown', '2038'],
    ['years', '2016', 'End', '2018'],
    ['days', '2026-12-22', 'ArrowDown', '2026-12-29'],
  ] as const)('goes in %s from %s with %s to %s', (view, id, key, expected) => {
    expect(idAfter(view, id, { key, shiftKey: false }, 1, false)).toBe(expected)
  })

  it('mirrors the sideways arrows and leaves other keys alone', () => {
    expect(idAfter('months', '2026-05', { key: 'ArrowRight', shiftKey: false }, 1, true)).toBe('2026-04')
    expect(idAfter('months', '2026-05', { key: 'Enter', shiftKey: false }, 1, false)).toBeNull()
  })
})

describe('bands', () => {
  const span = spanOf('2026-12-10', '2026-12-22')

  const bandOf = (row: Parameters<typeof bandIn>[0], from: string, to: string, ends = spanOf(from, to)): ReturnType<typeof bandIn> => bandIn(row, spanOf(from, to), ends)

  it('runs from the middle of the first day to the middle of the last one, over whole weeks between them', () => {
    expect(bandIn(week('2026-12', 0), span, span)).toBeNull()
    expect(bandIn(week('2026-12', 1), span, span)).toEqual({ column: 3, start: 0.5, length: 3.5, opens: true, closes: false })
    expect(bandIn(week('2026-12', 2), span, span)).toEqual({ column: 0, start: 0, length: 7, opens: false, closes: false })
    expect(bandIn(week('2026-12', 3), span, span)).toEqual({ column: 0, start: 0, length: 1.5, opens: false, closes: true })
  })

  it('leaves out a week that has only an end of the span', () => {
    expect(bandOf(week('2026-12', 1), '2026-12-13', '2026-12-22')).toBeNull()
    expect(bandOf(week('2026-12', 3), '2026-12-01', '2026-12-21')).toBeNull()
    expect(bandOf(week('2026-12', 3), '2026-12-22', '2026-12-22')).toBeNull()
  })

  it('stops where the days of the month end when the neighbours are hidden', () => {
    const hidden = week('2026-12', 4).map((cell) => (cell.outside ? null : cell))
    expect(bandOf(hidden, '2026-12-28', '2027-01-05')).toEqual({ column: 0, start: 0.5, length: 3.5, opens: true, closes: false })
  })

  it('covers the whole day under the pointer, because no plate stands on it yet', () => {
    const anchor = spanOf('2026-12-22', '2026-12-22')
    expect(bandOf(week('2026-12', 3), '2026-12-22', '2026-12-24', anchor)).toEqual({ column: 1, start: 0.5, length: 2.5, opens: true, closes: false })
    expect(bandOf(week('2026-12', 3), '2026-12-21', '2026-12-22', anchor)).toEqual({ column: 0, start: 0, length: 1.5, opens: false, closes: true })
  })

  it('shows the span under the pointer until the second end is chosen', () => {
    expect(previewOf('2026-12-22', '2026-12-10', null)).toEqual(['2026-12-10', '2026-12-22'])
    expect(previewOf('2026-12-22', null, null)).toEqual(['2026-12-22', '2026-12-22'])
    expect(previewOf(null, '2026-12-10', span)).toEqual(span)
  })
})
