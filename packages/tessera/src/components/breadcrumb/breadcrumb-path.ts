// ── Constants ─────────────────────────────────────────────────────────────────

export const SHOWN_LEVELS = 4

const FOLD = 1
const FEWEST_LEVELS = 2

// ── Paths ─────────────────────────────────────────────────────────────────────

export type FoldedPath<T> = { readonly head: readonly T[]; readonly folded: readonly T[]; readonly tail: readonly T[] }

export function foldPath<T>(levels: readonly T[], shown: number): FoldedPath<T> {
  const room = Math.max(FEWEST_LEVELS, shown)
  if (levels.length <= room) return { head: levels, folded: [], tail: [] }
  const tail = Math.max(1, room - 1 - FOLD)
  return { head: levels.slice(0, room - FOLD - tail), folded: levels.slice(room - FOLD - tail, -tail), tail: levels.slice(-tail) }
}
