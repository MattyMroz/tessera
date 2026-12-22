import { expect, it } from 'vitest'
import { neighbourInRtl, shareOf, valueOfKey, valuesOf } from './rating-values'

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

it.each([
  ['ArrowLeft', 2, false, 3],
  ['ArrowRight', 2, false, 1],
  ['ArrowLeft', 5, false, 1],
  ['ArrowRight', 1, false, 5],
  ['ArrowLeft', 2, true, 2.5],
  ['ArrowDown', 2, false, undefined],
] as const)('moves the key %s from %s with halves %s to %s when stars run right to left', (key, from, halves, value) => {
  expect(neighbourInRtl(key, from, 5, halves)).toBe(value)
})
