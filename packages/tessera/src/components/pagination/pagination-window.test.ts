import { describe, expect, it } from 'vitest'
import { clampPage, pageWindow, placedCells } from './pagination-window'

describe('page window', () => {
  it('shows every page when they all fit', () => {
    expect(pageWindow(3, 7, 7)).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(pageWindow(1, 1, 7)).toEqual([1])
  })

  it('folds the pages after the start, around the middle and before the end', () => {
    expect(pageWindow(4, 24, 7)).toEqual([1, 2, 3, 4, 5, 'after', 24])
    expect(pageWindow(5, 24, 7)).toEqual([1, 'before', 4, 5, 6, 'after', 24])
    expect(pageWindow(20, 24, 7)).toEqual([1, 'before', 19, 20, 21, 'after', 24])
    expect(pageWindow(21, 24, 7)).toEqual([1, 'before', 20, 21, 22, 23, 24])
  })

  it.each([5, 7])('keeps %i cells on every page, with the page and its neighbours in sight', (cells) => {
    for (const count of [cells + 1, 24, 100]) {
      for (let page = 1; page <= count; page++) {
        const shown = pageWindow(page, count, cells)
        expect(shown).toHaveLength(cells)
        expect(shown).toContain(page)
        expect(shown[0]).toBe(1)
        expect(shown.at(-1)).toBe(count)
        expect(new Set(shown).size).toBe(cells)
      }
    }
  })

  it('never folds a single page', () => {
    for (const cells of [5, 7]) {
      for (let page = 1; page <= 24; page++) {
        const shown = pageWindow(page, 24, cells)
        shown.forEach((cell, index) => {
          if (typeof cell === 'number') return
          expect(Number(shown[index + 1]) - Number(shown[index - 1])).toBeGreaterThan(2)
        })
      }
    }
  })
})

describe('placed cells', () => {
  const inRoom = (page: number, count: number, room: 'wide' | 'narrow') =>
    placedCells(page, count).filter((placed) => placed.room === undefined || placed.room === room).map(({ cell }) => cell)

  it('holds both windows in one row and in order', () => {
    for (const count of [1, 5, 6, 7, 8, 24, 100]) {
      for (let page = 1; page <= count; page++) {
        expect(inRoom(page, count, 'wide')).toEqual(pageWindow(page, count, 7))
        expect(inRoom(page, count, 'narrow')).toEqual(pageWindow(page, count, 5))
      }
    }
  })
})

describe('clamped page', () => {
  it('stays between the first and the last page', () => {
    expect([clampPage(0, 24), clampPage(30, 24), clampPage(7.2, 24), clampPage(3, 0)]).toEqual([1, 24, 7, 1])
  })
})
