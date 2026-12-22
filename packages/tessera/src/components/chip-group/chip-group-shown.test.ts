import { describe, expect, it } from 'vitest'
import { shownChips, toggled, withKept } from './chip-group-shown'

const OPTIONS = ['a', 'b', 'c', 'd', 'e', 'f'].map((value) => ({ value }))
const values = (max: number | undefined, kept: readonly string[]): string => shownChips(OPTIONS, max, kept).map(({ value }) => value).join('')

describe('chips in sight', () => {
  it('shows the first ones and the kept ones in their own order', () => {
    expect(values(2, [])).toBe('ab')
    expect(values(2, ['e'])).toBe('abe')
    expect(values(2, ['e', 'a'])).toBe('abe')
  })

  it('shows all of them without a limit or when only one would be hidden', () => {
    expect(values(undefined, [])).toBe('abcdef')
    expect(values(5, [])).toBe('abcdef')
    expect(values(3, ['e', 'f'])).toBe('abcdef')
    expect(values(9, [])).toBe('abcdef')
  })
})

describe('kept chips', () => {
  it('keeps a chip after it is turned off and adds one that was turned on elsewhere', () => {
    const kept = ['e']
    expect(withKept(kept, [])).toBe(kept)
    expect(withKept(kept, ['e'])).toBe(kept)
    expect(withKept(kept, ['e', 'd'])).toEqual(['e', 'd'])
  })
})

describe('toggled choice', () => {
  it('adds a missing value at the end and removes a present one', () => {
    expect(toggled(['a'], 'b')).toEqual(['a', 'b'])
    expect(toggled(['a', 'b'], 'a')).toEqual(['b'])
  })
})
