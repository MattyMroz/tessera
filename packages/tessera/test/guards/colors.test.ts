import { expect, it } from 'vitest'
import { COLOR_ROLES } from '../../scripts/colors'
import {
  ACCENT_FAMILIES,
  ACCENT_NAMES,
  ACCENTS,
  DARK_FOREGROUND,
  LEAST_WHITE_CONTRAST,
  MODES,
  NEUTRALS,
  STATUSES,
  WHITE,
  type Accent,
  type Mode,
} from '../../scripts/palette'
import { contrast, distance, gamutHex, linearOf, linearOfOklch, liveliness, oklchOfLinear, type Linear } from '../../src/theme/color-math'
import {
  COLOR_EXCEPTIONS,
  COLOR_PAIRS,
  comparisonsOf,
  differenceOf,
  isBrown,
  isNeutral,
  LEAST,
  PLANES,
  shownDifference,
  within,
  type ColorPair,
  type Lowest,
} from '../../src/theme/color-spec'
import { THEME_CONFIG } from '../../src/theme/theme'
import { paintOf, pillarValues, type Values } from './color-values'

const THEMES = MODES.flatMap((mode) =>
  ACCENTS.flatMap((accent) => NEUTRALS.map((neutral) => ({ mode, accent, neutral, values: pillarValues({ mode, accent, neutral }) }))),
)
const role = (name: string): string => `var(--ts-color-${name})`

function measure(pair: ColorPair, values: Values): number {
  return Math.min(...comparisonsOf(pair).map(({ front, ground }) => differenceOf(pair.kind, paintOf(front, values), paintOf(ground, values))))
}

function lowestBelow(pair: ColorPair, mode: Mode): Lowest | undefined {
  const lowest = new Map<Accent, number>()
  for (const theme of THEMES.filter((candidate) => candidate.mode === mode)) {
    const value = shownDifference(pair.kind, measure(pair, theme.values))
    lowest.set(theme.accent, Math.min(value, lowest.get(theme.accent) ?? value))
  }
  const below = [...lowest].filter(([, value]) => value < LEAST[pair.kind])
  const [first] = below
  if (!first) return undefined
  return below.length === ACCENTS.length && new Set(lowest.values()).size === 1 ? first[1] : Object.fromEntries(below)
}

it('names every pair once and explains every exception', () => {
  const names = COLOR_PAIRS.map(({ name }) => name)
  expect(names.filter((name, index) => names.indexOf(name) !== index)).toEqual([])
  expect(Object.keys(COLOR_EXCEPTIONS).filter((name) => !names.includes(name))).toEqual([])
  expect(Object.entries(COLOR_EXCEPTIONS).filter(([, { because }]) => because === '')).toEqual([])
})

it.each(COLOR_PAIRS.map((pair) => [pair.name, pair] as const))('%s: clear enough in both modes, four blacks and twenty accents, except for the listed values', (name, pair) => {
  const { light, dark } = COLOR_EXCEPTIONS[name] ?? {}
  const modes = MODES.filter((mode) => pair.mode === undefined || pair.mode === mode)
  const found = Object.fromEntries(modes.map((mode) => [mode, lowestBelow(pair, mode)]).filter(([, lowest]) => lowest !== undefined))
  expect(found).toEqual({ ...(light !== undefined && { light }), ...(dark !== undefined && { dark }) })
})

const UNPAIRED: Readonly<Record<string, string>> = {
  'tertiary-background': 'no element reads it',
  'inverse-hover': 'no element reads it',
  'inverse-press': 'no element reads it',
  'tint-bright': 'no element reads it',
  'tint-dim': 'no element reads it',
  'raised-background': 'the card and the window of the depth pillar are made of it',
  'inverse-background': 'the contrast accent is made of it, measured as tint',
  chip: 'a key cap stands out by its shadow',
  glow: 'a light around a fill that is already measured',
  scrim: 'dims the page behind a window and carries nothing',
}

it('measures every color role on what it lies, except for the ones that carry nothing', () => {
  const read = COLOR_PAIRS.flatMap(({ front, before = '', on }) => [front, before, ...on.flatMap(({ layers }) => layers)]).join(' ')
  expect(COLOR_ROLES.filter((name) => !read.includes(role(name)))).toEqual(COLOR_ROLES.filter((name) => name in UNPAIRED))
})

const GRAY_BY_NAME: readonly Accent[] = ['contrast', 'slate', 'zinc']
const NAMED_BROWN: Readonly<Record<string, string>> = { 'light code-number': 'waits for the owner: a dark orange turns brown' }
const PLAIN_THEMES = THEMES.filter(({ accent }) => accent === 'contrast')

const lightnessOf = (layer: string, values: Values): number => oklchOfLinear(paintOf([layer], values))[0]

function outside(limit: Parameters<typeof within>[0], value: number, what: string): string[] {
  return within(limit, value) ? [] : [`${what} outside ${limit}: ${value.toFixed(3)}`]
}

it('keeps the large planes of the light mode white instead of gray, and the page softer than pure white', () => {
  const light = PLAIN_THEMES.filter(({ mode }) => mode === 'light')
  const planes = Object.entries(PLANES).filter(([name]) => name !== 'track')
  expect(light.flatMap(({ values }) => planes.flatMap(([name, plane]) => outside('lightPlane', lightnessOf(plane, values), name)))).toEqual([])
  expect(light.flatMap(({ values }) => outside('lightPage', lightnessOf(PLANES.page, values), 'page'))).toEqual([])
})

it('keeps the dark page between a black hole and gray, and its text below the glare of white', () => {
  const dark = PLAIN_THEMES.filter(({ mode }) => mode === 'dark')
  expect(dark.flatMap(({ neutral, values }) => outside('darkPage', lightnessOf(PLANES.page, values), neutral))).toEqual([])
  expect(dark.flatMap(({ neutral, values }) => outside('darkText', lightnessOf(role('label'), values), neutral))).toEqual([])
})

it('gives no plane a yellow or cream tinge', () => {
  const tinged = PLAIN_THEMES.flatMap(({ mode, neutral, values }) =>
    Object.entries(PLANES).flatMap(([name, plane]) => (isNeutral(paintOf([plane], values)) ? [] : [`${mode} ${neutral} ${name}`])),
  )
  expect(tinged).toEqual([])
})

it('keeps statuses and accents alive, statuses calm, and no color brown', () => {
  const problems: string[] = []
  const browns: string[] = []
  for (const mode of MODES) {
    const values = pillarValues({ mode, accent: 'contrast', neutral: 'k2' })
    for (const status of STATUSES) {
      const color = paintOf([role(status)], values)
      problems.push(...outside('liveliness', liveliness(color), `${mode} ${status}`), ...outside('statusChroma', oklchOfLinear(color)[1], `${mode} ${status}`))
    }
    const inks = [...STATUSES, 'code-word', 'code-name', 'code-string', 'code-number']
    browns.push(...inks.filter((ink) => isBrown(paintOf([role(ink)], values))).map((ink) => `${mode} ${ink}`))
    for (const accent of ACCENTS.filter((name) => !GRAY_BY_NAME.includes(name))) {
      const tint = paintOf([role('tint')], pillarValues({ mode, accent, neutral: 'k2' }))
      problems.push(...outside('liveliness', liveliness(tint), `${mode} ${accent}`))
      if (isBrown(tint)) browns.push(`${mode} ${accent}`)
    }
  }
  expect(problems).toEqual([])
  expect(browns).toEqual(Object.keys(NAMED_BROWN))
})

it('keeps every accent one color in both modes', () => {
  for (const accent of ACCENT_NAMES) {
    const [light, dark] = MODES.map((mode) => pillarValues({ mode, accent, neutral: 'k2' }).get('--ts-color-tint'))
    expect(light, accent).toBe(dark)
  }
})

const ACCENT_ROLES = ['tint', 'on-tint', 'thumb-on', 'glow'] as const
const HUE_STEP = 15
const LIGHTNESSES = [0.2, 0.4, 0.6, 0.68, 0.72, 0.76, 0.8, 0.9, 0.98]
const CHROMAS = [0, 0.08, 0.16, 0.3]
const SAME_PAINT = 0.004

function customValues(mode: Mode, color: string): Values {
  return pillarValues({ mode, accent: THEME_CONFIG.customAccent, neutral: 'k2' }, { [THEME_CONFIG.accentInput]: color })
}

it.each(ACCENT_NAMES)('paints a custom accent in the color of %s exactly like the named accent', (name) => {
  const [lightness, chroma, hue] = ACCENT_FAMILIES[name].base
  for (const mode of MODES) {
    const custom = customValues(mode, `oklch(${lightness} ${chroma} ${hue})`)
    const named = pillarValues({ mode, accent: name, neutral: 'k2' })
    for (const accentRole of ACCENT_ROLES) {
      const [own, given] = [custom, named].map((values) => paintOf([role(accentRole), PLANES.page], values)) as [Linear, Linear]
      expect(distance(own, given), `${mode} ${accentRole}`).toBeLessThan(SAME_PAINT)
    }
    const [bright, base, dim] = ['tint-bright', 'tint', 'tint-dim'].map((tone) => lightnessOf(role(tone), custom))
    expect([bright, base, dim]).toEqual([bright, base, dim].toSorted((a = 0, b = 0) => b - a))
  }
})

it('writes white on a custom accent down to the same contrast as on a named one, for every hue, lightness and chroma', () => {
  const white = linearOf(WHITE)
  const black = linearOf(gamutHex(DARK_FOREGROUND))
  for (let hue = 0; hue < 360; hue += HUE_STEP) {
    for (const lightness of LIGHTNESSES) {
      for (const chroma of CHROMAS) {
        const label = contrast(white, linearOfOklch([lightness, chroma, hue])) >= LEAST_WHITE_CONTRAST ? white : black
        const written = paintOf([role('on-tint')], customValues('light', `oklch(${lightness} ${chroma} ${hue})`))
        expect(distance(written, label), `${lightness} ${chroma} ${hue}`).toBeLessThan(SAME_PAINT)
      }
    }
  }
})

it('gives a part of a page every color of another mode, when mode, accent and neutral stand together on it', () => {
  for (const page of [{ mode: 'light', accent: 'contrast', neutral: 'k2' }, { mode: 'dark', accent: 'violet', neutral: 'k3' }] as const) {
    const around = pillarValues(page)
    for (const { mode, accent, neutral, values } of THEMES) {
      const part = pillarValues({ mode, accent, neutral }, {}, around)
      expect(Object.fromEntries(part), `${mode} ${accent} ${neutral} inside ${page.mode} ${page.accent}`).toEqual(Object.fromEntries(values))
    }
  }
})
