import { expect, it } from 'vitest'
import { shareOf, valueOfKey, valuesOf } from './rating-values'

it('gives a star one value, or two with halves', () => {
  expect(valuesOf(3, false)).toEqual([3])
  expect(valuesOf(3, true)).toEqual([2.5, 3])
})

it.each([
  [0, 1, 0],
  [4.3, 4, 1],
  [4.3, 5, 0.3],
  [2.5, 3, 0.5],
  [2.5, 4, 0],
])('fills a rating of %s in the star %s up to %s', (value, star, share) => {
  expect(shareOf(value, star)).toBeCloseTo(share)
})

it.each([
  ['Home', false, 1],
  ['Home', true, 0.5],
  ['End', true, 5],
  ['3', false, 3],
  ['5', true, 5],
  ['6', false, undefined],
  ['0', false, undefined],
  [' ', false, undefined],
  ['a', false, undefined],
  ['Tab', false, undefined],
] as const)('reads the key "%s" with halves %s as the rating %s of five', (key, halves, value) => {
  expect(valueOfKey(key, 5, halves)).toBe(value)
})
