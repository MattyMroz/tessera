import { expect, it } from 'vitest'
import { cellsOf, levelAt, shareOf, spansOf, type MeterLevel } from './meter-values'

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

it('lays the parts one after another on the scale', () => {
  const spans = spansOf([6, 3, 1], 0, 20)
  expect(spans.map(({ start }) => start)).toEqual([0, 0.3, 0.45])
  spans.forEach(({ size }, index) => expect(size).toBeCloseTo([0.3, 0.15, 0.05][index] ?? 0))
})

it('stops the parts at the end of the scale', () => {
  expect(spansOf([15, 10, 5], 0, 20)).toEqual([
    { start: 0, size: 0.75 },
    { start: 0.75, size: 0.25 },
    { start: 1, size: 0 },
  ])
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
