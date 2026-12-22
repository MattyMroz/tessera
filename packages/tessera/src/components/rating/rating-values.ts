// ── Constants ─────────────────────────────────────────────────────────────────

const HALF = 1 / 2

// ── Values ────────────────────────────────────────────────────────────────────

export function stepOf(halves: boolean): number {
  return halves ? HALF : 1
}

export function valuesOf(star: number, halves: boolean): number[] {
  return halves ? [star - HALF, star] : [star]
}

export function shareOf(value: number, star: number): number {
  return Math.min(1, Math.max(0, value - star + 1))
}

export function changedStars(from: number, to: number): number[] {
  const first = Math.floor(Math.min(from, to)) + 1
  const last = Math.ceil(Math.max(from, to))
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, index) => first + index)
}
