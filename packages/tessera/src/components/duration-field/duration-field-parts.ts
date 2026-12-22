import { latinDigits, type Limits, type PartName } from '../date-field/date-field-parts'

// ── Constants ─────────────────────────────────────────────────────────────────

export const DURATION_UNITS = ['day', 'hour', 'minute', 'second'] as const

export const USUAL_STEP = 5

const SECONDS = { day: 86400, hour: 3600, minute: 60, second: 1 } as const
const KEYS_LIKE = { day: 'day', hour: 'hour', minute: 'minute', second: 'minute' } as const satisfies Record<string, PartName>
const LETTERS: Readonly<Record<string, DurationUnit>> = { d: 'day', h: 'hour', m: 'minute', s: 'second' }
const LONG_COUNT = 99
const NUMBER_AND_LETTER = /(\d+)\s*([dhms])?/gi

// ── Types ─────────────────────────────────────────────────────────────────────

export type DurationUnit = (typeof DURATION_UNITS)[number]

export type DurationPart = { readonly unit: DurationUnit; readonly value: number; readonly max: number }

// ── Parts ─────────────────────────────────────────────────────────────────────

export function inUnitOrder(units: readonly DurationUnit[]): DurationUnit[] {
  return DURATION_UNITS.filter((unit) => units.includes(unit))
}

export function longestOf(units: readonly DurationUnit[]): number {
  const [first = 'hour'] = units
  return SECONDS[first] * (LONG_COUNT + 1) - SECONDS[units.at(-1) ?? first]
}

export function splitDuration(total: number, units: readonly DurationUnit[], longest: number): DurationPart[] {
  return units.map((unit, index) => {
    const bigger = units[index - 1]
    const left = bigger === undefined ? total : total % SECONDS[bigger]
    return { unit, value: Math.floor(left / SECONDS[unit]), max: bigger === undefined ? Math.floor(longest / SECONDS[unit]) : SECONDS[bigger] / SECONDS[unit] - 1 }
  })
}

export function withPart(total: number, { unit, value }: DurationPart, next: number): number {
  return total + (next - value) * SECONDS[unit]
}

export function within(total: number, { min, max }: Limits): number {
  return Math.min(max, Math.max(min, total))
}

export function stepSize(count: number, units: readonly DurationUnit[]): number {
  return count * SECONDS[units.at(-1) ?? 'minute']
}

export function keysLike({ unit, max }: DurationPart): { readonly step: PartName; readonly digits: PartName } {
  return { step: KEYS_LIKE[unit], digits: max > LONG_COUNT ? 'year' : KEYS_LIKE[unit] }
}

// ── Words ─────────────────────────────────────────────────────────────────────

export function writePart({ value, max }: DurationPart, padded: boolean): string {
  return padded ? String(value).padStart(String(max).length, '0') : String(value)
}

export function roomFor(digits: string): string {
  return digits.replaceAll(/\d/g, '0')
}

export function unitLabel(unit: DurationUnit, locale: string): string {
  return new Intl.DisplayNames(locale, { type: 'dateTimeField' }).of(unit) ?? unit
}

export function unitSign({ unit, value }: DurationPart, locale: string): string {
  const pieces = new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'narrow' }).formatToParts(value)
  return pieces.find(({ type }) => type === 'unit')?.value ?? unit
}

export function spokenPart({ unit, value }: DurationPart, locale: string): string {
  return new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'long' }).format(value)
}

export function writeDuration(total: number, units: readonly DurationUnit[], locale: string): string {
  const parts = splitDuration(total, units, total)
  const shown = parts.filter(({ value }) => value > 0)
  return (shown.length > 0 ? shown : parts.slice(-1)).map(({ unit, value }) => new Intl.NumberFormat(locale, { style: 'unit', unit, unitDisplay: 'narrow' }).format(value)).join(' ')
}

// ── Pasting ───────────────────────────────────────────────────────────────────

export function readDuration(text: string, units: readonly DurationUnit[]): number | null {
  const found = [...latinDigits(text).matchAll(NUMBER_AND_LETTER)]
  if (found.length === 0 || found.length > DURATION_UNITS.length) return null
  const lettered = found.some(([, , letter]) => letter !== undefined)
  let last: DurationUnit | undefined
  return found.reduce((total, [, digits, letter], index) => {
    const following = last && DURATION_UNITS[DURATION_UNITS.indexOf(last) + 1]
    const unit = LETTERS[letter?.toLowerCase() ?? ''] ?? (lettered ? following : units.at(index - found.length))
    last = unit
    return unit === undefined ? total : total + Number(digits) * SECONDS[unit]
  }, 0)
}
