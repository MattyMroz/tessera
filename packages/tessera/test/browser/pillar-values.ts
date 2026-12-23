import type { Page } from '@playwright/test'
import type { Axes } from './open'

export type Color = readonly [red: number, green: number, blue: number, alpha: number]

export type Value =
  | { readonly kind: 'length' | 'number' | 'percent' | 'time'; readonly amount: number }
  | { readonly kind: 'color'; readonly color: Color }
  | { readonly kind: 'shadow' | 'curve'; readonly text: string }
  | { readonly kind: 'nothing' }

export type Look = (name: string) => Value

export type Choices = Pick<Axes, 'mode' | 'size' | 'corners'>

type Texts = Readonly<Partial<Record<(typeof PROPERTIES)[number], string>>>

type Question = {
  readonly choices: Choices
  readonly styles: readonly string[]
  readonly properties: typeof PROPERTIES
  readonly letterSize: number
}

const PROPERTIES = ['tab-size', 'text-indent', 'scale', 'color', 'box-shadow', 'transition-duration', 'transition-timing-function'] as const
const UNITS = { length: 'px', number: '', percent: '%', time: 'ms' } as const
const CLOSE = { length: 0.001, number: 0.000001, percent: 0.001, time: 0.001 } as const
const CLOSE_COLOR = 0.002

export const LETTER_SIZE = 10

export async function readValues(page: Page, choices: Choices, names: readonly string[]): Promise<Look> {
  const styles = names.map((name) => (name.startsWith('--') ? `var(${name})` : name))
  const texts = await page.evaluate(computeTexts, { choices, styles, properties: PROPERTIES, letterSize: LETTER_SIZE })
  const values = new Map(names.map((name, index) => [name, toValue(texts[index] ?? {})]))
  return (name) => {
    const value = values.get(name)
    if (!value) throw new Error(`nobody asked the browser for ${name}`)
    return value
  }
}

export function isSame(expected: Value, actual: Value, slack = 0): boolean {
  if ('amount' in expected && 'amount' in actual) return expected.kind === actual.kind && Math.abs(expected.amount - actual.amount) <= Math.max(slack, CLOSE[expected.kind])
  if ('text' in expected && 'text' in actual) return expected.kind === actual.kind && expected.text === actual.text
  if (expected.kind === 'color' && actual.kind === 'color') return isSameColor(expected.color, actual.color)
  return expected.kind === actual.kind
}

export function show(value: Value): string {
  if ('amount' in value) return `${Number(value.amount.toFixed(6))}${UNITS[value.kind]}`
  if ('text' in value) return value.text
  return value.kind === 'nothing' ? 'nothing' : showColor(value.color)
}

export function showColor([red, green, blue, alpha]: Color): string {
  return `rgb(${[red, green, blue].map((channel) => Math.round(channel * 255)).join(' ')} / ${Number((alpha * 100).toFixed(2))}%)`
}

function isSameColor(expected: Color, actual: Color): boolean {
  const isClear = expected[3] === 0 && actual[3] === 0
  return isClear || expected.every((channel, index) => Math.abs(channel - (actual[index] ?? 0)) <= CLOSE_COLOR)
}

function computeTexts({ choices, styles, properties, letterSize }: Question): Texts[] {
  const { body, documentElement: root } = document
  const { mode, size, corners } = choices
  for (const [axis, choice] of Object.entries({ mode, size, corners })) {
    if (choice === undefined) root.removeAttribute(`data-${axis}`)
    else root.setAttribute(`data-${axis}`, choice)
  }
  const host = body.appendChild(document.createElement('div'))
  host.style.cssText = `color: rgb(1 2 3); font-size: ${letterSize}px; tab-size: 12345; text-indent: -12345px`
  const probe = host.appendChild(document.createElement('div'))
  probe.setAttribute('data-block', '')
  const compute = (property: string, style: string): string => {
    probe.removeAttribute('style')
    probe.style.setProperty(property, property === 'color' ? `color-mix(in srgb, ${style}, ${style})` : style)
    return getComputedStyle(probe).getPropertyValue(property)
  }
  const refused = new Map(properties.map((property) => [property, compute(property, 'var(--ts-nothing)')]))
  const texts = styles.map((style) => {
    const computed = properties.map((property) => [property, compute(property, style)] as const)
    return Object.fromEntries(computed.filter(([property, text]) => text !== refused.get(property)))
  })
  host.remove()
  return texts
}

function toValue(texts: Texts): Value {
  const { 'tab-size': bare, 'text-indent': indent, color } = texts
  if (bare !== undefined && !Number.isNaN(Number(bare))) return { kind: 'number', amount: Number(bare) }
  if (indent !== undefined) return { kind: indent.endsWith('%') ? 'percent' : 'length', amount: Number.parseFloat(indent) }
  if (texts.scale !== undefined) return { kind: 'number', amount: Number(texts.scale) }
  if (color !== undefined) return { kind: 'color', color: toColor(color) }
  if (texts['box-shadow'] !== undefined) return { kind: 'shadow', text: texts['box-shadow'] }
  if (texts['transition-duration'] !== undefined) return { kind: 'time', amount: Number.parseFloat(texts['transition-duration']) * 1000 }
  if (texts['transition-timing-function'] !== undefined) return { kind: 'curve', text: texts['transition-timing-function'] }
  return { kind: 'nothing' }
}

export function toColor(text: string): Color {
  const [, space, list = ''] = /^(color\(srgb |rgba?\()(.+)\)$/.exec(text) ?? []
  const [red, green, blue, alpha = 1] = list.split(/[\s,/]+/).map(Number)
  if (red === undefined || green === undefined || blue === undefined) throw new Error(`The browser gave a color this test cannot read: ${text}`)
  const most = space?.startsWith('rgb') ? 255 : 1
  return [red / most, green / most, blue / most, alpha]
}
