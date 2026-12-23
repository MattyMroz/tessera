import { describe, expect, test } from 'vitest'
import { fromShare, holdInRange, listSteps, moveBySteps, snapToStep, toShare, type Range } from './range'

const PERCENT: Range = { min: 0, max: 100, step: 1 }
const TENTHS: Range = { min: 0, max: 1, step: 0.1 }
const WEIGHT: Range = { min: 100, max: 900, step: 100 }
const OPEN: Range = { min: Number.NEGATIVE_INFINITY, max: Number.POSITIVE_INFINITY, step: 1 }

describe('holdInRange', () => {
  test.each([
    ['inside stays', 40, PERCENT, 40],
    ['above the range becomes its end', 140, PERCENT, 100],
    ['below the range becomes its start', -5, PERCENT, 0],
    ['that is not a number becomes the start', Number.NaN, WEIGHT, 100],
    ['without an end becomes the end of the range', Number.POSITIVE_INFINITY, PERCENT, 100],
    ['that is not a number in a range without a start becomes 0', Number.NaN, OPEN, 0],
    ['without an end in an open range becomes 0', Number.POSITIVE_INFINITY, OPEN, 0],
    ['that is not a number under a negative end becomes that end', Number.NaN, { ...OPEN, max: -5 }, -5],
  ])('a value %s', (_, value, range, held) => {
    expect(holdInRange(value, range)).toBe(held)
  })

  test('a range with its ends swapped holds the same values', () => {
    expect(holdInRange(40, { min: 100, max: 0 })).toBe(40)
    expect(holdInRange(140, { min: 100, max: 0 })).toBe(100)
  })

  test('an end that is not a number is no end', () => {
    expect(holdInRange(4000, { min: 0, max: Number.NaN })).toBe(4000)
    expect(holdInRange(-3, { min: 0, max: Number.NaN })).toBe(0)
  })
})

describe('snapToStep', () => {
  test.each([
    ['the nearest step', 42.4, PERCENT, 42],
    ['the nearest step counted from the start', 130, { min: 100, max: 900, step: 50 }, 150],
    ['a tenth without the noise of binary fractions', 0.7000000000000001, TENTHS, 0.7],
    ['a step far below one', 0.00000034, { min: 0, max: 1, step: 1e-7 }, 3e-7],
    ['a step counted from a start with a fraction', 0.34, { min: 0.05, max: 1, step: 0.1 }, 0.35],
    ['the last step that fits before the end', 100, { min: 0, max: 100, step: 30 }, 90],
    ['the last step that fits even when the end is as near to the next one', 100, { min: 0, max: 100, step: 40 }, 80],
    ['an end that is a little less than whole steps in binary', 0.3, { min: 0, max: 0.3, step: 0.1 }, 0.3],
    ['the start when no step fits', 1, { min: 0, max: 1, step: 5 }, 0],
    ['0 and never minus 0', 0, { min: -2.1, max: 2.1, step: 0.7 }, 0],
  ])('a value lands on %s', (_, value, range, snapped) => {
    expect(Object.is(snapToStep(value, range), snapped)).toBe(true)
  })

  test.each([undefined, 0, -1, Number.NaN])('a step of %s leaves the value inside the range as it is', (step) => {
    expect(snapToStep(0.123, { min: 0, max: 1, step })).toBe(0.123)
  })
})

describe('listSteps', () => {
  test('has every place a value can land on', () => {
    expect(listSteps({ min: 0, max: 1, step: 0.25 })).toEqual([0, 0.25, 0.5, 0.75, 1])
    expect(listSteps({ min: 0, max: 10, step: 3 })).toEqual([0, 3, 6, 9])
    expect(listSteps({ min: 0, max: 0.3, step: 0.1 })).toEqual([0, 0.1, 0.2, 0.3])
  })

  test.each([
    ['without a step', { min: 0, max: 10, step: 0 }],
    ['without an end', OPEN],
  ])('is empty for a range %s', (_, range) => {
    expect(listSteps(range)).toEqual([])
  })
})

describe('moveBySteps', () => {
  test.each([
    ['one step up', 40, 1, PERCENT, 41],
    ['ten steps down', 40, -10, PERCENT, 30],
    ['up to the end and no further', 95, 10, PERCENT, 100],
    ['down to the start and no further', 3, -10, PERCENT, 0],
    ['from between two steps to the next one', 42.4, 1, PERCENT, 43],
    ['from between two steps to the one before', 42.4, -1, PERCENT, 42],
    ['three tenths up from a value with binary noise', 0.30000000000000004, 3, TENTHS, 0.6],
    ['a tenth up from 0.3, which is a little less than three steps in binary', 0.3, 1, TENTHS, 0.4],
    ['a tenth up far from the start', 1234567.8, 1, { ...OPEN, step: 0.1 }, 1234567.9],
    ['up from nothing to the start', Number.NaN, 1, WEIGHT, 100],
    ['down from nothing to the end', Number.NaN, -1, WEIGHT, 900],
    ['up from nothing in an open range to 0', Number.NaN, 1, OPEN, 0],
    ['by one without a step', 4, 1, { min: 0, max: 10 }, 5],
  ])('%s', (_, value, steps, range, moved) => {
    expect(moveBySteps(value, steps, range)).toBe(moved)
  })
})

describe('toShare and fromShare', () => {
  test('a value and its share lead to each other', () => {
    expect(toShare(500, WEIGHT)).toBe(0.5)
    expect(fromShare(0.5, WEIGHT)).toBe(500)
    expect(fromShare(0.31, TENTHS)).toBe(0.3)
  })

  test.each([
    [140, PERCENT, 1],
    [-5, PERCENT, 0],
    [Number.NaN, PERCENT, 0],
    [7, { min: 7, max: 7 }, 0],
    [7, OPEN, 0],
  ])('the share of %s in %o is %s', (value, range, share) => {
    expect(toShare(value, range)).toBe(share)
  })

  test.each([
    [1.4, 100],
    [-1, 0],
    [Number.NaN, 0],
  ])('a share of %s is held between the ends', (share, value) => {
    expect(fromShare(share, PERCENT)).toBe(value)
  })

  test('a share of a range without an end is its start or 0', () => {
    expect(fromShare(0.5, { min: 3, max: Number.POSITIVE_INFINITY })).toBe(3)
    expect(fromShare(0.5, OPEN)).toBe(0)
  })
})
