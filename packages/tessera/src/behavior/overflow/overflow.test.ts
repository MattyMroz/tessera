import { describe, expect, it } from 'vitest'
import { chooseHidden, keepWidestMore, orderFromEnd } from './overflow'
import type { RowSizes } from './row-sizes'

const GAP = 4
const MORE = 30
const WIDTHS = [40, 50, 60]
const ALL = 40 + GAP + 50 + GAP + 60
const FROM_END = [[2], [1], [0]]

function sizeRow(widths: readonly number[], room: number, more = MORE): RowSizes {
  const all = widths.reduce((sum, width) => sum + width + GAP, widths.length > 0 ? -GAP : 0)
  return { room, all, more: more + GAP, things: widths.map((width) => width + GAP) }
}

describe('chooseHidden from the end', () => {
  it('hides nothing and needs no more button when everything fits exactly', () => {
    expect(chooseHidden(sizeRow(WIDTHS, ALL), FROM_END)).toEqual([])
  })

  it('keeps room for the more button as soon as one thing does not fit', () => {
    expect(chooseHidden(sizeRow(WIDTHS, ALL - 1), FROM_END)).toEqual([2])
    expect(chooseHidden(sizeRow(WIDTHS, 40 + GAP + 50 + GAP + MORE), FROM_END)).toEqual([2])
    expect(chooseHidden(sizeRow(WIDTHS, 40 + GAP + 50 + GAP + MORE - 1), FROM_END)).toEqual([1, 2])
  })

  it('hides everything when not even one thing fits beside the more button', () => {
    expect(chooseHidden(sizeRow(WIDTHS, 40 + GAP + MORE - 1), FROM_END)).toEqual([0, 1, 2])
    expect(chooseHidden(sizeRow(WIDTHS, 0), FROM_END)).toEqual([0, 1, 2])
  })

  it('hides on when the more button is wider than the thing it stands for', () => {
    expect(chooseHidden(sizeRow([20, 20, 20], 67, 60), FROM_END)).toEqual([0, 1, 2])
    expect(chooseHidden(sizeRow([20, 20, 20], 67, 40), FROM_END)).toEqual([1, 2])
  })

  it('takes one thing or none at all without a slip', () => {
    expect(chooseHidden(sizeRow([40], 40), [[0]])).toEqual([])
    expect(chooseHidden(sizeRow([40], 39), [[0]])).toEqual([0])
    expect(chooseHidden(sizeRow([], 100), [])).toEqual([])
    expect(chooseHidden(sizeRow([], 0), [])).toEqual([])
  })

  it('bears the noise of fractions but not a hundredth of a pixel more', () => {
    expect(chooseHidden({ room: 0.1 + 0.2, all: 0.3 + 1e-9, more: 1, things: [0.1, 0.2] }, [[1], [0]])).toEqual([])
    expect(chooseHidden({ room: 100, all: 100.016, more: 10, things: [50, 50.016] }, [[1], [0]])).toEqual([1])
  })
})

describe('chooseHidden in a given order', () => {
  const PATH = [60, 60, 60, 60, 60]

  it('hides the middle of a path first and answers in the order of the row', () => {
    expect(chooseHidden(sizeRow(PATH, 260), [[2], [1], [3]])).toEqual([1, 2])
  })

  it('never hides a thing that the order leaves out', () => {
    expect(chooseHidden(sizeRow(PATH, 0), [[2], [1], [3]])).toEqual([1, 2, 3])
    expect(chooseHidden(sizeRow(PATH, 0), [])).toEqual([])
  })

  it('hides the things of one step together', () => {
    expect(chooseHidden(sizeRow(PATH, 290), [[4, 3], [2]])).toEqual([3, 4])
  })
})

describe('orderFromEnd', () => {
  it('goes from the last thing to the first', () => {
    expect(orderFromEnd([false, false, false])).toEqual([[2], [1], [0]])
    expect(orderFromEnd([])).toEqual([])
  })

  it('hides a line together with the thing after it, so no line stands at the end', () => {
    expect(orderFromEnd([false, false, true, false, false])).toEqual([[4], [3, 2], [1], [0]])
    expect(orderFromEnd([false, true, true, false])).toEqual([[3, 2, 1], [0]])
  })

  it('hides a line that already stands at the end on its own', () => {
    expect(orderFromEnd([false, true])).toEqual([[1], [0]])
  })
})

describe('keepWidestMore', () => {
  const wide = sizeRow(WIDTHS, 120, 34)
  const narrow = sizeRow(WIDTHS, 120, 30)

  it('keeps the widest more button of one row, so its number cannot swing between two widths', () => {
    expect(keepWidestMore(wide, narrow)).toEqual(wide)
    expect(keepWidestMore(narrow, wide)).toEqual(wide)
  })

  it('starts again when the room or the things change', () => {
    expect(keepWidestMore(wide, { ...narrow, room: 121 }).more).toBe(narrow.more)
    expect(keepWidestMore(wide, { ...narrow, all: ALL + 1 }).more).toBe(narrow.more)
    expect(keepWidestMore(undefined, narrow)).toEqual(narrow)
  })
})
