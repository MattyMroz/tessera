// ── Constants ─────────────────────────────────────────────────────────────────

const NEAR_SHARE = 0.9

// ── Types ─────────────────────────────────────────────────────────────────────

export type CountState = 'within' | 'near' | 'over'

export type FormatCount = (count: number, limit: number) => string

// ── Counts ────────────────────────────────────────────────────────────────────

export function lengthOf(text: string | number | readonly string[] | undefined): number {
  return String(text ?? '').length
}

export function countState(count: number, limit: number): CountState {
  if (count > limit) return 'over'
  return count >= limit * NEAR_SHARE ? 'near' : 'within'
}

export function plainCount(count: number, limit: number): string {
  return `${count} / ${limit}`
}
