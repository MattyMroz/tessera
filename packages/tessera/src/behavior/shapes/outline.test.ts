import { expect, test } from 'vitest'
import { cutTo, isSeen, joinLines, measureAll, toLocal, writePath, type Box } from './outline'

function box(left: number, right: number, top: number, bottom: number): Box {
  return { left, right, top, bottom }
}

test('pieces of text on one line become one line, and the next line starts a new one', () => {
  expect(joinLines([box(0, 40, 0, 16), box(44, 90, 2, 18), box(0, 30, 20, 36)])).toEqual([box(0, 90, 0, 16), box(0, 30, 20, 36)])
})

test('a piece that stands before the others on its line widens the line to its start', () => {
  expect(joinLines([box(40, 90, 0, 16), box(0, 36, 0, 16)])).toEqual([box(0, 90, 0, 16)])
})

test('no pieces give no lines', () => {
  expect(joinLines([])).toEqual([])
})

test('a box is cut to the window it is seen through, and one outside of it is not seen', () => {
  expect(cutTo(box(0, 100, 10, 30), box(20, 80, 0, 20))).toEqual(box(20, 80, 10, 20))
  expect(isSeen(cutTo(box(0, 100, 30, 40), box(0, 100, 0, 20)))).toBe(false)
  expect(isSeen(box(0, 1, 0, 1))).toBe(true)
})

test('a shape measured in a window that is still opening gets its real size back', () => {
  expect(toLocal({ ...box(20, 60, 10, 20), corner: 5 }, { left: 10, top: 5 }, 0.5)).toEqual({ ...box(20, 100, 10, 30), corner: 5 })
})

test('all boxes together stand in one box', () => {
  expect(measureAll([box(10, 20, 30, 40), box(0, 15, 35, 60)])).toEqual(box(0, 20, 30, 60))
})

test('a shape is written from the start of the whole, with a corner that is never bigger than half of its side', () => {
  expect(writePath([{ ...box(10, 30, 10, 20), corner: 50 }], { left: 10, top: 10 })).toBe('M5 0L15 0A5 5 0 0 1 20 5L20 5A5 5 0 0 1 15 10L5 10A5 5 0 0 1 0 5L0 5A5 5 0 0 1 5 0Z')
})

test('a shape without a corner is written with four straight lines', () => {
  expect(writePath([{ ...box(0, 10, 0, 10), corner: 0 }], { left: 0, top: 0 })).toBe('M0 0L10 0A0 0 0 0 1 10 0L10 10A0 0 0 0 1 10 10L0 10A0 0 0 0 1 0 10L0 0A0 0 0 0 1 0 0Z')
})
