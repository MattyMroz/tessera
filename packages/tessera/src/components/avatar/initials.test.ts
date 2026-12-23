import { expect, test } from 'vitest'
import { readInitials } from './initials'

test.each([
  ['Ada Lovelace', 2, 'AL'],
  ['  Margaret Heafield Hamilton ', 2, 'MH'],
  ['ada', 2, 'A'],
  ['𝒜da Żuk', 2, '𝒜Ż'],
  ['𝒜da Żuk', 1, '𝒜'],
  ['', 2, ''],
] as const)('the initials of "%s" in %i letters are "%s"', (name, most, initials) => {
  expect(readInitials(name, most)).toBe(initials)
})
