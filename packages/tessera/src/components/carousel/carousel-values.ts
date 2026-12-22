// ── Constants ─────────────────────────────────────────────────────────────────

export const MOST_DOTS = 8

const SAME_PLACE = 1

// ── Types ─────────────────────────────────────────────────────────────────────

export type Span = { readonly start: number; readonly size: number }

export type Way = 1 | -1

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

export function pageFrom(spans: readonly Span[], from: number, way: Way, room: number): number {
  const at = spans[from]?.start ?? 0
  if (way > 0) {
    const cut = spans.findIndex(({ start, size }, index) => index > from && start + size > at + room + SAME_PLACE)
    return cut < 0 ? spans.length - 1 : cut
  }
  const first = spans.findIndex(({ start }) => start >= at - room - SAME_PLACE)
  return Math.max(0, Math.min(from - 1, first))
}

export function landingOf(places: readonly number[], from: number, at: number, velocity: number, coast: number): number {
  const target = nearestPlace(places, at + velocity * coast)
  if (target !== from || velocity === 0) return target
  const beyond = from + Math.sign(velocity)
  return Math.sign(at - (places[from] ?? 0)) === Math.sign(velocity) && places[beyond] !== undefined ? beyond : target
}
