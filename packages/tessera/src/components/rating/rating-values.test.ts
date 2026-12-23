import { expect, test } from 'vitest'
import { shareOf, valueUnder } from './rating-values'

const CELLS = [0, 1, 2, 3, 4].map((place) => ({ left: 100 + place * 32, right: 124 + place * 32 }))
const MIRRORED = CELLS.toReversed()

test.each([
  [96, 1],
  [100, 1],
  [127, 1],
  [129, 2],
  [240, 5],
  [256, 5],
  [95, undefined],
  [257, undefined],
])('a finger at %i is on the star %s', (x, value) => {
  expect(valueUnder(CELLS, x, 1)).toBe(value)
})

test.each([
  [96, 0.5],
  [112, 0.5],
  [113, 1],
  [129, 1.5],
  [250, 5],
])('a finger at %i is on %s stars when halves count', (x, value) => {
  expect(valueUnder(CELLS, x, 0.5)).toBe(value)
})

test('stars from right to left count from the right', () => {
  expect(valueUnder(MIRRORED, 240, 1)).toBe(1)
  expect(valueUnder(MIRRORED, 230, 0.5)).toBe(1)
  expect(valueUnder(MIRRORED, 245, 0.5)).toBe(0.5)
  expect(valueUnder(MIRRORED, 100, 1)).toBe(5)
})

test('one star has no neighbor to measure the gap from', () => {
  expect(valueUnder(CELLS.slice(0, 1), 105, 0.5)).toBe(0.5)
  expect(valueUnder([], 105, 1)).toBeUndefined()
})

test('a star takes only its own part of the value', () => {
  expect([0, 1, 2, 3, 4].map((place) => shareOf(2.5, place))).toEqual([1, 1, 0.5, 0, 0])
})
