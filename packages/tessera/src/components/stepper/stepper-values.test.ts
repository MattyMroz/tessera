import { expect, it } from 'vitest'
import { shownStep, stateOf } from './stepper-values'

it.each([
  [0, 2, false, 'done'],
  [2, 2, false, 'current'],
  [3, 2, false, 'upcoming'],
  [2, 2, true, 'error'],
  [0, 2, true, 'error'],
  [4, 5, false, 'done'],
] as const)('gives the step %s of a process at %s with failed %s the state %s', (index, current, failed, state) => {
  expect(stateOf(index, current, failed)).toBe(state)
})

it.each([
  [2, 5, 2],
  [5, 5, 4],
  [-1, 5, 0],
  [0, 0, 0],
])('shows for the position %s of %s the step %s', (current, count, shown) => {
  expect(shownStep(current, count)).toBe(shown)
})
