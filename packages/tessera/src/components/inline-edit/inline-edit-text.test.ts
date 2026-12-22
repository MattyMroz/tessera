import { expect, it } from 'vitest'
import { keptText, stemLength } from './inline-edit-text'

const FREE = { required: false, multiline: false }

it('keeps the typed text without the spaces around it', () => {
  expect(keptText('  Low tide ', 'Old', FREE)).toBe('Low tide')
  expect(keptText('   ', 'Old', FREE)).toBe('')
})

it('brings back the old text when a required one is cleared', () => {
  expect(keptText('  ', 'Old', { ...FREE, required: true })).toBe('Old')
  expect(keptText('New', 'Old', { ...FREE, required: true })).toBe('New')
})

it('turns pasted line breaks into spaces unless the text has many lines', () => {
  expect(keptText('First\r\n  second\n', 'Old', FREE)).toBe('First second')
  expect(keptText('First\n\nsecond\n', 'Old', { ...FREE, multiline: true })).toBe('First\n\nsecond')
})

it.each([
  ['chapter-12.psd', 10],
  ['archive.tar.gz', 11],
  ['.gitignore', 10],
  ['Notes', 5],
  ['ends with a dot.', 16],
  ['', 0],
])('finds the end of the name in %s', (name, length) => {
  expect(stemLength(name)).toBe(length)
})
