import { contrast, distance, oklchOfLinear, type Linear } from './color-math'
import type { NamedAccent } from './theme'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LEAST = { text: 4.5, mark: 3, line: 1.15, faint: 1.06, step: 0.028, plane: 0.02 } as const

export const LEAST_READING = { read: 75, seen: 60 } as const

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
const PILL = 'var(--ts-state-selected-pill)'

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
  readonly read?: true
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
const BUTTONS_STAND_ON = planes('page', 'stage', 'island', 'card', 'window')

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
  { name: 'Text', kind: 'text', front: role('label'), on: EVERYWHERE, read: true },
  { name: 'Description', kind: 'text', front: role('secondary-label'), on: EVERYWHERE, read: true },
  { name: 'Comment in code', kind: 'text', front: role('hint-label'), on: planes('track') },
  { name: 'Word in code', kind: 'text', front: role('code-word'), on: planes('track') },
  { name: 'Name in code', kind: 'text', front: role('code-name'), on: planes('track') },
  { name: 'String in code', kind: 'text', front: role('code-string'), on: planes('track') },
  { name: 'Number in code', kind: 'text', front: role('code-number'), on: planes('track') },
  { name: 'Tooltip', kind: 'text', front: role('tooltip-label'), on: [{ name: 'tooltip', layers: [role('tooltip')] }] },
  { name: 'Label of a solid neutral button', kind: 'text', front: role('inverse-label'), on: solid('label', 'label', 'inverse-label') },
  { name: 'Label of a pressed button', kind: 'text', front: role('label'), on: under(wash(INK, 'press'), BUTTONS_STAND_ON) },
  { name: 'Label and counter of a chosen row', kind: 'text', front: role('label'), on: under(CHOSEN, BUTTONS_STAND_ON) },
  { name: 'Description of a chosen item', kind: 'text', front: role('secondary-label'), on: under(CHOSEN, BUTTONS_STAND_ON) },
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
  { name: 'Edge of a sheet', kind: 'line', front: role('opaque-separator'), on: planes('page', 'stage', 'island', 'card', 'window') },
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
  { name: 'Chosen pill in a track', kind: 'step', front: PILL, on: planes('track') },
  { name: 'Chosen pill beside its card', kind: 'step', front: PILL, on: BUTTONS_STAND_ON, mode: 'dark' },
  { name: 'Hover in a track', kind: 'faint', front: wash(INK, 'indicator-track'), on: planes('track') },
  { name: 'Hover beside a chosen row', kind: 'faint', front: wash(INK, 'indicator-track'), on: BUTTONS_STAND_ON },
  { name: 'Island', kind: 'plane', front: PLANES.island, on: planes('page', 'stage'), mode: 'dark' },
  { name: 'Card', kind: 'plane', front: PLANES.card, on: planes('page', 'stage', 'island'), mode: 'dark' },
  { name: 'Window', kind: 'plane', front: PLANES.window, on: planes('page', 'stage', 'island', 'card'), mode: 'dark' },

  ...STATUS_PAIRS,
]

// ── Measures ──────────────────────────────────────────────────────────────────

const READ_AS_CONTRAST: ReadonlySet<PairKind> = new Set(['text', 'mark', 'line', 'faint'])

export type Comparison = { readonly on: string; readonly front: readonly string[]; readonly ground: readonly string[] }

export function comparisonsOf({ front, before, on }: ColorPair): Comparison[] {
  return on.map(({ name, layers }) => ({ on: name, front: [front, ...layers], ground: before === undefined ? layers : [before, ...layers] }))
}

export function differenceOf(kind: PairKind, front: Linear, ground: Linear): number {
  return READ_AS_CONTRAST.has(kind) ? contrast(front, ground) : distance(front, ground)
}

export function leastReadingOf({ kind, read }: ColorPair): number | undefined {
  if (kind !== 'text') return undefined
  return read ? LEAST_READING.read : LEAST_READING.seen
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
const CLOSE_GROUND = 'A little of a color changes little when the ground is close to it: yellow on white, slate and zinc on a dark window.'
const DARK_WORD = 'Red and blue are dark colors by nature, and a dark window gives them little to stand out from.'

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
    light: { red: 3.16, orange: 2.46, amber: 1.87, yellow: 1.69, lime: 1.72, green: 1.92, emerald: 2.12, teal: 2.09, cyan: 2.04, sky: 2.32, blue: 3.18, indigo: 3.84, violet: 3.69, purple: 3.45, fuchsia: 2.94, pink: 2.99, rose: 3.1, slate: 4.01, zinc: 4.07 },
    dark: { red: 3.13, orange: 3.95, sky: 4.17, blue: 3.08, indigo: 2.57, violet: 2.67, purple: 2.86, fuchsia: 3.35, pink: 3.3, rose: 3.2, slate: 2.45, zinc: 2.42 },
  },
  'Accent fill: button, checked box, bar': {
    because: ONE_ACCENT,
    light: { orange: 2.67, amber: 1.98, yellow: 1.77, lime: 1.81, green: 2.05, emerald: 2.28, teal: 2.24, cyan: 2.19, sky: 2.51 },
    dark: { indigo: 2.75, violet: 2.86, slate: 2.64, zinc: 2.61 },
  },
  'Keyboard ring': {
    because: ONE_ACCENT,
    light: { orange: 2.67, amber: 1.98, yellow: 1.77, lime: 1.81, green: 2.05, emerald: 2.28, teal: 2.24, cyan: 2.19, sky: 2.51 },
    dark: { indigo: 2.75, violet: 2.86, slate: 2.64, zinc: 2.61 },
  },
  'Word in color: success': { because: LIVE_STATUS, light: 3.71 },
  'Word in color: warning': { because: LIVE_STATUS, light: 3.32 },
  'Word in color: danger': { because: LIVE_STATUS, light: 4.02, dark: 3.57 },
  'Word in color: info': { because: LIVE_STATUS, light: 4.41 },
  'Word on its soft fill: success': { because: LIVE_STATUS, light: 3.38 },
  'Word on its soft fill: warning': { because: LIVE_STATUS, light: 3.03 },
  'Word on its soft fill: danger': { because: LIVE_STATUS, light: 3.61, dark: 3.29 },
  'Word on its soft fill: info': { because: LIVE_STATUS, light: 3.99, dark: 4.03 },
  'Label of a solid button: success': { because: WHITE_ON_COLOR, light: 3.34, dark: 2.03 },
  'Label of a solid button: warning': { because: WHITE_ON_COLOR, light: 3.07, dark: 1.95 },
  'Label of a solid button: danger': { because: WHITE_ON_COLOR, light: 3.72, dark: 2.91 },
  'Label of a solid button: info': { because: WHITE_ON_COLOR, light: 3.88, dark: 2.32 },

  'Hover of a solid accent button': {
    because: FAINT_WHITE,
    open: true,
    light: { red: 0.019, orange: 0.022, green: 0.017, emerald: 0.018, teal: 0.017, cyan: 0.016, sky: 0.02, fuchsia: 0.017, pink: 0.02, rose: 0.018 },
    dark: { green: 0.026, teal: 0.026, cyan: 0.025 },
  },
  'Press of a solid accent button': { because: FAINT_WHITE, open: true, light: { green: 0.026, teal: 0.026, cyan: 0.025 } },
  'Hover of a soft accent button': { because: CLOSE_GROUND, open: true, light: { amber: 0.026, yellow: 0.025 }, dark: { slate: 0.019, zinc: 0.019 } },
  'Soft accent button': { because: CLOSE_GROUND, open: true, dark: { zinc: 0.019 } },
}

export const READING_EXCEPTIONS: Readonly<Record<string, ColorException>> = {
  Description: { because: 'A description is quieter than the text on purpose, and by the same share in both modes.', light: 68, dark: 68 },
  'Label of a solid accent button': {
    because: WHITE_ON_COLOR,
    light: { orange: 55, amber: 51, yellow: 56, lime: 55, green: 44, emerald: 48, teal: 47, cyan: 46, sky: 52 },
    dark: { orange: 53, amber: 48, yellow: 52, lime: 51, green: 42, emerald: 46, teal: 46, cyan: 45, sky: 50 },
  },
  'Accent word on its soft fill': {
    because: ONE_ACCENT,
    light: { red: 51, orange: 43, amber: 32, yellow: 27, lime: 28, green: 33, emerald: 37, teal: 37, cyan: 36, sky: 41, blue: 53, indigo: 59, violet: 57, purple: 55, fuchsia: 48, pink: 49, rose: 49 },
    dark: { red: 31, orange: 39, amber: 51, yellow: 57, lime: 56, green: 50, emerald: 46, teal: 46, cyan: 47, sky: 42, blue: 29, indigo: 23, violet: 24, purple: 27, fuchsia: 33, pink: 32, rose: 32, slate: 21, zinc: 20 },
  },
  'Word in color: success': { because: LIVE_STATUS, dark: 50 },
  'Word in color: warning': { because: LIVE_STATUS, light: 57, dark: 52 },
  'Word on its soft fill: success': { because: LIVE_STATUS, light: 55, dark: 47 },
  'Word on its soft fill: warning': { because: LIVE_STATUS, light: 51, dark: 49 },
  'Label of a solid button: success': { because: WHITE_ON_COLOR, dark: 43 },
  'Label of a solid button: warning': { because: WHITE_ON_COLOR, dark: 41 },
  'Label of a solid button: info': { because: WHITE_ON_COLOR, dark: 50 },

  'Description of a chosen item': { because: 'A description stays gray in a chosen item, and a dark window under it is light already.', open: true, dark: { contrast: 57 } },
  'Word in color: danger': { because: DARK_WORD, open: true, dark: 33 },
  'Word in color: info': { because: DARK_WORD, open: true, dark: 42 },
  'Word on its soft fill: danger': { because: DARK_WORD, open: true, light: 56, dark: 32 },
  'Word on its soft fill: info': { because: DARK_WORD, open: true, dark: 40 },
}
