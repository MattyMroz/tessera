import { describe, expect, it } from 'vitest'
import { inUnitOrder, longestOf, readDuration, roomFor, splitDuration, stepSize, unitSign, withPart, within, writeDuration, writePart } from './duration-field-parts'

const CLOCK = ['hour', 'minute'] as const
const HOUR = 3600
const MINUTE = 60

function values(total: number, units: Parameters<typeof splitDuration>[1]): number[] {
  return splitDuration(total, units, longestOf(units)).map(({ value }) => value)
}

describe('parts of a duration', () => {
  it('splits seconds into the units of the field', () => {
    expect(values(HOUR + 30 * MINUTE, CLOCK)).toEqual([1, 30])
    expect(values(90, ['minute', 'second'])).toEqual([1, 30])
    expect(values(2 * 24 * HOUR + 5 * HOUR, ['day', 'hour'])).toEqual([2, 5])
  })

  it('gives the whole time to the biggest unit', () => {
    expect(values(26 * HOUR, CLOCK)).toEqual([26, 0])
    expect(values(150 * MINUTE, ['minute', 'second'])).toEqual([150, 0])
  })

  it('knows how far every part goes', () => {
    expect(splitDuration(0, CLOCK, 12 * HOUR).map(({ max }) => max)).toEqual([12, 59])
    expect(splitDuration(0, CLOCK, longestOf(CLOCK)).map(({ max }) => max)).toEqual([99, 59])
  })

  it('carries a step over the end of a part', () => {
    const [, minutes] = splitDuration(HOUR + 59 * MINUTE, CLOCK, 12 * HOUR)
    expect(minutes && values(withPart(HOUR + 59 * MINUTE, minutes, 60), CLOCK)).toEqual([2, 0])
    expect(minutes && values(withPart(HOUR + 59 * MINUTE, minutes, -1), CLOCK)).toEqual([0, 59])
  })

  it('stays between the shortest and the longest time', () => {
    expect(within(-MINUTE, { min: 0, max: HOUR })).toBe(0)
    expect(within(2 * HOUR, { min: 0, max: HOUR })).toBe(HOUR)
  })

  it('orders the units and counts a step in the smallest one', () => {
    expect(inUnitOrder(['minute', 'hour'])).toEqual(['hour', 'minute'])
    expect(stepSize(5, CLOCK)).toBe(5 * MINUTE)
    expect(stepSize(5, ['minute', 'second'])).toBe(5)
  })
})

describe('words', () => {
  it('gives the smaller units two digits, so nothing after them moves', () => {
    expect(writePart({ unit: 'minute', value: 5, max: 59 }, true)).toBe('05')
    expect(writePart({ unit: 'hour', value: 5, max: 99 }, false)).toBe('5')
    expect(roomFor('47')).toBe('00')
  })

  it('writes a time without empty parts', () => {
    expect(writeDuration(HOUR + 30 * MINUTE, CLOCK, 'en')).toBe('1h 30m')
    expect(writeDuration(2 * HOUR, CLOCK, 'en')).toBe('2h')
    expect(writeDuration(0, CLOCK, 'en')).toBe('0m')
  })

  it('takes the sign of a unit from the language', () => {
    expect(unitSign({ unit: 'hour', value: 1, max: 12 }, 'en')).toBe('h')
    expect(unitSign({ unit: 'minute', value: 5, max: 59 }, 'pl')).toBe('min')
  })
})

describe('pasting', () => {
  it.each([
    ['90', 90 * MINUTE],
    ['1:30', HOUR + 30 * MINUTE],
    ['1h30', HOUR + 30 * MINUTE],
    ['1 h 30 min', HOUR + 30 * MINUTE],
    ['2H', 2 * HOUR],
    ['45 min', 45 * MINUTE],
    ['١:٣٠', HOUR + 30 * MINUTE],
  ])('reads %s', (text, seconds) => {
    expect(readDuration(text, CLOCK)).toBe(seconds)
  })

  it('refuses a text without a time', () => {
    expect(readDuration('soon', CLOCK)).toBeNull()
    expect(readDuration('call 48 22 123 45 67', CLOCK)).toBeNull()
  })
})
