import { afterEach, expect, test, vi } from 'vitest'
import { THEME, type Choices } from './choices'
import { parseChoices, settleTheme } from './settle-theme'

const isHexadecimal = (property: string, value: string): boolean => property === 'color' && /^#[\da-f]{6}$/.test(value)

function settle(...wishes: readonly Choices[]): Choices {
  return settleTheme(wishes, false, THEME).choices
}

afterEach(() => vi.unstubAllGlobals())

test('without a wish every axis has its default', () => {
  expect(settle({}, { mode: undefined, size: undefined })).toEqual(THEME.defaults)
})

test('a later wish wins over an earlier one, on its own axis', () => {
  expect(settle({ mode: 'dark', size: 'lg' }, { accent: 'blue', corners: undefined }, { mode: 'system' })).toEqual({ ...THEME.defaults, accent: 'blue', size: 'lg' })
})

test.each([
  ['system', true, 'dark'],
  ['system', false, 'light'],
  ['light', true, 'light'],
  ['dark', false, 'dark'],
] as const)('with the choice %s on a screen that is dark: %s the page is %s', (mode, isDark, seen) => {
  expect(settleTheme([{ mode }], isDark, THEME)).toEqual({ choices: { ...THEME.defaults, mode }, mode: seen })
})

test('a saved value that nobody knows gives way to the one of the app', () => {
  vi.stubGlobal('CSS', { supports: isHexadecimal })
  const saved = parseChoices(() => '{"mode":"dim","accent":"#ff","corners":null,"size":3,"motion":"off","other":"thing"}')
  expect(settle({ mode: 'dark', accent: '#0a7d55', corners: 'sm', size: 'xl' }, saved)).toEqual({ mode: 'dark', accent: '#0a7d55', corners: 'sm', size: 'xl', motion: 'off', platform: 'app' })
})

test('the server, which cannot judge a color, takes the one of the app', () => {
  expect(settle({ accent: 'oklch(0.7 0.1 200)' })).toEqual({ ...THEME.defaults, accent: 'oklch(0.7 0.1 200)' })
})

test.each(['{', 'null', '7', '"dark"', '[]', null, undefined])('nothing is chosen in %s', (saved) => {
  expect(settle(parseChoices(() => saved))).toEqual(THEME.defaults)
})

test('a forbidden storage means that nothing is chosen', () => {
  const read = (): string => {
    throw new Error('The storage is closed')
  }
  expect(parseChoices(read)).toEqual({})
})
