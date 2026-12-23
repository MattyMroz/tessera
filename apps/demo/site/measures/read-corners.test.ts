import { expect, test } from 'vitest'
import { roundAll } from './make-thing'
import { fitCorners } from './read-corners'

test('a radius larger than the thing shrinks to half of its shorter side, as in the browser', () => {
  expect(fitCorners(roundAll(99), 200, 32, 1)).toEqual(roundAll(16))
})

test('a corner drawn with a longer curve counts as the radius it looks like', () => {
  expect(fitCorners(roundAll(16), 200, 40, 1.6)).toEqual(roundAll(10))
})

test('a thing without corners keeps none', () => {
  expect(fitCorners(roundAll(0), 200, 40, 1)).toEqual(roundAll(0))
})
