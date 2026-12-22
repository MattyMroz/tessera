import { contrast, distance, oklchOfLinear, type Linear } from './color-math'
import type { NamedAccent } from './theme'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LEAST = { text: 4.5, mark: 3, line: 1.15, step: 0.028, plane: 0.02 } as const

export const LIMITS = {
  lightPlane: { least: 0.955, most: 1 },
  lightPage: { least: 0.955, most: 0.995 },
  darkPage: { least: 0.1, most: 0.25 },
  darkText: { least: 0.9, most: 0.955 },
  planeChroma: { least: 0, most: 0.01 },
  statusChroma: { least: 0, most: 0.2 },
  liveliness: { least: 0.75, most: 1.01 },
} as const

const TRACE_OF_COLOR = 0.002
const COOL_HUES = { least: 240, most: 300 }
const TINGE = 0.03
const BROWNS = [
  { from: 35, to: 50, below: 0.5 },
  { from: 50, to: 135, below: 0.66 },
] as const

export const PLANES = {
  page: 'var(--ts-color-background)',
  stage: 'var(--ts-color-secondary-background)',
  island: 'var(--ts-depth-base-bg)',
  card: 'var(--ts-depth-raised-bg)',
  track: 'var(--ts-depth-sunken-bg)',
  window: 'var(--ts-depth-modal-bg)',
} as const

const INK = 'var(--ts-state-ink)'
const CHOSEN = wash('var(--ts-state-selected-fill-color)', 'selected-fill')

// ── Types ─────────────────────────────────────────────────────────────────────

export type PairKind = keyof typeof LEAST

export type Plane = keyof typeof PLANES

export type Ground = { readonly name: string; readonly layers: readonly string[] }

export type ColorPair = {
  readonly name: string
  readonly kind: PairKind
  readonly front: string
  readonly on: readonly Ground[]
  readonly before?: string
  readonly mode?: 'dark'
}

export type Lowest = number | Readonly<Partial<Record<NamedAccent, number>>>

export type ColorException = {
  readonly because: string
  readonly open?: true
  readonly light?: Lowest
  readonly dark?: Lowest
}

// ── Grounds ───────────────────────────────────────────────────────────────────

function wash(ink: string, step: string): string {
  return `color-mix(in oklab, ${ink} calc(var(--ts-state-${step}) * 100%), transparent)`
}

const role = (name: string): string => `var(--ts-color-${name})`

const planes = (...names: readonly Plane[]): Ground[] => names.map((name) => ({ name, layers: [PLANES[name]] }))

const under = (layer: string, grounds: readonly Ground[]): Ground[] => grounds.map(({ name, layers }) => ({ name, layers: [layer, ...layers] }))

const EVERYWHERE = planes('page', 'stage', 'island', 'card', 'track', 'window')
const BUTTONS_STAND_ON = planes('page', 'island', 'card', 'window')

function solid(name: string, fill: string, label: string): Ground[] {
  const rest = { name, layers: [role(fill)] }
  return [rest, ...under(wash(role(label), 'hover'), [rest]), ...under(wash(role(label), 'press'), [rest])]
}

const soft = (fill: string): Ground[] => under(wash(role(fill), 'tint-rest'), BUTTONS_STAND_ON)

// ── Pairs ─────────────────────────────────────────────────────────────────────

const STATUSES = ['success', 'warning', 'danger', 'info'] as const

const STATUS_PAIRS: readonly ColorPair[] = STATUSES.flatMap((status) => [
  { name: `Dot, icon or bar: ${status}`, kind: 'mark', front: role(status), on: BUTTONS_STAND_ON },
  { name: `Word in color: ${status}`, kind: 'text', front: role(status), on: BUTTONS_STAND_ON },
  { name: `Word on its soft fill: ${status}`, kind: 'text', front: role(status), on: soft(status) },
  { name: `Label of a solid button: ${status}`, kind: 'text', front: role(`on-${status}`), on: solid(status, status, `on-${status}`) },
  { name: `Description in an alert: ${status}`, kind: 'text', front: role('secondary-label'), on: soft(status) },
  { name: `Soft fill: ${status}`, kind: 'plane', front: wash(role(status), 'tint-rest'), on: BUTTONS_STAND_ON },
])

export const COLOR_PAIRS: readonly ColorPair[] = [
  { name: 'Text', kind: 'text', front: role('label'), on: EVERYWHERE },
  { name: 'Description', kind: 'text', front: role('secondary-label'), on: EVERYWHERE },
  { name: 'Comment in code', kind: 'text', front: role('hint-label'), on: planes('track') },
  { name: 'Word in code', kind: 'text', front: role('code-word'), on: planes('track') },
  { name: 'Name in code', kind: 'text', front: role('code-name'), on: planes('track') },
  { name: 'String in code', kind: 'text', front: role('code-string'), on: planes('track') },
  { name: 'Number in code', kind: 'text', front: role('code-number'), on: planes('track') },
  { name: 'Tooltip', kind: 'text', front: role('tooltip-label'), on: [{ name: 'tooltip', layers: [role('tooltip')] }] },
  { name: 'Label of a solid neutral button', kind: 'text', front: role('inverse-label'), on: solid('label', 'label', 'inverse-label') },
  { name: 'Label of a pressed button', kind: 'text', front: role('label'), on: under(wash(INK, 'press'), BUTTONS_STAND_ON) },
  { name: 'Label of a chosen row', kind: 'text', front: role('label'), on: under(CHOSEN, BUTTONS_STAND_ON) },
  { name: 'Shortcut in a row under the pointer', kind: 'text', front: role('secondary-label'), on: under(wash(INK, 'indicator'), planes('window')) },
  { name: 'Label of a solid accent button', kind: 'text', front: role('on-tint'), on: solid('tint', 'tint', 'on-tint') },
  { name: 'Accent word on its soft fill', kind: 'text', front: role('tint'), on: soft('tint') },

  { name: 'Edge of an empty checkbox', kind: 'mark', front: role('control-border'), on: BUTTONS_STAND_ON },
  { name: 'Accent fill: button, checked box, bar', kind: 'mark', front: role('tint'), on: BUTTONS_STAND_ON },
  { name: 'Keyboard ring', kind: 'mark', front: 'var(--ts-focus-color)', on: BUTTONS_STAND_ON },
  { name: 'Mark on a checked box', kind: 'mark', front: role('on-tint'), on: [{ name: 'tint', layers: [role('tint')] }] },
  { name: 'Knob of a switch that is on', kind: 'mark', front: role('thumb-on'), on: [{ name: 'tint', layers: [role('tint')] }] },
  { name: 'Knob of a switch that is off', kind: 'mark', front: role('thumb'), on: under(wash(INK, 'press'), BUTTONS_STAND_ON) },

  { name: 'Separator', kind: 'line', front: role('separator'), on: EVERYWHERE },
  { name: 'Edge of a sheet', kind: 'line', front: role('opaque-separator'), on: planes('page', 'stage', 'island') },
  { name: 'Grip, arrow between links', kind: 'line', front: role('tertiary-label'), on: EVERYWHERE },
  { name: 'Scrollbar, line of a tree', kind: 'line', front: role('quaternary-label'), on: EVERYWHERE },
  { name: 'Track of a progress bar', kind: 'line', front: wash(INK, 'press'), on: BUTTONS_STAND_ON },

  { name: 'Hover of a quiet button', kind: 'step', front: wash(INK, 'hover'), on: BUTTONS_STAND_ON },
  { name: 'Hover of a soft button', kind: 'step', front: wash(INK, 'hover'), before: wash(INK, 'rest'), on: BUTTONS_STAND_ON },
  { name: 'Press of a button', kind: 'step', front: wash(INK, 'press'), before: wash(INK, 'hover'), on: BUTTONS_STAND_ON },
  { name: 'Hover of a menu row', kind: 'step', front: wash(INK, 'indicator'), on: planes('window') },
  { name: 'Chosen row', kind: 'step', front: CHOSEN, on: BUTTONS_STAND_ON },
  { name: 'Hover of a solid accent button', kind: 'step', front: wash(role('on-tint'), 'hover'), on: [{ name: 'tint', layers: [role('tint')] }] },
  { name: 'Press of a solid accent button', kind: 'step', front: wash(role('on-tint'), 'press'), on: [{ name: 'tint', layers: [role('tint')] }] },
  { name: 'Hover of a soft accent button', kind: 'step', front: wash(role('tint'), 'tint-hover'), before: wash(role('tint'), 'tint-rest'), on: BUTTONS_STAND_ON },

  { name: 'Soft button', kind: 'plane', front: wash(INK, 'rest'), on: BUTTONS_STAND_ON },
  { name: 'Soft accent button', kind: 'plane', front: wash(role('tint'), 'tint-rest'), on: BUTTONS_STAND_ON },
  { name: 'Track', kind: 'plane', front: PLANES.track, on: BUTTONS_STAND_ON },
  { name: 'Chosen pill in a track', kind: 'plane', front: PLANES.card, on: planes('track') },
  { name: 'Hover in a track or beside a chosen row', kind: 'plane', front: wash(INK, 'indicator-track'), on: planes('page', 'island', 'card', 'track', 'window') },
  { name: 'Island', kind: 'plane', front: PLANES.island, on: planes('page'), mode: 'dark' },
  { name: 'Card', kind: 'plane', front: PLANES.card, on: planes('page', 'island'), mode: 'dark' },
  { name: 'Window', kind: 'plane', front: PLANES.window, on: planes('page', 'island', 'card'), mode: 'dark' },

  ...STATUS_PAIRS,
]

// ── Measures ──────────────────────────────────────────────────────────────────

const READ_AS_CONTRAST: ReadonlySet<PairKind> = new Set(['text', 'mark', 'line'])

export type Comparison = { readonly on: string; readonly front: readonly string[]; readonly ground: readonly string[] }

export function comparisonsOf({ front, before, on }: ColorPair): Comparison[] {
  return on.map(({ name, layers }) => ({ on: name, front: [front, ...layers], ground: before === undefined ? layers : [before, ...layers] }))
}

export function differenceOf(kind: PairKind, front: Linear, ground: Linear): number {
  return READ_AS_CONTRAST.has(kind) ? contrast(front, ground) : distance(front, ground)
}

export function shownDifference(kind: PairKind, difference: number): number {
  const precision = READ_AS_CONTRAST.has(kind) ? 100 : 1000
  return Math.floor(difference * precision) / precision
}

export function within(limit: keyof typeof LIMITS, value: number): boolean {
  return value >= LIMITS[limit].least && value <= LIMITS[limit].most
}

export function isNeutral(color: Linear): boolean {
  const [, chroma, hue] = oklchOfLinear(color)
  return within('planeChroma', chroma) && (chroma <= TRACE_OF_COLOR || (hue >= COOL_HUES.least && hue <= COOL_HUES.most))
}

export function isBrown(color: Linear): boolean {
  const [lightness, chroma, hue] = oklchOfLinear(color)
  return chroma > TINGE && BROWNS.some(({ from, to, below }) => hue >= from && hue < to && lightness < below)
}

// ── Exceptions ────────────────────────────────────────────────────────────────

const WHITE_ON_COLOR = 'White looks better on color than black. Black steps in only where white falls below 2.2:1.'
const ONE_ACCENT = 'An accent is one color in both modes, never darkened for a white page or lightened for a black one.'
const LIVE_STATUS = 'A status keeps its life. A word or an icon beside the color always says the same.'
const FAINT_WHITE = 'Hover lays a little white over the color, and on a light color a little white changes little. The press also shrinks the button.'
const GRAY_ON_GRAY = 'Slate and zinc are gray, and so is a dark window.'
const LIGHT_WINDOW = 'A dark window is lighter than the page this was drawn for.'

export const COLOR_EXCEPTIONS: Readonly<Record<string, ColorException>> = {
  'Label of a solid accent button': {
    because: WHITE_ON_COLOR,
    light: { red: 3.45, orange: 2.59, green: 2.05, emerald: 2.24, teal: 2.2, cyan: 2.16, sky: 2.43, blue: 3.18, indigo: 3.74, violet: 3.65, purple: 3.5, fuchsia: 3.2, pink: 3.21, rose: 3.45, slate: 3.77, zinc: 3.8 },
    dark: { red: 3.31, orange: 2.49, green: 2, emerald: 2.16, teal: 2.13, cyan: 2.09, sky: 2.34, blue: 3.01, indigo: 3.5, violet: 3.43, purple: 3.3, fuchsia: 3.08, pink: 3.08, rose: 3.32, slate: 3.5, zinc: 3.52 },
  },
  'Mark on a checked box': {
    because: WHITE_ON_COLOR,
    light: { orange: 2.89, green: 2.22, emerald: 2.46, teal: 2.42, cyan: 2.36, sky: 2.71 },
    dark: { orange: 2.89, green: 2.22, emerald: 2.46, teal: 2.42, cyan: 2.36, sky: 2.71 },
  },
  'Knob of a switch that is on': {
    because: 'The knob is white on every accent, also on yellow.',
    light: { orange: 2.89, amber: 2.14, yellow: 1.91, lime: 1.95, green: 2.22, emerald: 2.46, teal: 2.42, cyan: 2.36, sky: 2.71 },
    dark: { orange: 2.89, amber: 2.14, yellow: 1.91, lime: 1.95, green: 2.22, emerald: 2.46, teal: 2.42, cyan: 2.36, sky: 2.71 },
  },
  'Knob of a switch that is off': {
    because: 'The knob is always white, like on iOS. Its shadow draws it, and its side says that the switch is off.',
    light: 1.31,
  },
  'Accent word on its soft fill': {
    because: ONE_ACCENT,
    light: { red: 3.35, orange: 2.61, amber: 1.98, yellow: 1.78, lime: 1.82, green: 2.03, emerald: 2.24, teal: 2.21, cyan: 2.16, sky: 2.46, blue: 3.37, indigo: 4.06, violet: 3.91, purple: 3.65, fuchsia: 3.12, pink: 3.16, rose: 3.28, slate: 4.25, zinc: 4.31 },
    dark: { red: 3.06, orange: 3.85, emerald: 4.42, teal: 4.48, sky: 4.05, blue: 2.99, indigo: 2.5, violet: 2.6, purple: 2.78, fuchsia: 3.27, pink: 3.22, rose: 3.13, slate: 2.38, zinc: 2.35 },
  },
  'Accent fill: button, checked box, bar': {
    because: ONE_ACCENT,
    light: { orange: 2.84, amber: 2.11, yellow: 1.88, lime: 1.92, green: 2.18, emerald: 2.42, teal: 2.38, cyan: 2.32, sky: 2.66 },
    dark: { indigo: 2.67, violet: 2.78, purple: 2.97, slate: 2.57, zinc: 2.53 },
  },
  'Keyboard ring': {
    because: ONE_ACCENT,
    light: { orange: 2.84, amber: 2.11, yellow: 1.88, lime: 1.92, green: 2.18, emerald: 2.42, teal: 2.38, cyan: 2.32, sky: 2.66 },
    dark: { indigo: 2.67, violet: 2.78, purple: 2.97, slate: 2.57, zinc: 2.53 },
  },
  'Word in color: success': { because: LIVE_STATUS, light: 3.94 },
  'Word in color: warning': { because: LIVE_STATUS, light: 3.52 },
  'Word in color: danger': { because: LIVE_STATUS, light: 4.27, dark: 3.47 },
  'Word in color: info': { because: LIVE_STATUS, dark: 4.41 },
  'Word on its soft fill: success': { because: LIVE_STATUS, light: 3.58 },
  'Word on its soft fill: warning': { because: LIVE_STATUS, light: 3.21 },
  'Word on its soft fill: danger': { because: LIVE_STATUS, light: 3.83, dark: 3.21 },
  'Word on its soft fill: info': { because: LIVE_STATUS, light: 4.22, dark: 3.91 },
  'Label of a solid button: success': { because: WHITE_ON_COLOR, light: 3.34, dark: 2.03 },
  'Label of a solid button: warning': { because: WHITE_ON_COLOR, light: 3.07, dark: 1.95 },
  'Label of a solid button: danger': { because: WHITE_ON_COLOR, light: 3.72, dark: 2.91 },
  'Label of a solid button: info': { because: WHITE_ON_COLOR, light: 3.88, dark: 2.32 },

  'Shortcut in a row under the pointer': { because: LIGHT_WINDOW, open: true, dark: 4.29 },
  'Edge of an empty checkbox': { because: LIGHT_WINDOW, open: true, dark: 2.64 },
  'Hover in a track or beside a chosen row': { because: LIGHT_WINDOW, open: true, dark: 0.019 },
  Track: { because: 'A track and an island are both the page with a little white, 6 and 7 percent.', open: true, dark: 0.008 },
  'Hover of a solid accent button': {
    because: FAINT_WHITE,
    open: true,
    light: { red: 0.019, orange: 0.022, green: 0.017, emerald: 0.018, teal: 0.017, cyan: 0.016, sky: 0.02, fuchsia: 0.017, pink: 0.02, rose: 0.018 },
    dark: { green: 0.026, teal: 0.026, cyan: 0.025 },
  },
  'Press of a solid accent button': { because: FAINT_WHITE, open: true, light: { green: 0.026, teal: 0.026, cyan: 0.025 } },
  'Hover of a soft accent button': {
    because: GRAY_ON_GRAY,
    open: true,
    light: { amber: 0.027, yellow: 0.026 },
    dark: { slate: 0.019, zinc: 0.018 },
  },
  'Soft accent button': { because: GRAY_ON_GRAY, open: true, dark: { slate: 0.019, zinc: 0.019 } },
}
