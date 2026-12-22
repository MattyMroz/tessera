// ── Constants ─────────────────────────────────────────────────────────────────

const SAME_PLACE = 1

// ── Places ────────────────────────────────────────────────────────────────────

export function placesOf(starts: readonly number[], end: number): number[] {
  return starts.map((start) => Math.min(Math.max(0, end), Math.max(0, start)))
}

export function nearestPlace(places: readonly number[], at: number): number {
  return places.reduce((nearest, place, index) => (Math.abs(place - at) < Math.abs((places[nearest] ?? 0) - at) ? index : nearest), 0)
}

export function stopsOf(places: readonly number[]): number[] {
  return places.flatMap((place, index) => (index === 0 || place - (places[index - 1] ?? 0) >= SAME_PLACE ? [index] : []))
}

export function landingOf(places: readonly number[], from: number, at: number, velocity: number, coast: number): number {
  const target = nearestPlace(places, at + velocity * coast)
  if (target !== from || velocity === 0) return target
  const beyond = from + Math.sign(velocity)
  return Math.sign(at - (places[from] ?? 0)) === Math.sign(velocity) && places[beyond] !== undefined ? beyond : target
}
