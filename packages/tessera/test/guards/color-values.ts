import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { renderColorCss } from '../../scripts/colors'
import { decode, encode, labOfOklch, linearOf, linearOfBytes, linearOfOklch, oklchOfLinear, painted, type Linear, type Oklch } from '../../src/theme/color-math'

const PILLARS = resolve(import.meta.dirname, '../../src/pillars')
const COLOR_READERS = ['depth', 'state', 'focus']
const CONDITIONAL_BLOCK = /@(?:media|supports|property)[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g
const RULE = /([^{}]+)\{([^{}]*)\}/g
const DECLARATION = /(--[\w-]+):\s*([^;]+);/g
const SELECTORS = /,(?![^()]*\))/
const SELECTOR_PART = /(:root)|:not\(\[data-([a-z]+)=["']([^"']+)["']\]\)|\[data-([a-z]+)(?:=["']([^"']+)["'])?\]/g
const VARIABLE = /var\((--[\w-]+)\)/g
const TOKEN = /[a-z-]+\(|#[\da-f]{6}|[+-](?=\s)|[+-]?(?:\d*\.)?\d+(?:e[+-]?\d+)?%?|[a-z][a-z-]*|[(),/*]/g

export type Values = ReadonlyMap<string, string>

type Attributes = Readonly<Record<string, string>>

type Color = { readonly at: Oklch; readonly alpha: number }

type Channels = Readonly<Record<string, number>>

const CSS = [renderColorCss(), ...COLOR_READERS.map((pillar) => readFileSync(resolve(PILLARS, `${pillar}.css`), 'utf8'))].join('\n')

const RULES = [...CSS.replace(CONDITIONAL_BLOCK, '').replaceAll('@layer theme {', '').matchAll(RULE)].map(([, selectors = '', body = '']) => ({
  selectors: selectors.split(SELECTORS).map((selector) => selector.replaceAll('}', '').trim()),
  declarations: [...body.matchAll(DECLARATION)].map(([, name = '', value = '']) => [name, value.trim()] as const),
}))

function specificity(selector: string, attributes: Attributes, root: boolean): number {
  if (selector.replace(SELECTOR_PART, '') !== '') throw new Error(`Unknown selector in a pillar: ${selector}`)
  const parts = [...selector.matchAll(SELECTOR_PART)]
  const matches = parts.every(([, page, notName, notValue, name, value]) => {
    if (page) return root
    if (notName) return attributes[notName] !== notValue
    const own = attributes[name ?? '']
    return own !== undefined && (value === undefined || own === value)
  })
  return matches ? parts.length : 0
}

export function pillarValues(attributes: Attributes, inline: Attributes = {}, parent?: Values): Values {
  const matching = RULES.flatMap(({ selectors, declarations }, order) => {
    const weight = Math.max(...selectors.map((selector) => specificity(selector, attributes, parent === undefined)))
    return weight > 0 ? [{ weight, order, declarations }] : []
  })
  const declared = new Map([
    ...matching.toSorted((a, b) => a.weight - b.weight || a.order - b.order).flatMap(({ declarations }) => declarations),
    ...Object.entries(inline),
  ])
  const computed = (name: string): string => {
    const own = declared.get(name)
    if (own !== undefined) return own.replace(VARIABLE, (_, reference: string) => computed(reference))
    const inherited = parent?.get(name)
    if (inherited === undefined) throw new Error(`No pillar declares ${name}`)
    return inherited
  }
  return new Map([...(parent?.keys() ?? []), ...declared.keys()].map((name) => [name, computed(name)]))
}

const TRANSPARENT: Color = { at: [0, 0, 0], alpha: 0 }

type Triple = readonly [number, number, number]

type Space = { readonly channels: (color: Oklch) => Triple; readonly color: (channels: Triple) => Oklch }

const each = ([one, two, three]: Triple, change: (channel: number) => number): Triple => [change(one), change(two), change(three)]

const SPACES: Readonly<Record<string, Space>> = {
  oklab: { channels: labOfOklch, color: ([lightness, a, b]) => [lightness, Math.hypot(a, b), (Math.atan2(b, a) * 180) / Math.PI] },
  srgb: { channels: (color) => each(linearOfOklch(color), encode), color: (channels) => oklchOfLinear(each(channels, decode)) },
}

function mixed(space: Space, first: Color, second: Color, share: number): Color {
  const [weight, rest] = [first.alpha * share, second.alpha * (1 - share)]
  const alpha = weight + rest
  if (alpha === 0) return TRANSPARENT
  const [one, two] = [space.channels(first.at), space.channels(second.at)]
  const channel = (index: 0 | 1 | 2): number => (one[index] * weight + two[index] * rest) / alpha
  return { at: space.color([channel(0), channel(1), channel(2)]), alpha }
}

class ColorReader {
  readonly #text: string
  readonly #tokens: readonly string[]
  #at = 0

  constructor(text: string) {
    this.#text = text
    this.#tokens = text.match(TOKEN) ?? []
  }

  read(): Color {
    const color = this.#color()
    if (this.#at !== this.#tokens.length) throw new Error(`Unread end of a color: ${this.#text}`)
    return color
  }

  #next(): string {
    return this.#tokens[this.#at++] ?? ''
  }

  #found(token: string): boolean {
    if (this.#tokens[this.#at] !== token) return false
    this.#at += 1
    return true
  }

  #expect(token: string): void {
    if (!this.#found(token)) throw new Error(`Expected ${token} in ${this.#text}`)
  }

  #color(): Color {
    const token = this.#next()
    if (token === 'transparent') return TRANSPARENT
    if (token.startsWith('#')) return { at: oklchOfLinear(linearOf(token)), alpha: 1 }
    if (token === 'color-mix(') return this.#mix()
    if (token === 'rgb(') return this.#space({}, (channels) => oklchOfLinear(linearOfBytes(channels)))
    const origin = this.#found('from') ? this.#color().at : undefined
    if (token === 'oklch(') return this.#space(origin ? { l: origin[0], c: origin[1], h: origin[2] } : {}, (channels) => channels)
    if (token !== 'color(' || !origin) throw new Error(`Unknown color ${token} in ${this.#text}`)
    this.#expect('srgb-linear')
    const [r, g, b] = linearOfOklch(origin)
    return this.#space({ r, g, b }, oklchOfLinear)
  }

  #space(channels: Channels, place: (values: Linear) => Oklch): Color {
    const values = [this.#factor(channels), this.#factor(channels), this.#factor(channels)] as const
    const alpha = this.#found('/') ? this.#factor(channels) : 1
    this.#expect(')')
    return { at: place(values), alpha }
  }

  #mix(): Color {
    this.#expect('in')
    const space = SPACES[this.#next()]
    if (!space) throw new Error(`Unknown space of a mix in ${this.#text}`)
    this.#expect(',')
    const first = this.#color()
    const share = this.#factor({})
    this.#expect(',')
    const second = this.#color()
    this.#expect(')')
    return mixed(space, first, second, share)
  }

  #sum(channels: Channels): number {
    let value = this.#product(channels)
    for (;;) {
      if (this.#found('+')) value += this.#product(channels)
      else if (this.#found('-')) value -= this.#product(channels)
      else return value
    }
  }

  #product(channels: Channels): number {
    let value = this.#factor(channels)
    for (;;) {
      if (this.#found('*')) value *= this.#factor(channels)
      else if (this.#found('/')) value /= this.#factor(channels)
      else return value
    }
  }

  #factor(channels: Channels): number {
    const token = this.#next()
    if (token === 'clamp(') return this.#clamp(channels)
    if (token === 'calc(' || token === '(') {
      const value = this.#sum(channels)
      this.#expect(')')
      return value
    }
    const value = channels[token] ?? Number.parseFloat(token) / (token.endsWith('%') ? 100 : 1)
    if (Number.isNaN(value)) throw new Error(`Expected a number, got ${token} in ${this.#text}`)
    return value
  }

  #clamp(channels: Channels): number {
    const least = this.#sum(channels)
    this.#expect(',')
    const value = this.#sum(channels)
    this.#expect(',')
    const most = this.#sum(channels)
    this.#expect(')')
    return Math.max(least, Math.min(value, most))
  }
}

const known = new Map<string, Color>()

function colorOf(css: string, values: Values): Color {
  const text = css.replace(VARIABLE, (_, name: string) => values.get(name) ?? '')
  const color = known.get(text) ?? new ColorReader(text).read()
  known.set(text, color)
  return color
}

function over({ at, alpha }: Color, ground: Linear): Linear {
  const [red, green, blue] = painted(linearOfOklch(at))
  const blend = (top: number, below: number): number => decode(encode(top) * alpha + encode(below) * (1 - alpha))
  return alpha === 1 ? [red, green, blue] : [blend(red, ground[0]), blend(green, ground[1]), blend(blue, ground[2])]
}

export function paintOf(layers: readonly string[], values: Values): Linear {
  const [bottom, ...above] = layers.toReversed().map((layer) => colorOf(layer, values))
  if (bottom?.alpha !== 1) throw new Error(`The lowest layer is not opaque: ${layers.join(', ')}`)
  return above.reduce((ground, layer) => over(layer, ground), over(bottom, [0, 0, 0]))
}
