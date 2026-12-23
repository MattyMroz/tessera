import { describe, expect, test, vi } from 'vitest'
import { countBusyTime, type BusyTimes } from './busy'

const readTimes = (): BusyTimes => ({ wait: 240, stay: 480 })

describe('countBusyTime', () => {
  test.each([
    ['a work that starts shows its sign after the wait', true, undefined, 240],
    ['a work that ends under a sign just shown keeps it for the whole stay', false, 1000, 480],
    ['a work that ends later keeps the sign for the rest of the stay', false, 700, 180],
    ['a work that ends after the stay hides the sign at once', false, 100, 0],
    ['a work that ends before the wait changes nothing', false, undefined, undefined],
    ['a work that starts again under its sign changes nothing', true, 700, undefined],
  ])('%s', (_, busy, shownAt, time) => {
    expect(countBusyTime(busy, shownAt, 1000, readTimes)).toBe(time)
  })

  test.each([
    ['that nobody waits for', false, undefined],
    ['that is already under its sign', true, 700],
  ])('a thing %s does not ask for the times', (_, busy, shownAt) => {
    const read = vi.fn(readTimes)
    countBusyTime(busy, shownAt, 1000, read)
    expect(read).not.toHaveBeenCalled()
  })
})
