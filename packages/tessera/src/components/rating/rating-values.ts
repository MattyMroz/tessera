// ── Constants ─────────────────────────────────────────────────────────────────

export const STARS = 5

const HALF = 1 / 2
const SWAPPED: Readonly<Record<string, 1 | -1>> = { ArrowLeft: 1, ArrowRight: -1 }

// ── Values ────────────────────────────────────────────────────────────────────

export function valuesOf(star: number, halves: boolean): number[] {
  return halves ? [star - HALF, star] : [star]
}

export function shareOf(value: number, star: number): number {
  return Math.min(1, Math.max(0, value - star + 1))
}

export function valueOfKey(key: string, count: number, halves: boolean): number | undefined {
  if (key === 'Home') return valuesOf(1, halves)[0]
  if (key === 'End') return count
  const digit = Number(key)
  return key.length === 1 && Number.isInteger(digit) && digit >= 1 && digit <= count ? digit : undefined
}

export function neighbourInRtl(key: string, from: number, count: number, halves: boolean): number | undefined {
  const way = SWAPPED[key]
  if (way === undefined) return undefined
  const all = Array.from({ length: count }, (_, index) => valuesOf(index + 1, halves)).flat()
  return all.at((all.indexOf(from) + way) % all.length)
}
