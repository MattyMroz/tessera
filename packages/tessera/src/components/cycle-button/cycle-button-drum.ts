// ── Types ─────────────────────────────────────────────────────────────────────

export type Drum = { readonly turn: number; readonly way: Way }

export type Way = 1 | -1

export type Place = 'before' | 'here' | 'after'

// ── Drums ─────────────────────────────────────────────────────────────────────

export function rest(value: number, count: number): number {
  return ((value % count) + count) % count
}

export function turnedTo({ turn }: Drum, at: number, count: number): Drum {
  const ahead = rest(at - turn, count)
  return ahead * 2 <= count ? { turn: turn + ahead, way: 1 } : { turn: turn + ahead - count, way: -1 }
}

export function facesOf<T>(modes: readonly T[]): readonly T[] {
  return modes.length > 2 ? modes : [...modes, ...modes]
}

export function placeOf(face: number, { turn, way }: Drum, faces: number): Place {
  const ahead = rest(face - turn, faces)
  if (ahead === 0) return 'here'
  const behind = faces - ahead
  if (ahead === behind) return way > 0 ? 'before' : 'after'
  return ahead < behind ? 'after' : 'before'
}
