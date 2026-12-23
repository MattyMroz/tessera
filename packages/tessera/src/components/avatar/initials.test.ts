import { expect, test } from 'vitest'
import { readInitials } from './initials'

test.each([
  ['Ada Lovelace', 'AL'],
  ['  Margaret Heafield Hamilton ', 'MH'],
  ['ada', 'A'],
  ['𝒜da Żuk', '𝒜Ż'],
  ['', ''],
])('the initials of "%s" are "%s"', (name, initials) => {
  expect(readInitials(name)).toBe(initials)
})
