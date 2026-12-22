import { distance, oklchOfLinear, type Linear } from '@mattymroz/tessera/theme/color-math'
import { paintsIn } from '../color-measure'

// ── Types ─────────────────────────────────────────────────────────────────────

export const LEVELS = [
  { name: 'sunken', title: 'Sunken' },
  { name: 'base', title: 'Base' },
  { name: 'raised', title: 'Raised' },
  { name: 'overlay', title: 'Overlay' },
  { name: 'modal', title: 'Modal' },
] as const

export type LevelName = (typeof LEVELS)[number]['name']

type Layer = { readonly place: string; readonly down: number; readonly blur: number; readonly color: string }

export type LevelReading = { readonly fill: number; readonly shadow: number }

// ── Shadows ───────────────────────────────────────────────────────────────────

const BETWEEN_LAYERS = /,\s*(?![^(]*\))/
const LAYER = /^(-?[\d.]+(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?)\s+([a-z#].*)$/

function layersOf(shadow: string): readonly Layer[] {
  return shadow.split(BETWEEN_LAYERS).flatMap((layer) => {
    const [, place, down, blur, color] = LAYER.exec(layer.trim()) ?? []
    return place && color ? [{ place, down: Number(down), blur: Number(blur), color }] : []
  })
}

function faded(color: string, share: number): string {
  return `color-mix(in srgb, ${color} ${(share * 100).toFixed(1)}%, transparent)`
}

export function weaker(shadow: string, share: number): string {
  const layers = layersOf(shadow).map(({ place, color }) => `${place} ${faded(color, share)}`)
  return layers.join(', ') || 'none'
}

export function twice(shadow: string): string {
  return layersOf(shadow).length === 0 ? 'none' : `${shadow}, ${shadow}`
}

// ── Readings ──────────────────────────────────────────────────────────────────

const PAGE = 'var(--ts-color-background)'
const STEEPNESS = 1.6
const POINTS = 100

function shareUnderTheEdge({ down, blur }: Layer): number {
  return 1 / (1 + Math.exp((-STEEPNESS * down) / (blur / 2 || 1)))
}

function lighter(front: Linear, ground: Linear): number {
  const step = distance(front, ground) * POINTS
  return oklchOfLinear(front)[0] < oklchOfLinear(ground)[0] ? -step : step
}

export function readLevels(host: HTMLElement): readonly LevelReading[] {
  const style = getComputedStyle(host)
  const fills = LEVELS.map(({ name }) => [`var(--ts-depth-${name}-bg)`, PAGE])
  const shadows = LEVELS.map(({ name }) => [...layersOf(style.getPropertyValue(`--ts-depth-${name}-shadow`)).map((layer) => faded(layer.color, shareUnderTheEdge(layer))), PAGE])
  const [page, ...paints] = paintsIn(host, [[PAGE], ...fills, ...shadows])
  if (!page) return []
  const steps = paints.map((paint) => lighter(paint, page))
  return LEVELS.map((_, index) => ({ fill: steps[index] ?? 0, shadow: steps[index + LEVELS.length] ?? 0 }))
}
