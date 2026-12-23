import { describe, expect, test } from 'vitest'
import { findSuccessor, hasSome, listRows, toggleItems, type TreeItem } from './tree-rows'

const FILES: readonly TreeItem[] = [
  {
    id: 'book',
    title: 'Book',
    items: [
      { id: 'one', title: 'One', items: [{ id: 'page', title: 'Page', icon: 'P' }] },
      { id: 'two', title: 'Two' },
      { id: 'three', title: 'Three' },
    ],
  },
  { id: 'empty', title: 'Empty', items: [] },
]

const idsOf = (openItems: readonly string[], items = FILES): readonly string[] => listRows(items, openItems).map(({ item }) => item.id)

describe('the rows of a tree', () => {
  test('show what stands in open branches only', () => {
    expect(idsOf([])).toEqual(['book', 'empty'])
    expect(idsOf(['one'])).toEqual(['book', 'empty'])
    expect(idsOf(['book', 'one'])).toEqual(['book', 'one', 'page', 'two', 'three', 'empty'])
  })

  test('know their place among the siblings', () => {
    const rows = listRows(FILES, ['book', 'one'])
    expect(rows.map(({ level }) => level)).toEqual([0, 1, 2, 1, 1, 0])
    expect(rows.map(({ position, siblings }) => `${position}/${siblings}`)).toEqual(['1/2', '1/3', '1/1', '2/3', '3/3', '2/2'])
    expect(rows.map(({ parent }) => parent)).toEqual([undefined, 'book', 'one', 'book', 'book', undefined])
  })

  test('count a branch without anything inside as a leaf', () => {
    expect(listRows(FILES, ['empty']).map(({ isOpen }) => isOpen)).toEqual([false, undefined])
  })

  test('find a thing at any depth, also in a closed branch', () => {
    expect(hasSome(FILES, ({ icon }) => icon !== undefined)).toBe(true)
    expect(hasSome(FILES, ({ disabled }) => disabled === true)).toBe(false)
  })
})

test('a toggled branch joins the open ones or leaves them', () => {
  expect(toggleItems(['a', 'b'], ['b', 'c'])).toEqual(['a', 'c'])
})

describe('the focus of a row that is gone', () => {
  const before = listRows(FILES, ['book', 'one'])

  test('goes to the branch that was closed over it', () => {
    expect(findSuccessor(before, listRows(FILES, ['book']), 'page')).toBe('one')
    expect(findSuccessor(before, listRows(FILES, []), 'page')).toBe('book')
  })

  test('goes to the next row after a removal, and to the one before when it was the last', () => {
    const without = (...gone: readonly string[]): readonly TreeItem[] =>
      FILES.filter(({ id }) => !gone.includes(id)).map((item) => (item.id === 'book' ? { ...item, items: item.items?.filter(({ id }) => !gone.includes(id)) } : item))
    expect(findSuccessor(before, listRows(without('one'), ['book', 'one']), 'page')).toBe('two')
    expect(findSuccessor(before, listRows(without('two'), ['book', 'one']), 'two')).toBe('three')
    expect(findSuccessor(before, listRows(without('three', 'empty'), ['book', 'one']), 'three')).toBe('two')
  })

  test('goes nowhere when nothing is left', () => {
    expect(findSuccessor(before, [], 'page')).toBeUndefined()
  })
})
