import { fractionOf } from '../../parts/range'
import type { Tone } from '../../parts/tone'

// ── Types ─────────────────────────────────────────────────────────────────────

export type MeterLevel = { readonly from: number; readonly label: string; readonly tone?: Tone }

export type Span = { readonly start: number; readonly size: number }

// ── Values ────────────────────────────────────────────────────────────────────

export function shareOf(value: number, min: number, max: number): number {
  return fractionOf(value, { min, max, step: 1 }) || 0
}

export function levelAt(value: number, levels: readonly MeterLevel[]): MeterLevel | undefined {
  return levels.reduce<MeterLevel | undefined>((reached, level) => (value >= level.from && level.from >= (reached?.from ?? Number.NEGATIVE_INFINITY) ? level : reached), undefined)
}

export function spansOf(values: readonly number[], min: number, max: number): Span[] {
  let used = min
  return values.map((value) => {
    const start = shareOf(used, min, max)
    used += Math.max(0, value)
    return { start, size: shareOf(used, min, max) - start }
  })
}

export function cellsOf(value: number, per: number): number[] {
  const count = Math.max(1, Math.ceil(value / per))
  return Array.from({ length: count }, (_, index) => Math.min(1, Math.max(0, value / per - index)))
}
