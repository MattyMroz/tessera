import { describe, expect, test } from 'vitest'
import { countBusyTime } from './busy'

const TIMES = { wait: 240, stay: 480 }

describe('countBusyTime', () => {
  test.each([
    ['a work that starts shows its sign after the wait', true, undefined, 240],
    ['a work that ends under a sign just shown keeps it for the whole stay', false, 1000, 480],
    ['a work that ends later keeps the sign for the rest of the stay', false, 700, 180],
    ['a work that ends after the stay hides the sign at once', false, 100, 0],
    ['a work that ends before the wait changes nothing', false, undefined, undefined],
    ['a work that starts again under its sign changes nothing', true, 700, undefined],
  ])('%s', (_, busy, shownAt, time) => {
    expect(countBusyTime(busy, shownAt, 1000, TIMES)).toBe(time)
  })
})
