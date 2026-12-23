import { expect, test } from 'vitest'
import { findScroll } from './keep-in-view'

const SEEN = { start: 0, end: 100 }

test.each([
  ['a thing in view stays where it is', { start: 20, end: 60 }, 0],
  ['a thing before the start comes with its edge', { start: -30, end: 10 }, -40],
  ['a thing after the end comes with its edge', { start: 80, end: 130 }, 40],
  ['a thing longer than the view shows its start', { start: 40, end: 300 }, 30],
])('%s', (_, thing, scroll) => {
  expect(findScroll(thing, SEEN, 10)).toBe(scroll)
})
