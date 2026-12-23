import type { Color } from './pillar-values'

type Weights = readonly [red: number, green: number, blue: number]

const WCAG: Weights = [0.2126, 0.7152, 0.0722]
const APCA: Weights = [0.2126729, 0.7151522, 0.072175]
const CONES: readonly (readonly [part: number, weights: Weights])[] = [
  [0.2104542553, [0.4122214708, 0.5363325363, 0.0514459929]],
  [0.793617785, [0.2119034982, 0.6806995451, 0.1073969566]],
  [-0.0040720468, [0.0883024619, 0.2817188376, 0.6299787005]],
]
const BLACK_LIMIT = 0.022
const FAINTEST = 0.1

export function layOver([red, green, blue, alpha]: Color, ground: Color): Color {
  const lay = (channel: number, under: number): number => channel * alpha + under * (1 - alpha)
  return [lay(red, ground[0]), lay(green, ground[1]), lay(blue, ground[2]), 1]
}

export function ratioOf(first: Color, second: Color): number {
  const [low = 0, high = 0] = [first, second].map((color) => weigh(color, WCAG, toLinear)).toSorted((one, other) => one - other)
  return (high + 0.05) / (low + 0.05)
}

export function lightnessOf(color: Color): number {
  return CONES.reduce((sum, [part, weights]) => sum + part * Math.cbrt(weigh(color, weights, toLinear)), 0)
}

export function apcaOf(letters: Color, ground: Color): number {
  const [text, back] = [softenBlack(weigh(letters, APCA, toScreen)), softenBlack(weigh(ground, APCA, toScreen))]
  const contrast = back > text ? (back ** 0.56 - text ** 0.57) * 1.14 : (text ** 0.62 - back ** 0.65) * 1.14
  return contrast < FAINTEST ? 0 : (contrast - 0.027) * 100
}

function weigh([red, green, blue]: Color, [ofRed, ofGreen, ofBlue]: Weights, curve: (channel: number) => number): number {
  return ofRed * curve(red) + ofGreen * curve(green) + ofBlue * curve(blue)
}

function toLinear(channel: number): number {
  const light = Math.abs(channel)
  return Math.sign(channel) * (light <= 0.04045 ? light / 12.92 : ((light + 0.055) / 1.055) ** 2.4)
}

function toScreen(channel: number): number {
  return channel ** 2.4
}

function softenBlack(light: number): number {
  return light > BLACK_LIMIT ? light : light + (BLACK_LIMIT - light) ** 1.414
}
