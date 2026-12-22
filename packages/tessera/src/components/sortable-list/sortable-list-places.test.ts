import { describe, expect, it } from 'vitest'
import { jumped, moved, placeAt, placeShift, pullAt, pulledTo, reachOf, shiftOf, wayTo, within, type Place } from './sortable-list-places'

const EQUAL: readonly Place[] = [0, 1, 2, 3].map((index) => ({ top: index * 42, height: 40 }))
const UNEQUAL: readonly Place[] = [
  { top: 0, height: 40 },
  { top: 42, height: 80 },
  { top: 124, height: 40 },
]

const shifts = (places: readonly Place[], from: number, to: number): number[] => places.map((_, index) => shiftOf(places, index, from, to))

describe('place under a carried row', () => {
  it('changes when the front edge passes the middle of a neighbour, down and up', () => {
    expect(placeAt(EQUAL, 0, 21)).toBe(0)
    expect(placeAt(EQUAL, 0, 23)).toBe(1)
    expect(placeAt(EQUAL, 0, 130)).toBe(3)
    expect(placeAt(EQUAL, 3, -21)).toBe(3)
    expect(placeAt(EQUAL, 3, -23)).toBe(2)
    expect(placeAt(EQUAL, 3, -999)).toBe(0)
  })

  it('asks for half of a high neighbour, not for half of the carried row', () => {
    expect(placeAt(UNEQUAL, 0, 41)).toBe(0)
    expect(placeAt(UNEQUAL, 0, 43)).toBe(1)
  })
})

describe('way of the rows', () => {
  it('moves the neighbours by the height of the carried row and the row itself to its place', () => {
    expect(shifts(EQUAL, 0, 2)).toEqual([84, -42, -42, 0])
    expect(shifts(EQUAL, 3, 1)).toEqual([0, 42, 42, -84])
    expect(shifts(EQUAL, 1, 1)).toEqual([0, 0, 0, 0])
  })

  it('lines up the edges of rows of different heights', () => {
    expect(wayTo(UNEQUAL, 0, 1)).toBe(82)
    expect(shifts(UNEQUAL, 0, 1)).toEqual([82, -42, 0])
    expect(shifts(UNEQUAL, 1, 0)).toEqual([82, -42, 0])
  })

  it('keeps the row inside the list', () => {
    expect(within(EQUAL, 1, 999)).toBe(84)
    expect(within(EQUAL, 1, -999)).toBe(-42)
    expect(within(EQUAL, 1, 10)).toBe(10)
  })
})

describe('numbers of the places', () => {
  it('stand still between equal rows and follow the edges of unequal ones', () => {
    expect(EQUAL.map((_, place) => placeShift(EQUAL, place, 0, 3))).toEqual([0, 0, 0, 0])
    expect(UNEQUAL.map((_, place) => placeShift(UNEQUAL, place, 0, 1))).toEqual([0, 40, 0])
  })
})

describe('new order', () => {
  it('takes one item out and puts it into its place', () => {
    expect(moved(['a', 'b', 'c', 'd'], 0, 2)).toEqual(['b', 'c', 'a', 'd'])
    expect(moved(['a', 'b', 'c', 'd'], 3, 0)).toEqual(['d', 'a', 'b', 'c'])
    expect(moved(['a', 'b'], 1, 1)).toEqual(['a', 'b'])
  })

  it('names only the rows that jump over others, not those that make room', () => {
    expect(jumped(['a', 'b', 'c', 'd'], ['b', 'c', 'd', 'a'])).toEqual(['a'])
    expect(jumped(['a', 'b', 'c', 'd'], ['d', 'a', 'b', 'c'])).toEqual(['d'])
    expect(jumped(['a', 'b', 'c', 'd', 'e'], ['c', 'a', 'e', 'b', 'd'])).toHaveLength(2)
    expect(jumped(['a', 'b', 'c'], ['a', 'x', 'c'])).toEqual([])
    expect(jumped([], ['a'])).toEqual([])
  })
})

describe('pull at an edge', () => {
  it('grows toward the edge, stays full beyond it and is nothing in the middle', () => {
    expect(pullAt(200, 0, 400)).toBe(0)
    expect(pullAt(24, 0, 400)).toBe(-0.5)
    expect(pullAt(-90, 0, 400)).toBe(-1)
    expect(pullAt(388, 0, 400)).toBe(0.75)
    expect(pullAt(900, 0, 400)).toBe(1)
  })

  it('splits a low window into two halves and does nothing in none', () => {
    expect(pullAt(10, 0, 40)).toBe(-0.5)
    expect(pullAt(30, 0, 40)).toBe(0.5)
    expect(pullAt(5, 0, 0)).toBe(0)
  })

  it('reaches as far as the hidden rows and not farther', () => {
    const view = { top: 0, bottom: 400 }
    expect(reachOf(view, { top: 100, bottom: 300 }, 500, 2000)).toEqual({ from: 500, to: 500 })
    expect(reachOf(view, { top: -200, bottom: 900 }, 500, 2000)).toEqual({ from: 252, to: 1048 })
    expect(reachOf(view, { top: -200, bottom: 900 }, 200, 700)).toEqual({ from: 0, to: 700 })
  })

  it('stops at the end of the reach and never jumps back into it', () => {
    const reach = { from: 100, to: 300 }
    expect(pulledTo(290, 20, reach)).toBe(300)
    expect(pulledTo(110, -20, reach)).toBe(100)
    expect(pulledTo(340, 20, reach)).toBe(340)
    expect(pulledTo(40, -20, reach)).toBe(40)
    expect(pulledTo(40, 20, reach)).toBe(60)
  })
})
