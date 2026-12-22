// ── Constants ─────────────────────────────────────────────────────────────────

export const COLOR_FORMATS = ['hex', 'rgb', 'hsl', 'oklch'] as const

export const FULL_TURN = 360

const BYTE = 255
const PERCENT = 100
const HEX_BASE = 16
const HEX_PAIR = 2
const SHORT_HEX = 4
const SEXTANTS = 6
const FULL_AGAIN = 4
const SEXTANT = FULL_TURN / SEXTANTS
const WIDEST_CHROMA = 0.4
const LEAST_CHROMA = 0.0005
const GAMUT_SLACK = 1e-3
const GAMUT_STEPS = 20
const RADIAN = Math.PI / (FULL_TURN / 2)
const ANGLES: Readonly<Record<string, number>> = { '': 1, deg: 1, rad: 1 / RADIAN, grad: 0.9, turn: FULL_TURN }
const OPAQUE: Channel = { amount: 1, suffix: '' }

const HEX = /^#?(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i
const CALL = /^(rgba?|hsla?|oklch)\(\s*([^()]+?)\s*\)$/i
const CHANNEL = /^([+-]?(?:\d+\.?\d*|\.\d+))([a-z%]*)$/i
const SEPARATOR = /\s*[,/]\s*|\s+/

// ── Types ─────────────────────────────────────────────────────────────────────

export type ColorFormat = (typeof COLOR_FORMATS)[number]

export type Shade = { readonly hue: number; readonly saturation: number; readonly brightness: number; readonly alpha: number }

export type ReadColor = { readonly shade: Shade; readonly format: ColorFormat }

type Triple = readonly [number, number, number]

type Channel = { readonly amount: number; readonly suffix: string }

// ── Numbers ───────────────────────────────────────────────────────────────────

export function unit(value: number): number {
  return Math.min(1, Math.max(0, value))
}

function digits(value: number, places: number): string {
  return String(Number(value.toFixed(places)))
}

function turned(hue: number): number {
  return ((hue % FULL_TURN) + FULL_TURN) % FULL_TURN
}

function changed([first, second, third]: Triple, change: (value: number) => number): Triple {
  return [change(first), change(second), change(third)]
}

// ── Spaces ────────────────────────────────────────────────────────────────────

function rgbOf({ hue, saturation, brightness }: Shade): Triple {
  const channel = (offset: number): number => {
    const sextant = (offset + hue / SEXTANT) % SEXTANTS
    return brightness * (1 - saturation * unit(Math.min(sextant, FULL_AGAIN - sextant)))
  }
  return [channel(5), channel(3), channel(1)]
}

function shadeOfRgb([red, green, blue]: Triple, alpha: number): Shade {
  const brightness = Math.max(red, green, blue)
  const spread = brightness - Math.min(red, green, blue)
  if (spread === 0) return { hue: 0, saturation: 0, brightness, alpha }
  const sextant = brightness === red ? (green - blue) / spread : brightness === green ? 2 + (blue - red) / spread : 4 + (red - green) / spread
  return { hue: turned(sextant * SEXTANT), saturation: spread / brightness, brightness, alpha }
}

function hslOf({ hue, saturation, brightness }: Shade): Triple {
  const lightness = brightness * (1 - saturation / 2)
  const room = Math.min(lightness, 1 - lightness)
  return [hue, room === 0 ? 0 : (brightness - lightness) / room, lightness]
}

function shadeOfHsl([hue, saturation, lightness]: Triple, alpha: number): Shade {
  const brightness = lightness + saturation * Math.min(lightness, 1 - lightness)
  return { hue, saturation: brightness === 0 ? 0 : 2 * (1 - lightness / brightness), brightness, alpha }
}

function linear(value: number): number {
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

function encoded(value: number): number {
  return value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055
}

function linearOfOklch([lightness, chroma, hue]: Triple): Triple {
  const a = chroma * Math.cos(hue * RADIAN)
  const b = chroma * Math.sin(hue * RADIAN)
  const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const medium = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  ]
}

function rgbOfOklch([lightness, chroma, hue]: Triple): Triple {
  const shown = (amount: number): Triple => linearOfOklch([lightness, amount, hue])
  const fits = (amount: number): boolean => shown(amount).every((value) => value >= -GAMUT_SLACK && value <= 1 + GAMUT_SLACK)
  let low = 0
  let high = chroma
  for (let step = 0; step < GAMUT_STEPS && !fits(high); step++) {
    const middle = (low + high) / 2
    if (fits(middle)) low = middle
    else high = middle
  }
  return changed(shown(fits(high) ? high : low), (value) => encoded(unit(value)))
}

function oklchOf(shade: Shade): Triple {
  const [red, green, blue] = changed(rgbOf(shade), linear)
  const long = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue)
  const medium = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue)
  const short = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue)
  const lightness = 0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short
  const a = 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short
  const b = 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short
  const chroma = Math.hypot(a, b)
  return chroma < LEAST_CHROMA ? [lightness, 0, 0] : [lightness, chroma, turned(Math.atan2(b, a) / RADIAN)]
}

// ── Reading ───────────────────────────────────────────────────────────────────

function channelOf(token: string): Channel | null {
  if (token.toLowerCase() === 'none') return { amount: 0, suffix: '' }
  const [, amount, suffix = ''] = CHANNEL.exec(token) ?? []
  return amount === undefined ? null : { amount: Number(amount), suffix: suffix.toLowerCase() }
}

function shareOf({ amount, suffix }: Channel, whole: number): number {
  if (suffix === '%') return unit(amount / PERCENT)
  return suffix === '' ? unit(amount / whole) : Number.NaN
}

function chromaOf({ amount, suffix }: Channel): number {
  if (suffix !== '%' && suffix !== '') return Number.NaN
  return Math.max(0, suffix === '%' ? (amount / PERCENT) * WIDEST_CHROMA : amount)
}

function hueOf({ amount, suffix }: Channel): number {
  return turned(amount * (ANGLES[suffix] ?? Number.NaN))
}

function shadeOfHex(text: string): Shade {
  const plain = text.replace('#', '')
  const letters = plain.length <= SHORT_HEX ? plain.replace(/./g, '$&$&') : plain
  const at = (index: number): number => Number.parseInt(letters.slice(index * HEX_PAIR, index * HEX_PAIR + HEX_PAIR), HEX_BASE) / BYTE
  const alpha = at(3)
  return shadeOfRgb([at(0), at(1), at(2)], Number.isNaN(alpha) ? 1 : alpha)
}

function shadeOfCall(format: ColorFormat, [first, second, third]: readonly [Channel, Channel, Channel], alpha: number): Shade {
  if (format === 'hsl') return shadeOfHsl([hueOf(first), shareOf(second, PERCENT), shareOf(third, PERCENT)], alpha)
  if (format === 'oklch') return shadeOfRgb(rgbOfOklch([shareOf(first, 1), chromaOf(second), hueOf(third)]), alpha)
  return shadeOfRgb([shareOf(first, BYTE), shareOf(second, BYTE), shareOf(third, BYTE)], alpha)
}

export function readColor(text: string): ReadColor | null {
  const source = text.trim()
  if (HEX.test(source)) return { shade: shadeOfHex(source), format: 'hex' }
  const [, name = '', body = ''] = CALL.exec(source) ?? []
  const format = COLOR_FORMATS.find((known) => known === name.toLowerCase().replace(/a$/, ''))
  const [first, second, third, opacity = OPAQUE, extra] = body.split(SEPARATOR).map(channelOf)
  if (!format || !first || !second || !third || !opacity || extra !== undefined) return null
  const shade = shadeOfCall(format, [first, second, third], shareOf(opacity, 1))
  return Object.values(shade).some(Number.isNaN) ? null : { shade, format }
}

// ── Writing ───────────────────────────────────────────────────────────────────

function hexOf(shade: Shade): string {
  const bytes = [...rgbOf(shade), shade.alpha].map((value) => Math.round(value * BYTE))
  const shown = bytes.at(-1) === BYTE ? bytes.slice(0, -1) : bytes
  return `#${shown.map((value) => value.toString(HEX_BASE).padStart(HEX_PAIR, '0')).join('')}`
}

function channelsOf(shade: Shade, format: Exclude<ColorFormat, 'hex'>): string {
  if (format === 'hsl') {
    const [hue, saturation, lightness] = hslOf(shade)
    return `${digits(hue, 1)} ${digits(saturation * PERCENT, 1)}% ${digits(lightness * PERCENT, 1)}%`
  }
  if (format === 'oklch') {
    const [lightness, chroma, hue] = oklchOf(shade)
    return `${digits(lightness * PERCENT, 2)}% ${digits(chroma, 4)} ${digits(hue, 2)}`
  }
  return rgbOf(shade)
    .map((value) => Math.round(value * BYTE))
    .join(' ')
}

export function writeColor(shade: Shade, format: ColorFormat): string {
  if (format === 'hex') return hexOf(shade)
  const opacity = digits(shade.alpha, 2)
  return `${format}(${channelsOf(shade, format)}${opacity === '1' ? '' : ` / ${opacity}`})`
}

export function pureHue(hue: number): string {
  return `hsl(${digits(hue, 1)} 100% 50%)`
}
