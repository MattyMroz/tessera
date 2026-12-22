import { describe, expect, it } from 'vitest'
import {
  blankOf,
  draftOf,
  isBlank,
  limitsOf,
  partLabel,
  patternOf,
  periodFrom,
  readPasted,
  stepOf,
  stepPart,
  typeDigit,
  valueOf,
  withPart,
  writePart,
  yearFrom,
} from './date-field-parts'

const AMERICAN = patternOf('en-US', true)
const POLISH = patternOf('pl', true)

describe('pattern', () => {
  it.each([
    ['en-US', ['month', 'day', 'year']],
    ['en-GB', ['day', 'month', 'year']],
    ['pl', ['day', 'month', 'year']],
    ['ja', ['year', 'month', 'day']],
    ['sv', ['year', 'month', 'day']],
  ])('orders the parts of %s like the locale', (locale, names) => {
    expect(patternOf(locale, false).names).toEqual(names)
  })

  it('keeps the separators of the locale', () => {
    expect(patternOf('pl', false).pieces.map(({ name, text }) => text ?? name).join('')).toBe('day.month.year')
    expect(patternOf('en-US', false).pieces.map(({ name, text }) => text ?? name).join('')).toBe('month/day/year')
  })

  it('adds the half of the day only where the clock has 12 hours', () => {
    expect(AMERICAN.names).toEqual(['month', 'day', 'year', 'hour', 'minute', 'dayPeriod'])
    expect(AMERICAN.periods).toEqual(['AM', 'PM'])
    expect(POLISH.names).toEqual(['day', 'month', 'year', 'hour', 'minute'])
    expect(POLISH.periods).toBeNull()
  })

  it('reads from the right only in a locale that writes dates so', () => {
    expect(['ar-EG', 'he', 'en-US'].map((locale) => patternOf(locale, false).direction)).toEqual(['rtl', 'ltr', 'ltr'])
  })

  it('names the parts and their blanks in the language of the locale', () => {
    expect(partLabel('month', 'pl')).toBe('miesiąc')
    expect((['day', 'month', 'year'] as const).map((name) => blankOf(name, 'pl')).join('.')).toBe('dd.mm.rrrr')
    expect((['day', 'month', 'year'] as const).map((name) => blankOf(name, 'de')).join('.')).toBe('TT.MM.JJJJ')
    expect((['month', 'day', 'year'] as const).map((name) => blankOf(name, 'en-US')).join('/')).toBe('mm/dd/yyyy')
    expect((['year', 'month', 'day'] as const).map((name) => blankOf(name, 'ja')).join('/')).toBe('年/月/日')
  })
})

describe('values', () => {
  it.each(['2026-12-22T00:05', '2026-12-22T09:30', '2026-12-22T12:00', '2026-12-22T23:59'])('takes %s apart and puts it back on both clocks', (value) => {
    expect(valueOf(draftOf(value, AMERICAN.periods), AMERICAN)).toBe(value)
    expect(valueOf(draftOf(value, POLISH.periods), POLISH)).toBe(value)
  })

  it('shows midnight and noon as 12 on a clock with 12 hours', () => {
    expect(draftOf('2026-12-22T00:05', AMERICAN.periods)).toMatchObject({ hour: 12, dayPeriod: 0 })
    expect(draftOf('2026-12-22T12:00', AMERICAN.periods)).toMatchObject({ hour: 12, dayPeriod: 1 })
  })

  it('has no value until every part is set', () => {
    const date = patternOf('en-US', false)
    expect(valueOf({ year: 2026, month: 12 }, date)).toBe('')
    expect(valueOf({ year: 2026, month: 12, day: 22 }, date)).toBe('2026-12-22')
    expect(valueOf({ year: 2026, month: 12, day: 22, hour: 9, minute: 30 }, AMERICAN)).toBe('')
    expect(isBlank({})).toBe(true)
    expect(isBlank({ day: 1 })).toBe(false)
  })

  it('refuses a date that does not exist', () => {
    expect(draftOf('2026-02-30', null)).toEqual({})
  })

  it('moves the day into a shorter month and a common year', () => {
    expect(withPart({ year: 2026, month: 1, day: 31 }, 'month', 2)).toEqual({ year: 2026, month: 2, day: 28 })
    expect(withPart({ year: 2024, month: 2, day: 29 }, 'year', 2025)).toEqual({ year: 2025, month: 2, day: 28 })
    expect(withPart({ day: 31 }, 'day', undefined)).toEqual({})
  })

  it('knows the last day of the month that is set', () => {
    expect(limitsOf('day', {}, null).max).toBe(31)
    expect(limitsOf('day', { month: 2 }, null).max).toBe(29)
    expect(limitsOf('day', { month: 2, year: 2026 }, null).max).toBe(28)
    expect(limitsOf('hour', {}, AMERICAN.periods)).toEqual({ min: 1, max: 12 })
    expect(limitsOf('hour', {}, null)).toEqual({ min: 0, max: 23 })
  })
})

describe('typing', () => {
  const days = limitsOf('day', {}, null)
  const months = limitsOf('month', {}, null)
  const years = limitsOf('year', {}, null)

  it.each([
    ['day', '', '3', days, { text: '3', value: 3, full: false }],
    ['day', '3', '1', days, { text: '31', value: 31, full: true }],
    ['day', '3', '5', days, { text: '5', value: 5, full: true }],
    ['day', '', '4', days, { text: '4', value: 4, full: true }],
    ['day', '', '0', days, { text: '0', value: undefined, full: false }],
    ['day', '0', '7', days, { text: '07', value: 7, full: true }],
    ['month', '', '1', months, { text: '1', value: 1, full: false }],
    ['month', '', '2', months, { text: '2', value: 2, full: true }],
    ['month', '1', '3', months, { text: '3', value: 3, full: true }],
    ['year', '20', '2', years, { text: '202', value: undefined, full: false }],
    ['year', '202', '6', years, { text: '2026', value: 2026, full: true }],
    ['year', '2026', '1', years, { text: '1', value: undefined, full: false }],
  ] as const)('types into %s after "%s" the digit %s', (name, before, digit, limits, expected) => {
    expect(typeDigit(name, before, digit, limits)).toEqual(expected)
  })

  it('completes a year of two digits', () => {
    expect(yearFrom('26')).toBe(2026)
    expect(yearFrom('1999')).toBe(1999)
    expect(yearFrom('')).toBeUndefined()
  })

  it('finds the half of the day by its first letter', () => {
    expect(periodFrom('p', AMERICAN.periods)).toBe(1)
    expect(periodFrom('A', AMERICAN.periods)).toBe(0)
    expect(periodFrom('x', AMERICAN.periods)).toBeUndefined()
    expect(periodFrom('p', null)).toBeUndefined()
  })

  it('steps around the ends and starts from today', () => {
    expect(stepPart(31, 1, days, 22)).toBe(1)
    expect(stepPart(1, -1, days, 22)).toBe(31)
    expect(stepPart(undefined, 1, days, 22)).toBe(22)
    expect(stepOf('day', 'PageUp')).toBe(7)
    expect(stepOf('minute', 'PageDown')).toBe(-15)
    expect(stepOf('day', 'Enter')).toBe(0)
  })

  it('writes a part with its leading zeros', () => {
    expect(writePart('day', 5, null)).toBe('05')
    expect(writePart('year', 987, null)).toBe('0987')
    expect(writePart('dayPeriod', 1, AMERICAN.periods)).toBe('PM')
  })
})

describe('pasting', () => {
  it.each([
    ['2026-12-22', { year: 2026, month: 12, day: 22 }],
    ['22.12.2026', { year: 2026, month: 12, day: 22 }],
    ['22 / 12 / 26', { year: 2026, month: 12, day: 22 }],
    ['1.2', { month: 2, day: 1 }],
    ['99.99.2026', { year: 2026 }],
    ['tomorrow', {}],
  ])('reads %s in the order of the locale', (text, expected) => {
    expect(readPasted(text, patternOf('pl', false))).toEqual(expected)
  })

  it('reads the time with its half of the day', () => {
    expect(readPasted('12/22/2026, 9:30 PM', AMERICAN)).toEqual({ year: 2026, month: 12, day: 22, hour: 9, minute: 30, dayPeriod: 1 })
    expect(readPasted('2026-12-22T21:30', AMERICAN)).toEqual({ year: 2026, month: 12, day: 22, hour: 9, minute: 30, dayPeriod: 1 })
  })
})
