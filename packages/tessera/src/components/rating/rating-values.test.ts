import { expect, it } from 'vitest'
import { changedStars, shareOf, stepOf, valuesOf } from './rating-values'

it('steps by a star, or by half a star on request', () => {
  expect(stepOf(false)).toBe(1)
  expect(stepOf(true)).toBe(0.5)
})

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
  [0, 3, [1, 2, 3]],
  [3, 5, [4, 5]],
  [5, 2, [3, 4, 5]],
  [2.5, 3, [3]],
  [3, 3, []],
])('changes from %s to %s the stars %j', (from, to, stars) => {
  expect(changedStars(from, to)).toEqual(stars)
})
