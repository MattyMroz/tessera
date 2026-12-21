import { numberIn } from '../../parts/range'

// ── Constants ─────────────────────────────────────────────────────────────────

export const SHIFT_FACTOR = 10

const LEAST_LETTERS = 4
const LETTERS_WITHOUT_RANGE = 5
const SPACED_UNIT = /^[\p{L}\p{Sc}]/u

// ── Types ─────────────────────────────────────────────────────────────────────

export type Scale = {
  readonly min: number | undefined
  readonly max: number | undefined
  readonly step: number
  readonly filled: boolean
}

// ── Values ────────────────────────────────────────────────────────────────────

function decimalsOf(step: number): number {
  const [, decimals = ''] = String(step).split('.')
  return decimals.length
}

export function within(value: number, { min, max }: Scale): number {
  return Math.min(max ?? Number.POSITIVE_INFINITY, Math.max(min ?? Number.NEGATIVE_INFINITY, value))
}

export function settle(value: number, scale: Scale): number {
  const origin = scale.min ?? 0
  const stop = Math.round((within(value, scale) - origin) / scale.step)
  return Number(within(origin + stop * scale.step, scale).toFixed(decimalsOf(scale.step)))
}

export function typedValue(text: string, scale: Scale): number | null {
  const typed = numberIn(text)
  return typed === null ? null : settle(typed, scale)
}

export function shareOf(value: number, { min, max }: Scale): number {
  if (min === undefined || max === undefined || max <= min) return 0
  return Math.min(1, Math.max(0, (value - min) / (max - min)))
}

export function perPixel({ min, max, step, filled }: Scale, width: number, shift: boolean): number {
  const spread = min === undefined || max === undefined ? Number.POSITIVE_INFINITY : (max - min) / width
  return filled ? spread : Math.min(step, spread) * (shift ? SHIFT_FACTOR : 1)
}

export function keySteps(key: string, shift: boolean): number {
  if (key === 'ArrowUp') return shift ? SHIFT_FACTOR : 1
  if (key === 'ArrowDown') return shift ? -SHIFT_FACTOR : -1
  if (key === 'PageUp') return SHIFT_FACTOR
  return key === 'PageDown' ? -SHIFT_FACTOR : 0
}

// ── Texts ─────────────────────────────────────────────────────────────────────

export function textOf(value: number, { step }: Scale): string {
  return value.toFixed(decimalsOf(step))
}

export function isSpaced(unit: string): boolean {
  return SPACED_UNIT.test(unit)
}

export function spokenText(shown: string, unit: string | undefined): string {
  if (unit === undefined) return shown
  return isSpaced(unit) ? `${shown} ${unit}` : `${shown}${unit}`
}

export function lettersOf(shown: string, scale: Scale, tight: boolean): number {
  const { min, max } = scale
  if (min === undefined || max === undefined) return Math.max(shown.length, LETTERS_WITHOUT_RANGE)
  return Math.max(textOf(min, scale).length, textOf(max, scale).length, tight ? 1 : LEAST_LETTERS)
}
