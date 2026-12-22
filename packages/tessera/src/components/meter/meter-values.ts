import { fractionOf, keyStop } from '../../parts/range'
import type { Tone } from '../../parts/tone'

// ── Constants ─────────────────────────────────────────────────────────────────

export const STEPS = 4
export const HALF = 1 / 2

const SHADES = 4

// ── Types ─────────────────────────────────────────────────────────────────────

export type MeterLevel = { readonly from: number; readonly label: string; readonly tone?: Tone }

// ── Meters ────────────────────────────────────────────────────────────────────

export function shareOf(value: number, min: number, max: number): number {
  return fractionOf(value, { min, max, step: 1 }) || 0
}

export function levelAt(value: number, levels: readonly MeterLevel[]): MeterLevel | undefined {
  return levels.reduce<MeterLevel | undefined>((reached, level) => (value >= level.from && level.from >= (reached?.from ?? Number.NEGATIVE_INFINITY) ? level : reached), undefined)
}

export function shadeOf(index: number): number {
  return Math.min(SHADES, index + 1)
}

export function sharesOf(values: readonly number[], capacity: number): number[] {
  let left = 1
  return values.map((value) => {
    const share = Math.min(left, shareOf(value, 0, capacity))
    left -= share
    return share
  })
}

// ── Levels ────────────────────────────────────────────────────────────────────

export function cellsOf(value: number, per: number): number[] {
  const count = Math.max(1, Math.ceil(value / per))
  return Array.from({ length: count }, (_, index) => Math.min(1, Math.max(0, value / per - index)))
}

export function levelAfterKey(key: string, value: number, per: number, max: number, rtl: boolean): number | undefined {
  if (key === 'PageUp') return Math.min(max, value + per)
  if (key === 'PageDown') return Math.max(0, value - per)
  return keyStop(key, value, max, rtl)
}
