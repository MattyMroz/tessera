import { describe, expect, test } from 'vitest'
import { findHeir } from './focus-after-removal'

const FILES = ['page', 'theme', 'readme', 'config']

describe('findHeir', () => {
  test.each([
    ['the next thing', ['page', 'readme', 'config'], 'theme', 'readme'],
    ['the one before when the last thing goes', ['page', 'theme', 'readme'], 'config', 'readme'],
    ['the next one that is still there when several go at once', ['page', 'config'], 'theme', 'config'],
    ['the one before when nothing is left behind it', ['page'], 'theme', 'page'],
  ])('a removed thing hands over to %s', (_, now, gone, heir) => {
    expect(findHeir(FILES, now, gone)).toBe(heir)
  })

  test.each([
    ['nothing is left', [], 'theme'],
    ['it was never in the list', FILES, 'log'],
  ])('a removed thing hands over to nobody when %s', (_, now, gone) => {
    expect(findHeir(FILES, now, gone)).toBeUndefined()
  })
})
