import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { bytesOf, contrast, FLARE, gamutHex, linearOf, linearOfOklch, LUMINANCE, type Oklch } from '../src/theme/color-math'
import {
  ACCENT_FAMILIES,
  ACCENT_NAMES,
  ALPHA,
  BLACKS,
  CODE_INKS,
  DARK_FOREGROUND,
  DARK_LADDER,
  DEFAULT_NEUTRAL,
  FIRST_CUSTOM_ACCENT,
  LEAST_WHITE_CONTRAST,
  LIGHT_NEUTRAL,
  NEUTRALS,
  SCRIM_INK,
  SHIFTED_SURFACE_CEILING,
  STATUS_COLORS,
  STATUSES,
  TEXT_CHROMA_SCALE,
  TEXT_TONES,
  WHITE,
  type Accent,
  type AccentFamily,
  type DarkTone,
  type Mode,
  type Neutral,
} from './palette'

// ── Constants ─────────────────────────────────────────────────────────────────

const OUTPUT_PREFIX = '--ts-color-'
const ACCENT_INPUT = '--ts-in-color-accent'
const CUSTOM_LABEL = '--_ts-color-custom-label'
const VARIABLE = /var\(--ts-color-([a-z-]+)\)/g
const TARGET = resolve(import.meta.dirname, '../src/pillars/color.css')
const ACCENTS_TARGET = resolve(import.meta.dirname, '../src/theme/accents.ts')

// ── Types ─────────────────────────────────────────────────────────────────────

export const COLOR_ROLES = [
  'background',
  'secondary-background',
  'tertiary-background',
  'raised-background',
  'inverse-background',
  'chip',
  'tooltip',
  'label',
  'secondary-label',
  'hint-label',
  'tertiary-label',
  'quaternary-label',
  'inverse-label',
  'tooltip-label',
  'inverse-hover',
  'inverse-press',
  'thumb',
  'thumb-on',
  'separator',
  'opaque-separator',
  'control-border',
  'tint',
  'tint-bright',
  'tint-dim',
  'on-tint',
  'glow',
  'success',
  'warning',
  'danger',
  'info',
  'on-success',
  'on-warning',
  'on-danger',
  'on-info',
  'scrim',
  'code-word',
  'code-name',
  'code-string',
  'code-number',
] as const

export type ColorRole = (typeof COLOR_ROLES)[number]

type Roles = Partial<Record<ColorRole, string>>

type NeutralTones = Record<keyof typeof LIGHT_NEUTRAL, string>

// ── Values ────────────────────────────────────────────────────────────────────

const decimal = (value: number, digits: number): string => String(Number(value.toFixed(digits)))

const sourceOklch = ([lightness, chroma, hue]: Oklch, alpha?: number): string =>
  `oklch(${decimal(lightness * 100, 1)}% ${decimal(chroma, 3)} ${decimal(hue, 3)}${alpha === undefined ? '' : ` / ${alpha}`})`

const rgba = (hex: string, alpha: number): string => `rgb(${bytesOf(hex).join(' ')} / ${alpha})`

const DARK_LABEL = gamutHex(DARK_FOREGROUND)

const labelOn = (fill: Oklch): string =>
  contrast(linearOf(WHITE), linearOfOklch(fill)) >= LEAST_WHITE_CONTRAST ? WHITE : DARK_LABEL

const variable = (role: ColorRole): string => `var(${OUTPUT_PREFIX}${role})`

// ── Roles ─────────────────────────────────────────────────────────────────────

function darkTones(neutral: Neutral): NeutralTones {
  const black = BLACKS[neutral]
  const tone = (name: DarkTone, scale: number): string => {
    const lightness = DARK_LADDER[name]
    const shifted = lightness < SHIFTED_SURFACE_CEILING ? lightness + black.shift : lightness
    return gamutHex([shifted, black.chroma * scale, black.hue])
  }
  const ladder = (name: DarkTone): string => tone(name, TEXT_TONES.includes(name) ? TEXT_CHROMA_SCALE : 1)
  return {
    background: ladder('background'),
    'secondary-background': ladder('secondary-background'),
    'tertiary-background': ladder('tertiary-background'),
    'raised-background': ladder('raised-background'),
    'inverse-background': tone('label', 1),
    chip: ladder('chip'),
    tooltip: tone('label', 1),
    label: ladder('label'),
    'secondary-label': ladder('secondary-label'),
    'hint-label': ladder('hint-label'),
    'tertiary-label': ladder('tertiary-label'),
    'quaternary-label': ladder('quaternary-label'),
    'inverse-label': ladder('background'),
    'tooltip-label': ladder('background'),
    'inverse-hover': ladder('inverse-hover'),
    'inverse-press': ladder('inverse-press'),
    thumb: WHITE,
    'opaque-separator': ladder('opaque-separator'),
    ink: ladder('ink'),
  }
}

function neutralRoles(mode: Mode, neutral: Neutral): Roles {
  const { ink, ...tones } = mode === 'light' ? LIGHT_NEUTRAL : darkTones(neutral)
  const alpha = ALPHA[mode]
  const inks = CODE_INKS[mode]
  return {
    ...tones,
    separator: rgba(ink, alpha.separator),
    'control-border': rgba(ink, alpha['control-border']),
    scrim: rgba(SCRIM_INK, alpha.scrim),
    'code-word': sourceOklch(inks.word),
    'code-name': sourceOklch(inks.name),
    'code-string': sourceOklch(inks.string),
    'code-number': sourceOklch(inks.number),
  }
}

const CONTRAST_ROLES: Roles = {
  tint: variable('inverse-background'),
  'tint-bright': variable('inverse-background'),
  'tint-dim': variable('inverse-background'),
  'on-tint': variable('inverse-label'),
  'thumb-on': variable('inverse-label'),
  glow: 'transparent',
}

const familyRoles = (family: AccentFamily, mode: Mode): Roles => ({
  tint: sourceOklch(family.base),
  'tint-bright': sourceOklch(family.bright),
  'tint-dim': sourceOklch(family.dim),
  'on-tint': labelOn(family.base),
  'thumb-on': WHITE,
  glow: sourceOklch(family.base, ALPHA[mode].glow),
})

const accentRoles = (accent: Accent, mode: Mode): Roles =>
  accent === 'contrast' ? CONTRAST_ROLES : familyRoles(ACCENT_FAMILIES[accent], mode)

const median = (values: readonly number[]): number => values.toSorted((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0

const fromAccent = (lightness: string, chroma: string, alpha: number): string =>
  `oklch(from var(${ACCENT_INPUT}) ${lightness} ${chroma} h / ${alpha})`

function customTone(tone: 'bright' | 'dim'): string {
  const families = Object.values<AccentFamily>(ACCENT_FAMILIES)
  const lighter = decimal(median(families.map((family) => family[tone][0] - family.base[0])), 3)
  const purer = decimal(median(families.map((family) => family[tone][1] / family.base[1])), 3)
  return fromAccent(`calc(l + ${lighter})`, `calc(c * ${purer})`, 1)
}

function customLabelTone(): string {
  const brightestUnderWhite = decimal((1 + FLARE) / LEAST_WHITE_CONTRAST - FLARE, 5)
  const fill = ['r', 'g', 'b'].map((channel, index) => `${LUMINANCE[index]} * clamp(0, ${channel}, 1)`).join(' + ')
  return `clamp(${decimal(linearOf(DARK_LABEL)[0], 5)}, (${brightestUnderWhite} - (${fill})) * 1e6, 1)`
}

const customRoles = (mode: Mode): Roles => ({
  tint: fromAccent('l', 'c', 1),
  'tint-bright': customTone('bright'),
  'tint-dim': customTone('dim'),
  'on-tint': `color(from var(${ACCENT_INPUT}) srgb-linear var(${CUSTOM_LABEL}) var(${CUSTOM_LABEL}) var(${CUSTOM_LABEL}) / 1)`,
  'thumb-on': WHITE,
  glow: fromAccent('l', 'c', ALPHA[mode].glow),
})

function statusRoles(mode: Mode): Roles {
  const roles: Roles = {}
  for (const status of STATUSES) {
    const color = STATUS_COLORS[mode][status]
    roles[status] = sourceOklch(color)
    roles[`on-${status}` as const] = labelOn(color)
  }
  return roles
}

export function colorRoles(mode: Mode, accent: Accent, neutral: Neutral): Map<ColorRole, string> {
  const declared = new Map<string, string>(
    Object.entries({ ...neutralRoles(mode, neutral), ...accentRoles(accent, mode), ...statusRoles(mode) }),
  )
  const value = (role: string): string => {
    const raw = declared.get(role)
    if (raw === undefined) throw new Error(`Color role ${role} has no value in ${mode} ${accent} ${neutral}`)
    return raw.replace(VARIABLE, (_, reference: string) => value(reference))
  }
  return new Map(COLOR_ROLES.map((role) => [role, value(role)]))
}

function changed(roles: Roles, base: Roles): Roles {
  const result: Roles = {}
  for (const role of COLOR_ROLES) {
    const value = roles[role]
    if (value !== undefined && value !== base[role]) result[role] = value
  }
  return result
}

// ── Files ─────────────────────────────────────────────────────────────────────

const attribute = (name: string, value: string): string => `[data-${name}="${value}"]`

const defaultOr = (selector: string): string => `:root,\n  ${selector}`

function rule(selector: string, roles: Roles, locals: Readonly<Record<string, string>> = {}): string[] {
  const declarations = [
    ...Object.entries(locals).map(([name, value]) => `    ${name}: ${value};`),
    ...COLOR_ROLES.flatMap((role) => {
      const value = roles[role]
      return value === undefined ? [] : [`    ${OUTPUT_PREFIX}${role}: ${value};`]
    }),
  ]
  return declarations.length === 0 ? [] : [`  ${selector} {\n${declarations.join('\n')}\n  }`]
}

export function renderColorCss(): string {
  const dark = attribute('mode', 'dark')
  const darkNeutral = neutralRoles('dark', DEFAULT_NEUTRAL)
  const accentRules = (accent: string, rolesOf: (mode: Mode) => Roles, locals?: Readonly<Record<string, string>>): string[] => [
    ...rule(attribute('accent', accent), rolesOf('light'), locals),
    ...rule(dark + attribute('accent', accent), changed(rolesOf('dark'), rolesOf('light'))),
  ]
  const rules = [
    ...rule(defaultOr(attribute('mode', 'light')), { ...neutralRoles('light', DEFAULT_NEUTRAL), ...statusRoles('light') }),
    ...rule(dark, { ...darkNeutral, ...changed(statusRoles('dark'), statusRoles('light')) }),
    ...NEUTRALS.filter((neutral) => neutral !== DEFAULT_NEUTRAL).flatMap((neutral) =>
      rule(dark + attribute('neutral', neutral), changed(neutralRoles('dark', neutral), darkNeutral)),
    ),
    ...rule(defaultOr(attribute('accent', 'contrast')), CONTRAST_ROLES),
    ...accentRules('custom', customRoles, { [CUSTOM_LABEL]: customLabelTone() }),
    ...ACCENT_NAMES.flatMap((name) => accentRules(name, (mode) => familyRoles(ACCENT_FAMILIES[name], mode))),
  ]
  const input = [
    `@property ${ACCENT_INPUT} {`,
    "  syntax: '<color>';",
    '  inherits: true;',
    `  initial-value: ${sourceOklch(ACCENT_FAMILIES[FIRST_CUSTOM_ACCENT].base)};`,
    '}',
  ].join('\n')
  return `${input}\n\n@layer theme {\n${rules.join('\n\n')}\n}\n`
}

export function renderAccents(): string {
  const colors = ACCENT_NAMES.map((name) => `  ${name}: '${sourceOklch(ACCENT_FAMILIES[name].base)}',`)
  return [
    "import type { NamedAccent } from './theme'",
    '',
    'export const ACCENT_COLORS: Readonly<Record<NamedAccent, string>> = {',
    `  contrast: '${variable('label')}',`,
    ...colors,
    '}',
    '',
  ].join('\n')
}

// ── Command line ──────────────────────────────────────────────────────────────

if (import.meta.main) {
  writeFileSync(TARGET, renderColorCss())
  writeFileSync(ACCENTS_TARGET, renderAccents())
}
