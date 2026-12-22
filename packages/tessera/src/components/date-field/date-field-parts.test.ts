import { describe, expect, it } from 'vitest'
import {
  blankOf,
  dayOf,
  draftOf,
  draftTime,
  endsOf,
  fullYear,
  inOrder,
  isBlank,
  isOff,
  latinDigits,
  limitsOf,
  partLabel,
  patternOf,
  periodFrom,
  rangeMark,
  readPasted,
  roomOf,
  sameSpan,
  spanIn,
  spokenPart,
  stepOf,
  stepPart,
  timeFrom,
  timeOf,
  timesOf,
  typeDigit,
  valueOf,
  widestSpans,
  widestValues,
  withPart,
  withTime,
  writeDraft,
  writePart,
  writeRange,
  writeTime,
  writeValue,
  type Draft,
} from './date-field-parts'

const AMERICAN = patternOf('en-US', true)
const POLISH = patternOf('pl', true)
const POLISH_DATE = patternOf('pl', false)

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
    expect(POLISH_DATE.pieces.map(({ name, text }) => text ?? name).join('')).toBe('day.month.year')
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

  it('keeps room for the widest text of a part', () => {
    expect([roomOf('day', null), roomOf('year', null), roomOf('dayPeriod', AMERICAN.periods)]).toEqual(['00', '0000', 'AM\nPM'])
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
    expect(valueOf({ year: 202, month: 12, day: 22 }, date)).toBe('')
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

  it('keeps the leap day while its year is being typed', () => {
    const typed = [2, 20, 202, 2024].reduce<Draft>((draft, year) => withPart(draft, 'year', year), { month: 2, day: 29 })
    expect(typed).toEqual({ year: 2024, month: 2, day: 29 })
  })

  it('knows the last day of the month that is set', () => {
    expect(limitsOf('day', {}, null).max).toBe(31)
    expect(limitsOf('day', { month: 2 }, null).max).toBe(29)
    expect(limitsOf('day', { month: 2, year: 2026 }, null).max).toBe(28)
    expect(limitsOf('hour', {}, AMERICAN.periods)).toEqual({ min: 1, max: 12 })
    expect(limitsOf('hour', {}, null)).toEqual({ min: 0, max: 23 })
  })

  it('takes a value apart into its day and time', () => {
    expect([dayOf('2026-12-22T09:30'), timeOf('2026-12-22T09:30')]).toEqual(['2026-12-22', '09:30'])
    expect([dayOf('2026-12-22'), timeOf('2026-12-22')]).toEqual(['2026-12-22', ''])
  })

  it('is off outside of the bounds and on a day off, never without a value', () => {
    const bounds = { min: '2026-12-10', max: '2026-12-24' }
    const isChristmas = (day: string): boolean => day === '2026-12-24'
    expect(['', '2026-12-09', '2026-12-10T08:00', '2026-12-24', '2026-12-25'].map((value) => isOff(value, bounds, isChristmas))).toEqual([false, true, false, true, true])
  })
})

describe('ranges', () => {
  const ends = [draftOf('2026-12-22', null), draftOf('2027-01-04', null)] as const

  it('has a value only when both ends are whole and in order', () => {
    expect(spanIn(ends, POLISH_DATE)).toEqual(['2026-12-22', '2027-01-04'])
    expect(spanIn([ends[0], {}], POLISH_DATE)).toBeNull()
    expect(spanIn([ends[1], ends[0]], POLISH_DATE)).toBeNull()
  })

  it('swaps the ends written in the wrong order and leaves an unfinished range alone', () => {
    expect(spanIn(inOrder([ends[1], ends[0]], POLISH_DATE), POLISH_DATE)).toEqual(['2026-12-22', '2027-01-04'])
    expect(inOrder([ends[1], {}], POLISH_DATE)).toEqual([ends[1], {}])
  })

  it('compares two ranges by their days', () => {
    expect(sameSpan(['2026-12-22', '2027-01-04'], spanIn(ends, POLISH_DATE))).toBe(true)
    expect(sameSpan(null, null)).toBe(true)
    expect(sameSpan(null, ['2026-12-22', '2027-01-04'])).toBe(false)
    expect(endsOf(null)).toEqual([{}, {}])
  })

  it('writes a range like the locale, with the same spaces on the server and in a browser', () => {
    expect(writeRange(['2026-12-22', '2027-01-04'], 'en-US')).toBe('Dec 22, 2026 – Jan 4, 2027')
    expect(writeRange(['2026-12-10', '2026-12-22'], 'en-US')).toBe('Dec 10 – 22, 2026')
  })

  it.each([
    ['en-US', ' – '],
    ['pl', '–'],
    ['hu', ' – '],
    ['ja', '～'],
    ['ar-EG', ' – '],
  ])('puts between the ends of a range in %s only its mark', (locale, mark) => {
    expect(rangeMark(locale)).toBe(mark)
  })

  it('keeps room for a two-digit day of every month', () => {
    expect(widestValues('en-US', false).split('\n')).toHaveLength(12)
    expect(widestValues('en-US', false)).toContain('Sep 28, 2024')
    expect(widestValues('pl', true)).toContain('28 paź 2024, 22:48')
    expect(widestSpans('en-US')).toContain('Nov 28, 2024 – Nov 28, 2025')
  })
})

describe('times', () => {
  it('lists the whole day in equal steps and puts an odd time in its place', () => {
    const times = timesOf(15, '')
    expect([times.length, times[0], times[1], times.at(-1)]).toEqual([96, '00:00', '00:15', '23:45'])
    expect(timesOf(60, '14:37').slice(14, 17)).toEqual(['14:00', '14:37', '15:00'])
    expect(timesOf(15, '14:30')).toHaveLength(96)
  })

  it('starts from the next step after now', () => {
    expect(timeFrom(new Date(2026, 11, 22, 14, 37), 15)).toBe('14:45')
    expect(timeFrom(new Date(2026, 11, 22, 14, 30), 15)).toBe('14:30')
    expect(timeFrom(new Date(2026, 11, 22, 23, 50), 15)).toBe('23:45')
  })

  it('sets a time on both clocks and reads it back', () => {
    expect(withTime({ day: 5 }, '21:30', AMERICAN.periods)).toEqual({ day: 5, hour: 9, minute: 30, dayPeriod: 1 })
    expect(withTime({ day: 5 }, '21:30', null)).toEqual({ day: 5, hour: 21, minute: 30 })
    expect(draftTime(withTime({}, '00:15', AMERICAN.periods), AMERICAN.periods)).toBe('00:15')
    expect(draftTime({ hour: 9, minute: 30 }, AMERICAN.periods)).toBe('')
  })

  it('writes times and values like the locale', () => {
    expect(writeTime('21:30', 'pl')).toBe('21:30')
    expect(writeTime('21:30', 'en-US')).toBe('9:30 PM')
    expect(writeValue('2026-12-22', 'en-US')).toBe('Dec 22, 2026')
    expect(writeValue('2026-12-22T21:30', 'pl')).toBe('22 gru 2026, 21:30')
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
    ['year', '20', '2', years, { text: '202', value: 202, full: false }],
    ['year', '202', '6', years, { text: '2026', value: 2026, full: true }],
    ['year', '2026', '1', years, { text: '1', value: 1, full: false }],
  ] as const)('types into %s after "%s" the digit %s', (name, before, digit, limits, expected) => {
    expect(typeDigit(name, before, digit, limits)).toEqual(expected)
  })

  it('completes a year of two digits', () => {
    expect([26, 0, 99, 987, 1999].map(fullYear)).toEqual([2026, 2000, 2099, 987, 1999])
  })

  it('takes the digits of other alphabets', () => {
    expect(latinDigits('٢٢/١٢/٢٠٢٦')).toBe('22/12/2026')
    expect(latinDigits('۱۴۰۵')).toBe('1405')
    expect(latinDigits('２０２６年 12')).toBe('2026年 12')
    expect(latinDigits('0123456789')).toBe('0123456789')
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

  it('writes a part with its leading zeros and says the month by its name', () => {
    expect(writePart('day', 5, null)).toBe('05')
    expect(writePart('year', 987, null)).toBe('0987')
    expect(writePart('dayPeriod', 1, AMERICAN.periods)).toBe('PM')
    expect(writePart('day', undefined, null)).toBe('')
    expect(spokenPart('month', 12, 'en-US', null)).toBe('12, December')
    expect(spokenPart('day', undefined, 'en-US', null)).toBe('dd')
  })
})

describe('copying and pasting', () => {
  it('copies a whole date in the form of the locale and nothing from a part of it', () => {
    expect(writeDraft(draftOf('2026-12-05', null), POLISH_DATE)).toBe('05.12.2026')
    expect(writeDraft({ year: 2026, month: 12 }, POLISH_DATE)).toBe('')
  })

  it.each([
    ['2026-12-22', { year: 2026, month: 12, day: 22 }],
    ['22.12.2026', { year: 2026, month: 12, day: 22 }],
    ['22 / 12 / 26', { year: 2026, month: 12, day: 22 }],
    ['1.2', { month: 2, day: 1 }],
    ['99.99.2026', { year: 2026 }],
    ['٢٢/١٢/٢٠٢٦', { year: 2026, month: 12, day: 22 }],
    ['tomorrow', {}],
  ])('reads %s in the order of the locale', (text, expected) => {
    expect(readPasted(text, POLISH_DATE)).toEqual(expected)
  })

  it('reads the time with its half of the day', () => {
    expect(readPasted('12/22/2026, 9:30 PM', AMERICAN)).toEqual({ year: 2026, month: 12, day: 22, hour: 9, minute: 30, dayPeriod: 1 })
    expect(readPasted('2026-12-22T21:30', AMERICAN)).toEqual({ year: 2026, month: 12, day: 22, hour: 9, minute: 30, dayPeriod: 1 })
  })
})
