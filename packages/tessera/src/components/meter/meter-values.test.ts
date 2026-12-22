import { expect, it } from 'vitest'
import { cellsOf, levelAfterKey, levelAt, shadeOf, shareOf, sharesOf, type MeterLevel } from './meter-values'

const LEVELS: readonly MeterLevel[] = [
  { from: 0, label: 'Healthy' },
  { from: 70, label: 'Filling up', tone: 'warning' },
  { from: 90, label: 'Critical', tone: 'danger' },
]

it.each([
  [0, 0, 15, 0],
  [12, 0, 15, 0.8],
  [20, 0, 15, 1],
  [-5, 0, 15, 0],
  [15, 10, 20, 0.5],
  [0, 0, 0, 0],
  [3, 0, 0, 1],
])('reads %s between %s and %s as a share of %s', (value, min, max, share) => {
  expect(shareOf(value, min, max)).toBeCloseTo(share)
})

it.each([
  [0, 'Healthy'],
  [69.9, 'Healthy'],
  [70, 'Filling up'],
  [90, 'Critical'],
  [140, 'Critical'],
])('names the value %s %s', (value, label) => {
  expect(levelAt(value, LEVELS)?.label).toBe(label)
})

it('names a value by its highest reached level when the levels come in any order', () => {
  expect(levelAt(75, [...LEVELS].reverse())?.label).toBe('Filling up')
})

it('gives no level under the first one and none without levels', () => {
  expect(levelAt(1, [{ from: 5, label: 'Some' }])).toBeUndefined()
  expect(levelAt(1, [])).toBeUndefined()
})

it('gives the first four parts a shade each and the next ones the last shade', () => {
  expect([0, 1, 2, 3, 4, 9].map(shadeOf)).toEqual([1, 2, 3, 4, 4, 4])
})

it('gives every part its share of the capacity', () => {
  sharesOf([6, 3, 1], 20).forEach((share, index) => expect(share).toBeCloseTo([0.3, 0.15, 0.05][index] ?? 0))
})

it('stops the parts at the capacity', () => {
  expect(sharesOf([15, 10, 5], 20)).toEqual([0.75, 0.25, 0])
})

it.each([
  [0, [0]],
  [2, [0.5]],
  [4, [1]],
  [5, [1, 0.25]],
  [8, [1, 1]],
  [9, [1, 1, 0.25]],
])('divides the level %s into the bars %j', (value, cells) => {
  expect(cellsOf(value, 4)).toEqual(cells)
})

it.each([
  ['ArrowRight', false, 7],
  ['ArrowRight', true, 5],
  ['ArrowUp', false, 7],
  ['ArrowDown', false, 5],
  ['PageUp', false, 10],
  ['PageDown', false, 2],
  ['Home', false, 0],
  ['End', false, 32],
])('moves the level 6 with %s in a right-to-left page %s to %s', (key, rtl, level) => {
  expect(levelAfterKey(key, 6, 4, 32, rtl)).toBe(level)
})

it('keeps the level inside the scale and leaves other keys alone', () => {
  expect(levelAfterKey('PageUp', 30, 4, 32, false)).toBe(32)
  expect(levelAfterKey('PageDown', 1, 4, 32, false)).toBe(0)
  expect(levelAfterKey('a', 6, 4, 32, false)).toBeUndefined()
})
