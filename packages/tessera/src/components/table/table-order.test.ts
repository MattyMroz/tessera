import { describe, expect, test } from 'vitest'
import { chooseItems, findNextSort, readChoice, sortItems, type TableSort } from './table-order'

const ITEMS = [
  { id: 'b', pages: 2 },
  { id: 'a', pages: 2 },
  { id: 'c', pages: 1 },
]
const byPages = (first: { readonly pages: number }, second: { readonly pages: number }): number => first.pages - second.pages
const idsOf = (sort: TableSort | null): readonly string[] => sortItems(ITEMS, sort, byPages).map(({ id }) => id)

describe('the order of a table', () => {
  test('goes up, down and back to the data with three clicks on one column', () => {
    const up = findNextSort(null, 'pages')
    const down = findNextSort(up, 'pages')
    expect([up, down, findNextSort(down, 'pages')]).toEqual([{ column: 'pages', direction: 'ascending' }, { column: 'pages', direction: 'descending' }, null])
  })

  test('starts again on another column', () => {
    expect(findNextSort({ column: 'pages', direction: 'descending' }, 'name')).toEqual({ column: 'name', direction: 'ascending' })
  })

  test('leaves equal rows in the order of the data, both ways', () => {
    expect(idsOf({ column: 'pages', direction: 'ascending' })).toEqual(['c', 'b', 'a'])
    expect(idsOf({ column: 'pages', direction: 'descending' })).toEqual(['b', 'a', 'c'])
  })

  test('is the order of the data without a sort and without a rule for the column', () => {
    expect(idsOf(null)).toEqual(['b', 'a', 'c'])
    expect(sortItems(ITEMS, { column: 'state', direction: 'ascending' }, undefined)).toBe(ITEMS)
  })
})

describe('the choice of rows', () => {
  test('is all, some or none of the shown rows', () => {
    const choiceOf = (...chosen: readonly string[]): string => readChoice(['a', 'b'], new Set(chosen))
    expect([choiceOf(), choiceOf('a'), choiceOf('b', 'a'), choiceOf('hidden')]).toEqual(['none', 'some', 'all', 'none'])
    expect(readChoice([], new Set(['a']))).toBe('none')
  })

  test('keeps the rows that are not shown', () => {
    expect(chooseItems(['hidden', 'a'], ['a', 'b'], true)).toEqual(['hidden', 'a', 'b'])
    expect(chooseItems(['hidden', 'a'], ['a', 'b'], false)).toEqual(['hidden'])
  })
})
