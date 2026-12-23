import { NUMBER, readNumber } from './number-formulas'
import type { Choices, Color, Look, Value } from './pillar-values'

export type Expect = (look: Look) => Value
export type Unit = 'length' | 'number' | 'time'
export type Part = { readonly suffix: string; readonly expect: Expect }
export type Place = Choices & { readonly width?: number }

export type Claim = {
  readonly pillar: string
  readonly at: string
  readonly column: string
  readonly says: string
  readonly variable: string
  readonly place: Place
  readonly expect: Expect
  readonly slack?: number
}

type Reader = readonly [pattern: RegExp, read: (found: readonly string[], unit: Unit) => Expect]
type Shade = (look: Look) => Color

const PIXEL = '--ts-size-pixel'
const GROUND = '--ts-own-ground'
const LETTER = '1ch'
const WHITE: Color = [1, 1, 1, 1]
const BLACK: Color = [0, 0, 0, 1]

export const ALSO_ASKED = [PIXEL, GROUND, LETTER] as const

const SHADES: Readonly<Record<string, Shade>> = {
  tusz: (look) => colorOf(look, '--ts-color-ink'),
  tuszu: (look) => colorOf(look, '--ts-color-ink'),
  akcent: (look) => colorOf(look, '--ts-color-accent'),
  czerwieni: (look) => colorOf(look, '--ts-color-danger'),
  bieli: () => WHITE,
  czerń: () => BLACK,
}

const WORD = `(${Object.keys(SHADES).join('|')})`
const MIXED = new RegExp(`^(${NUMBER}) % ${WORD}$`)
const SHADOW = new RegExp(`^(${NUMBER}) (${NUMBER}) (${NUMBER})(?: (${NUMBER}))? / (${NUMBER}) %$`)
const LIGHT = new RegExp(`^światło u góry (${NUMBER}) %$`)
const EDGE = new RegExp(`^krawędź (${NUMBER}) %(?: bieli)?$`)
const DIGITS_AFTER_COMMA = /\d,(\d+)/

const READERS: readonly Reader[] = [
  [new RegExp(`^(${NUMBER})$`), ([amount], unit) => just(unit, amount)],
  [new RegExp(`^(${NUMBER}) px$`), ([amount]) => just('length', amount)],
  [new RegExp(`^(${NUMBER}) %$`), ([amount]) => just('percent', amount)],
  [new RegExp(`^(?:skala|przezroczystość) (${NUMBER})$`), ([amount]) => just('number', amount)],
  [new RegExp(`^(${NUMBER}) znaków$`), ([amount]) => (look) => ({ kind: 'length', amount: amountOf(amount) * lengthOf(look, LETTER) })],
  [/^1 piksel ekranu$/, () => (look) => look(PIXEL)],
  [/`(ease-\w+|cubic-bezier\([^)]+\))`$/, ([text = '']) => () => ({ kind: 'curve', text })],
  [/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/, (pairs) => paint(() => toColor(pairs))],
  [MIXED, ([share, word]) => paint(fade(word, share))],
  [new RegExp(`^${WORD} (${NUMBER}) %$`), ([word, share]) => paint(fade(word, share))],
  [new RegExp(`^${WORD}$`), ([word]) => paint(fade(word, '100'))],
  [/^brak$/, () => paint(fade('bieli', '0'))],
]

export function readCell(text: string, unit: Unit): Expect | undefined {
  for (const [pattern, read] of READERS) {
    const found = pattern.exec(text)
    if (found) return read(found.slice(1), unit)
  }
  return undefined
}

export function readLevel(text: string): readonly Part[] | undefined {
  const [first = '', ...rest] = text.split(/, (?=\p{L})/u)
  const color = readCell(first, 'number')
  const layers = rest.flatMap((part) => (part.startsWith('cień ') ? part.slice('cień '.length).split(' i ') : [part])).map(readLayer)
  if (!color || layers.includes(undefined)) return undefined
  const shadow: Expect = (look) => (layers.length === 0 ? { kind: 'nothing' } : { kind: 'shadow', text: layers.map((layer) => layer?.(look)).join(', ') })
  return [
    { suffix: '', expect: MIXED.test(first) ? onGround(color) : color },
    { suffix: '-shadow', expect: shadow },
  ]
}

export function roundingOf(text: string): number {
  const digits = DIGITS_AFTER_COMMA.exec(text)?.[1]
  return digits === undefined ? 0 : 10 ** -digits.length / 2
}

export function onGround(expect: Expect): Expect {
  return (look) => {
    const value = expect(look)
    if (value.kind !== 'color') throw new Error('Only a color lies on the ground')
    const [red, green, blue, alpha] = value.color
    const ground = colorOf(look, GROUND)
    const lay = (channel: number, under: number): number => channel * alpha + under * (1 - alpha)
    return { kind: 'color', color: [lay(red, ground[0]), lay(green, ground[1]), lay(blue, ground[2]), 1] }
  }
}

export function lengthOf(look: Look, name: string): number {
  const value = look(name)
  if (value.kind !== 'length' && value.kind !== 'number') throw new Error(`the browser gives no length for ${name}`)
  return value.amount
}

function colorOf(look: Look, name: string): Color {
  const value = look(name)
  if (value.kind !== 'color') throw new Error(`the browser gives no color for ${name}`)
  return value.color
}

function readLayer(text: string): ((look: Look) => string) | undefined {
  const [, x, y, blur, spread = '0', share] = SHADOW.exec(text) ?? []
  if (share !== undefined) return () => `rgba(0, 0, 0, ${partOf(share)}) ${[x, y, blur, spread].map((side) => `${amountOf(side)}px`).join(' ')}`
  const light = LIGHT.exec(text)?.[1]
  if (light !== undefined) return () => `rgba(255, 255, 255, ${partOf(light)}) 0px 1px 0px 0px inset`
  const edge = EDGE.exec(text)?.[1]
  return edge === undefined ? undefined : (look) => `rgba(255, 255, 255, ${partOf(edge)}) 0px 0px 0px ${lengthOf(look, PIXEL)}px inset`
}

function just(kind: Unit | 'percent', text: string | undefined): Expect {
  const amount = amountOf(text)
  return () => ({ kind, amount })
}

function paint(shade: Shade): Expect {
  return (look) => ({ kind: 'color', color: shade(look) })
}

function fade(word: string | undefined, share: string | undefined): Shade {
  const part = partOf(share)
  return (look) => {
    const [red, green, blue, alpha] = SHADES[word ?? '']?.(look) ?? WHITE
    return [red, green, blue, alpha * part]
  }
}

function partOf(percent: string | undefined): number {
  return Number((amountOf(percent) / 100).toFixed(5))
}

function amountOf(text = ''): number {
  const amount = readNumber(text)
  if (amount === undefined) throw new Error(`"${text}" is not a number`)
  return amount
}

function toColor(pairs: readonly string[]): Color {
  const [red = 0, green = 0, blue = 0] = pairs.map((pair) => Number.parseInt(pair, 16) / 255)
  return [red, green, blue, 1]
}
