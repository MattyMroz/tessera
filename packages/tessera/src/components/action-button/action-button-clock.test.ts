import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { clockText, watchClock } from './action-button-clock'

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

it.each([
  [0, '0:00'],
  [9, '0:09'],
  [75, '1:15'],
  [600, '10:00'],
  [3725, '62:05'],
])('writes %i seconds as %s', (seconds, text) => {
  expect(clockText(seconds)).toBe(text)
})

it('ticks once a second and stops when it is no longer watched', () => {
  const ticks: number[] = []
  const stop = watchClock((seconds) => ticks.push(seconds))
  vi.advanceTimersByTime(3000)
  expect(ticks).toEqual([1, 2, 3])
  stop()
  vi.advanceTimersByTime(3000)
  expect(ticks).toEqual([1, 2, 3])
})
