import { describe, expect, it } from 'vitest'
import { countState, lengthOf, plainCount } from './textarea-count'

describe('count', () => {
  it('counts the characters as maxLength does', () => {
    expect(lengthOf('Shout')).toBe(5)
    expect(lengthOf('one\ntwo')).toBe(7)
    expect(lengthOf(undefined)).toBe(0)
    expect(lengthOf('')).toBe(0)
  })

  it('warns in the last tenth of the limit and up to its last character', () => {
    expect(countState(134, 150)).toBe('within')
    expect(countState(135, 150)).toBe('near')
    expect(countState(150, 150)).toBe('near')
  })

  it('reports an error from the first character over the limit', () => {
    expect(countState(151, 150)).toBe('over')
  })

  it('writes numbers only', () => {
    expect(plainCount(123, 150)).toBe('123 / 150')
  })
})
