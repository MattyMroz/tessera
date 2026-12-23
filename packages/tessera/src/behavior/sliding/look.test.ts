import { describe, expect, test } from 'vitest'
import { chooseStep, type Look } from './look'

function look(marked?: string, open?: string): Look<string> {
  return { marked, open }
}

describe('chooseStep', () => {
  test.each([
    ['a highlight on nothing', look(), look('B'), 'appear'],
    ['a highlight on the next thing', look('A'), look('B'), 'fly'],
    ['a highlight that is where it was', look('A'), look('A'), 'stay'],
    ['a highlight without a thing', look('A'), look(), 'leave'],
  ] as const)('%s', (_, before, now, step) => {
    expect(chooseStep(before, now)).toBe(step)
  })

  test.each([
    ['the pointer goes from the opener into its popup', look('A', 'A'), look(undefined, 'A'), 'stay'],
    ['a thing under the pointer opens its popup', look('A'), look(undefined, 'A'), 'stay'],
    ['the popup closes away from the pointer', look(undefined, 'A'), look(), 'leave'],
    ['the open popup changes its opener', look(undefined, 'A'), look(undefined, 'B'), 'fly'],
    ['the pointer goes from an open opener to the next thing', look('A', 'A'), look('B', 'A'), 'fly'],
  ] as const)('with a popup: %s', (_, before, now, step) => {
    expect(chooseStep(before, now)).toBe(step)
  })

  test('a thing whose opener keeps its own look gets the highlight at once', () => {
    expect(chooseStep(look(undefined, 'A'), look('B', 'A'))).toBe('appear')
  })

  test('a highlight that leaves the group fades in place instead of going back to the opener', () => {
    expect(chooseStep(look('C', 'A'), look(undefined, 'A'))).toBe('leave')
  })
})
