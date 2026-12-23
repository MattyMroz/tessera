import { describe, expect, test } from 'vitest'
import { toNumber } from './pillar'

describe('toNumber', () => {
  test('a length keeps its pixels', () => {
    expect(toNumber('--ts-size-cell', ' 32px')).toBe(32)
  })

  test('a time in seconds or milliseconds becomes milliseconds', () => {
    expect(toNumber('--ts-motion-move', '0.24s')).toBe(240)
    expect(toNumber('--ts-motion-move', '240ms')).toBe(240)
  })

  test('a plain number stays as it is', () => {
    expect(toNumber('--ts-state-press-scale', '0.97')).toBe(0.97)
  })

  test.each(['', 'calc(32px - 8px)', 'none'])('a value that is not a number, "%s", names the variable', (written) => {
    expect(() => toNumber('--ts-size-cell', written)).toThrow('--ts-size-cell')
  })
})
