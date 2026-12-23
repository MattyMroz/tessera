import { expect, test } from 'vitest'
import { findGroupSign, findNumber } from './number-text'

test.each([
  ['62%', 62, '62'],
  ['$1 250.50', 1250.5, '1 250.50'],
  ['0,5 em', 0.5, '0,5'],
  ['\u22125 dB', -5, '\u22125'],
  ['-0.05', -0.05, '-0.05'],
  ['.5', 0.5, '.5'],
  ['46 of 100', 46, '46'],
])('the number in "%s" is %d, written as "%s"', (text, value, written) => {
  const found = findNumber(text, undefined)
  expect(found?.value).toBe(value)
  expect(text.slice(found?.start, found?.end)).toBe(written)
})

test.each(['Medium', '', '-', '1,2,3'])('"%s" has no number', (text) => {
  expect(findNumber(text, undefined)).toBeUndefined()
})

test.each([
  ['a comma', { min: 0, max: 2000 }, (value: number) => `$${value.toLocaleString('en')}`, ','],
  ['a dot', { min: 0, max: 2000 }, (value: number) => value.toLocaleString('de'), '.'],
  ['an apostrophe', { min: 0, max: 2000 }, (value: number) => String(value).replace(/(\d)(\d{3})$/, "$1'$2"), "'"],
  ['the sign of the longer end', { min: -5000, max: 0 }, (value: number) => value.toLocaleString('en'), ','],
  ['nothing when the biggest number has no thousands', { min: 0, max: 900 }, (value: number) => value.toLocaleString('en'), undefined],
  ['nothing when a comma is a decimal sign', { min: 0, max: 1.25 }, (value: number) => String(value).replace('.', ','), undefined],
  ['nothing when a space does it', { min: 0, max: 20_000 }, (value: number) => value.toLocaleString('pl'), undefined],
])('digits are grouped by %s', (_, range, format, sign) => {
  expect(findGroupSign(format, range)).toBe(sign)
})

test.each([
  ['1,250.5', ',', 1250.5],
  ['1.250,5', '.', 1250.5],
  ["1'250", "'", 1250],
  ['1,25', undefined, 1.25],
])('"%s" with the group sign %s is %d', (text, sign, value) => {
  expect(findNumber(text, sign)?.value).toBe(value)
})
