import { expect, it } from 'vitest'
import { isLong, shownStep, stateOf } from './stepper-values'

it('calls a process of more than six steps long', () => {
  expect([1, 6, 7, 12].map(isLong)).toEqual([false, false, true, true])
})

it.each([
  [0, 2, 2, false, 'done'],
  [2, 2, 2, false, 'current'],
  [3, 2, 2, false, 'upcoming'],
  [2, 2, 2, true, 'error'],
  [0, 2, 2, true, 'error'],
  [4, 5, 5, false, 'done'],
  [2, 1, 3, false, 'done'],
  [3, 1, 3, false, 'upcoming'],
] as const)('gives the step %s of a process open at %s and reached to %s with failed %s the state %s', (index, current, reached, failed, state) => {
  expect(stateOf(index, current, reached, failed)).toBe(state)
})

it.each([
  [2, 5, 2],
  [5, 5, 4],
  [-1, 5, 0],
  [0, 0, 0],
])('shows for the position %s of %s the step %s', (current, count, shown) => {
  expect(shownStep(current, count)).toBe(shown)
})
