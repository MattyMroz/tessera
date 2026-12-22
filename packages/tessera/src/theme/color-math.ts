// ── Constants ─────────────────────────────────────────────────────────────────

export const LUMINANCE = [0.2126, 0.7152, 0.0722] as const

export const FLARE = 0.05

const CHANNEL_MAX = 255
const GAMUT_SLACK = 1e-5
const WIDEST_CHROMA = 0.4
const CHROMA_STEPS = 18

const SCREEN_POWER = 2.4
const SCREEN_LUMINANCE = [0.2126729, 0.7151522, 0.072175] as const
const DIM = { below: 0.022, power: 1.414 } as const
const DARK_ON_LIGHT = { text: 0.57, ground: 0.56 } as const
const LIGHT_ON_DARK = { text: 0.62, ground: 0.65 } as const
const READING = { scale: 1.14, offset: 0.027, least: 0.1, points: 100 } as const

// ── Types ─────────────────────────────────────────────────────────────────────

export type Oklch = readonly [lightness: number, chroma: number, hue: number]

export type Linear = readonly [red: number, green: number, blue: number]

type Lab = readonly [lightness: number, a: number, b: number]

// ── Channels ──────────────────────────────────────────────────────────────────

const clip = (channel: number): number => Math.min(1, Math.max(0, channel))

export const encode = (channel: number): number => (channel <= 0.0031308 ? 12.92 * channel : 1.055 * channel ** (1 / 2.4) - 0.055)

export const decode = (channel: number): number => (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)

export function linearOfBytes([red = 0, green = 0, blue = 0]: Iterable<number>): Linear {
  return [decode(red / CHANNEL_MAX), decode(green / CHANNEL_MAX), decode(blue / CHANNEL_MAX)]
}

export const bytesOf = (hex: string): number[] => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16))

export const linearOf = (hex: string): Linear => linearOfBytes(bytesOf(hex))

export const hexOf = (linear: Linear): string =>
  `#${linear.map((channel) => Math.round(encode(clip(channel)) * CHANNEL_MAX).toString(16).padStart(2, '0')).join('')}`

export const painted = ([red, green, blue]: Linear): Linear => [clip(red), clip(green), clip(blue)]

// ── Spaces ────────────────────────────────────────────────────────────────────

export function labOfOklch([lightness, chroma, hue]: Oklch): Lab {
  return [lightness, chroma * Math.cos((hue * Math.PI) / 180), chroma * Math.sin((hue * Math.PI) / 180)]
}

export function linearOfOklch(color: Oklch): Linear {
  const [lightness, a, b] = labOfOklch(color)
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ]
}

export function oklchOfLinear([red, green, blue]: Linear): Oklch {
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue)
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue)
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue)
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const hue = (Math.atan2(b, a) * 180) / Math.PI
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, b), (hue + 360) % 360]
}

// ── Gamut ─────────────────────────────────────────────────────────────────────

const inGamut = (color: Oklch): boolean => linearOfOklch(color).every((channel) => channel >= -GAMUT_SLACK && channel <= 1 + GAMUT_SLACK)

export function widestChroma(lightness: number, hue: number): number {
  let low = 0
  let high = WIDEST_CHROMA
  for (let step = 0; step < CHROMA_STEPS; step++) {
    const middle = (low + high) / 2
    if (inGamut([lightness, middle, hue])) low = middle
    else high = middle
  }
  return low
}

export const gamutHex = ([lightness, chroma, hue]: Oklch): string =>
  hexOf(linearOfOklch([lightness, Math.min(chroma, widestChroma(lightness, hue)), hue]))

// ── Measures ──────────────────────────────────────────────────────────────────

export const luminance = (color: Linear): number => painted(color).reduce((sum, channel, index) => sum + channel * (LUMINANCE[index] ?? 0), 0)

export function contrast(first: Linear, second: Linear): number {
  const [bright, dark] = [luminance(first), luminance(second)].toSorted((a, b) => b - a)
  return ((bright ?? 0) + FLARE) / ((dark ?? 0) + FLARE)
}

function screenLuminance(color: Linear): number {
  const seen = painted(color).reduce((sum, channel, index) => sum + encode(channel) ** SCREEN_POWER * (SCREEN_LUMINANCE[index] ?? 0), 0)
  return seen < DIM.below ? seen + (DIM.below - seen) ** DIM.power : seen
}

export function readingContrast(text: Linear, ground: Linear): number {
  const [ink, paper] = [screenLuminance(text), screenLuminance(ground)]
  const powers = paper > ink ? DARK_ON_LIGHT : LIGHT_ON_DARK
  const difference = Math.abs(paper ** powers.ground - ink ** powers.text) * READING.scale
  return difference < READING.least ? 0 : (difference - READING.offset) * READING.points
}

export function distance(first: Linear, second: Linear): number {
  const [one, two] = [labOfOklch(oklchOfLinear(first)), labOfOklch(oklchOfLinear(second))]
  return Math.hypot(one[0] - two[0], one[1] - two[1], one[2] - two[2])
}

export function liveliness(color: Linear): number {
  const [lightness, chroma, hue] = oklchOfLinear(color)
  return chroma / widestChroma(lightness, hue)
}
