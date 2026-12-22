import { describe, expect, it } from 'vitest'
import { blocksOf, type ListboxEntry } from './listbox-rows'

const PAGES: readonly ListboxEntry[] = ['1', '2', '3', '4', '5'].map((value) => ({ value, label: value }))
const GROUPED: readonly ListboxEntry[] = [
  { label: 'Today', options: [{ value: 'a', label: 'a' }, { value: 'b', label: 'b' }] },
  { label: 'Yesterday', options: [{ value: 'c', label: 'c' }] },
]

describe('blocks of chosen rows', () => {
  it('joins neighbours into one block and keeps a gap between separate ones', () => {
    expect(blocksOf(PAGES, new Set(['1', '2', '3', '5']))).toEqual([
      { from: 1, to: 4 },
      { from: 5, to: 6 },
    ])
  })

  it('takes the whole list as one block and nothing as none', () => {
    expect(blocksOf(PAGES, new Set(['1', '2', '3', '4', '5']))).toEqual([{ from: 1, to: 6 }])
    expect(blocksOf(PAGES, new Set())).toEqual([])
    expect(blocksOf([], new Set(['1']))).toEqual([])
  })

  it('counts the name of a group as a line and never joins across it', () => {
    expect(blocksOf(GROUPED, new Set(['a', 'b', 'c']))).toEqual([
      { from: 2, to: 4 },
      { from: 5, to: 6 },
    ])
  })

  it('ignores a chosen value that is not in the list', () => {
    expect(blocksOf(PAGES, new Set(['2', 'gone']))).toEqual([{ from: 2, to: 3 }])
  })
})
