import { describe, expect, it } from 'vitest'
import { columnsOf } from './counter-roll'

function changed(text: string, before: string): string {
  return columnsOf(text, before)
    .map(({ now, was }) => (was === undefined ? now : `[${was}${now}]`))
    .join('')
}

describe('columnsOf', () => {
  it('rolls only the digits that changed', () => {
    expect(changed('1,284', '1,279')).toBe('1,2[78][94]')
  })

  it('lines the digits up by their place from the end when the number gets longer or shorter', () => {
    expect(changed('100', '99')).toBe('1[90][90]')
    expect(changed('99', '100')).toBe('[09][09]')
  })

  it('swaps signs, separators and units without a roll', () => {
    expect(changed('-5 kg', '12 lb')).toBe('-5 kg'.replace('5', '[25]'))
  })

  it('gives every column a key that stays with its place', () => {
    expect(columnsOf('1,284', '1,284').map(({ place }) => place)).toEqual([5, 4, 3, 2, 1])
  })
})
