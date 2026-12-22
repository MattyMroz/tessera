import { keyStop } from '../../parts/range'
import { FULL_TURN, pureHue, readColor, unit, writeColor, type ColorFormat, type Shade } from './color-picker-color'

// ── Constants ─────────────────────────────────────────────────────────────────

const PERCENT = 100
const FAR = 10
const STOPS = { area: PERCENT, hue: FULL_TURN, alpha: PERCENT } as const
const ALONG: ReadonlySet<string> = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End'])
const BLANK: Shade = { hue: 0, saturation: 0, brightness: 1, alpha: 1 }

// ── Types ─────────────────────────────────────────────────────────────────────

export type PadKind = keyof typeof STOPS

export type Spot = { readonly x: number; readonly y: number }

export type Stroke = { readonly key: string; readonly shiftKey: boolean }

export type Picked = { readonly text: string; readonly shade: Shade; readonly format: ColorFormat }

export type ColorRules = { readonly formats: readonly ColorFormat[]; readonly alpha: boolean }

export type ShadeNames = { readonly saturation: string; readonly brightness: string }

export type PickedStore = {
  get(): Picked
  set(next: Picked): void
  subscribe(listener: () => void): () => void
}

// ── Colors ────────────────────────────────────────────────────────────────────

function firstOf(formats: readonly ColorFormat[]): ColorFormat {
  return formats[0] ?? 'hex'
}

function keepingHue(shade: Shade, before: Shade): Shade {
  const black = shade.brightness === 0
  return { ...shade, saturation: black ? before.saturation : shade.saturation, hue: black || shade.saturation === 0 ? before.hue : shade.hue }
}

export function pick(text: string, { formats, alpha }: ColorRules, before: Shade = BLANK): Picked | null {
  if (text.trim() === '') return { text: '', shade: before, format: firstOf(formats) }
  const read = readColor(text)
  if (!read) return null
  const format = formats.includes(read.format) ? read.format : firstOf(formats)
  const shade = keepingHue(alpha ? read.shade : { ...read.shade, alpha: 1 }, before)
  return { text: writeColor(shade, format), shade, format }
}

export function pickOrKeep(text: string, rules: ColorRules, before?: Shade): Picked {
  return pick(text, rules, before) ?? { text, shade: before ?? BLANK, format: firstOf(rules.formats) }
}

export function repaint(shade: Shade, format: ColorFormat): Picked {
  return { text: writeColor(shade, format), shade, format }
}

export function isClear({ text, shade }: Picked): boolean {
  return text === '' || shade.alpha < 1
}

export function indexColors(colors: readonly string[]): ReadonlyMap<string, string> {
  return new Map(
    colors.flatMap((color) => {
      const read = readColor(color)
      return read ? [[writeColor(read.shade, 'hex'), color] as const] : []
    }),
  )
}

export function swatchLike({ text, shade }: Picked, colors: ReadonlyMap<string, string>): string {
  return text === '' ? '' : (colors.get(writeColor(shade, 'hex')) ?? '')
}

export function createPickedStore(initial: Picked): PickedStore {
  let picked = initial
  const listeners = new Set<() => void>()
  return {
    get: () => picked,
    set: (next) => {
      if (next.text === picked.text && next.shade === picked.shade) return
      picked = next
      listeners.forEach((listener) => listener())
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

// ── Pads ──────────────────────────────────────────────────────────────────────

export function stopsOfPad(kind: PadKind): number {
  return STOPS[kind]
}

export function spotOf(kind: PadKind, shade: Shade): Spot {
  if (kind === 'area') return { x: shade.saturation, y: 1 - shade.brightness }
  return { x: kind === 'hue' ? shade.hue / FULL_TURN : shade.alpha, y: 0 }
}

export function shadeAt(kind: PadKind, { x, y }: Spot, shade: Shade): Shade {
  if (kind === 'area') return { ...shade, saturation: x, brightness: 1 - y }
  return kind === 'hue' ? { ...shade, hue: x * FULL_TURN } : { ...shade, alpha: Math.round(x * PERCENT) / PERCENT }
}

function stepped(at: number, stops: number, { key, shiftKey }: Stroke, rtl: boolean): number | undefined {
  const stop = Math.round(at * stops)
  const next = keyStop(key, stop, stops, rtl)
  if (next === undefined) return undefined
  return unit((stop + (next - stop) * (shiftKey && key.startsWith('Arrow') ? FAR : 1)) / stops)
}

export function spotAfter(kind: PadKind, spot: Spot, stroke: Stroke, rtl: boolean): Spot | null {
  if (kind === 'area' && !ALONG.has(stroke.key)) {
    const brightness = stepped(1 - spot.y, STOPS.area, stroke, rtl)
    return brightness === undefined ? null : { x: spot.x, y: 1 - brightness }
  }
  const x = stepped(spot.x, STOPS[kind], stroke, rtl)
  return x === undefined ? null : { x, y: spot.y }
}

export function paintOf(kind: PadKind, shade: Shade): string {
  return kind === 'alpha' ? writeColor({ ...shade, alpha: 1 }, 'rgb') : pureHue(shade.hue)
}

export function levelOf(kind: PadKind, shade: Shade): number {
  return Math.round(spotOf(kind, shade).x * STOPS[kind])
}

export function spokenLevel(kind: PadKind, shade: Shade, names: ShadeNames): string {
  const level = levelOf(kind, shade)
  if (kind === 'area') return `${names.saturation} ${level}%, ${names.brightness} ${Math.round(shade.brightness * PERCENT)}%`
  return kind === 'hue' ? `${level}°` : `${level}%`
}
