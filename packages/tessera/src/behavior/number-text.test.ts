import { expect, test } from 'vitest'
import { findNumber, groupsByComma } from './number-text'

test.each([
  ['62%', 62, '62'],
  ['$1 250.50', 1250.5, '1 250.50'],
  ['0,5 em', 0.5, '0,5'],
  ['\u22125 dB', -5, '\u22125'],
  ['-0.05', -0.05, '-0.05'],
  ['.5', 0.5, '.5'],
  ['46 of 100', 46, '46'],
])('the number in "%s" is %d, written as "%s"', (text, value, written) => {
  const found = findNumber(text, false)
  expect(found?.value).toBe(value)
  expect(text.slice(found?.start, found?.end)).toBe(written)
})

test.each(['Medium', '', '-', '1,2,3'])('"%s" has no number', (text) => {
  expect(findNumber(text, false)).toBeUndefined()
})

test('a comma groups the digits only when the shown number says so', () => {
  expect(groupsByComma('$1,250', 1250)).toBe(true)
  expect(groupsByComma('1,250', 1.25)).toBe(false)
  expect(groupsByComma('1250', 1250)).toBe(false)
  expect(findNumber('2,500', true)?.value).toBe(2500)
  expect(findNumber('2,500', false)?.value).toBe(2.5)
})
