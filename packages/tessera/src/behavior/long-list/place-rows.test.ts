import { describe, expect, test } from 'vitest'
import { findRow, findShown, listRows, placeRows } from './place-rows'

const SIZES = { line: 32, lines: 48, bar: 40, near: 8, seam: 2 }
const KINDS = ['title', 'line', 'lines', 'title', 'bar'] as const
const STARTS = [0, 34, 68, 118, 160, 202]

describe('placeRows', () => {
  test('a number of rows stands in lines', () => {
    expect(placeRows(3, SIZES)).toEqual([0, 34, 68, 102])
  })

  test('every kind has its height and a later title stands further from the row before it', () => {
    expect(placeRows(KINDS, SIZES)).toEqual(STARTS)
  })

  test('no rows take no room', () => {
    expect(placeRows([], SIZES)).toEqual([0])
  })
})

describe('findRow', () => {
  test.each([
    ['before the list', -50, 0],
    ['at the start of a row', 68, 2],
    ['inside a row', 117, 2],
    ['after the list', 900, 4],
  ])('%s', (_, at, row) => {
    expect(findRow(STARTS, at)).toBe(row)
  })
})

describe('findShown', () => {
  test('a title never comes first, because the room before it hangs on the row before', () => {
    expect(findShown(KINDS, STARTS, 120, 170)).toEqual({ first: 2, last: 4 })
  })

  test('the first title of the list may come first', () => {
    expect(findShown(KINDS, STARTS, 0, 40)).toEqual({ first: 0, last: 1 })
  })
})

describe('listRows', () => {
  test('the room of the rows left out stands before the first one', () => {
    expect(listRows(5, placeRows(5, SIZES), { first: 2, last: 3 }, undefined)).toEqual([
      { index: 2, room: 68 },
      { index: 3, room: 0 },
    ])
  })

  test('a kept row stays with the rooms around it', () => {
    expect(listRows(9, placeRows(9, SIZES), { first: 4, last: 5 }, 1)).toEqual([
      { index: 1, room: 34 },
      { index: 4, room: 68 },
      { index: 5, room: 0 },
    ])
  })

  test('a list that got shorter shows what is left', () => {
    expect(listRows(2, placeRows(2, SIZES), { first: 40, last: 60 }, 50)).toEqual([{ index: 1, room: 34 }])
    expect(listRows(0, placeRows(0, SIZES), { first: 4, last: 9 }, undefined)).toEqual([])
  })
})
