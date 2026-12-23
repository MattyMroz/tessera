import { expect, test } from 'vitest'
import { isHeadingInto } from './heading'

const RIGHT = { left: 200, right: 400, top: 100, bottom: 300 }
const LEFT = { left: 0, right: 100, top: 100, bottom: 300 }

test('a pointer that goes across towards the submenu is heading into it', () => {
  expect(isHeadingInto({ x: 150, y: 120 }, { x: 160, y: 130 }, RIGHT)).toBe(true)
  expect(isHeadingInto({ x: 150, y: 120 }, { x: 140, y: 130 }, LEFT)).toBe(true)
})

test('a pointer that goes down, back or past the corner is not', () => {
  expect(isHeadingInto({ x: 150, y: 120 }, { x: 150, y: 140 }, RIGHT)).toBe(false)
  expect(isHeadingInto({ x: 150, y: 120 }, { x: 140, y: 120 }, RIGHT)).toBe(false)
  expect(isHeadingInto({ x: 150, y: 120 }, { x: 155, y: 180 }, RIGHT)).toBe(false)
})

test('a pointer that is already over the edge has arrived', () => {
  expect(isHeadingInto({ x: 190, y: 120 }, { x: 205, y: 90 }, RIGHT)).toBe(true)
})
