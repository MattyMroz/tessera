// ── Constants ─────────────────────────────────────────────────────────────────

const EDGE = 48

// ── Types ─────────────────────────────────────────────────────────────────────

export type Place = { readonly top: number; readonly height: number }

type Span = { readonly top: number; readonly bottom: number }

type Reach = { readonly from: number; readonly to: number }

// ── Places ────────────────────────────────────────────────────────────────────

const NOWHERE: Place = { top: 0, height: 0 }

function at(places: readonly Place[], index: number): Place {
  return places[index] ?? NOWHERE
}

function bottomOf({ top, height }: Place): number {
  return top + height
}

function middleOf({ top, height }: Place): number {
  return top + height / 2
}

function gapOf(places: readonly Place[]): number {
  return places.length > 1 ? at(places, 1).top - bottomOf(at(places, 0)) : 0
}

export function placeAt(places: readonly Place[], from: number, offset: number): number {
  const own = at(places, from)
  const top = own.top + offset
  const passed = places.filter((place, index) => index > from && bottomOf({ top, height: own.height }) > middleOf(place)).length
  const jumped = places.filter((place, index) => index < from && top < middleOf(place)).length
  return from + passed - jumped
}

export function wayTo(places: readonly Place[], from: number, to: number): number {
  return to > from ? bottomOf(at(places, to)) - bottomOf(at(places, from)) : at(places, to).top - at(places, from).top
}

export function shiftOf(places: readonly Place[], index: number, from: number, to: number): number {
  if (index === from) return wayTo(places, from, to)
  const step = at(places, from).height + gapOf(places)
  if (index > from && index <= to) return -step
  return index < from && index >= to ? step : 0
}

export function placeShift(places: readonly Place[], place: number, from: number, to: number): number {
  const inside = places.map((_, index) => index)
  const standing = moved(inside, from, to)[place]
  return standing === undefined ? 0 : at(places, standing).top + shiftOf(places, standing, from, to) - at(places, place).top
}

export function within(places: readonly Place[], from: number, offset: number): number {
  return Math.min(wayTo(places, from, places.length - 1), Math.max(wayTo(places, from, 0), offset))
}

// ── Order ─────────────────────────────────────────────────────────────────────

export function moved<T>(items: readonly T[], from: number, to: number): T[] {
  const rest = items.filter((_, index) => index !== from)
  return [...rest.slice(0, to), ...items.slice(from, from + 1), ...rest.slice(to)]
}

export function jumped(before: readonly string[], after: readonly string[]): string[] {
  const places = new Map(before.map((id, index) => [id, index]))
  const rows = after.flatMap((id) => {
    const place = places.get(id)
    return place === undefined ? [] : [{ id, place }]
  })
  const lengths: number[] = []
  const previous: number[] = []
  rows.forEach(({ place }, index) => {
    const earlier = rows.slice(0, index).reduce((best, other, at) => (other.place < place && (lengths[at] ?? 0) > (lengths[best] ?? 0) ? at : best), -1)
    lengths.push((lengths[earlier] ?? 0) + 1)
    previous.push(earlier)
  })
  const kept = new Set<number>()
  for (let index = lengths.indexOf(Math.max(...lengths)); index >= 0; index = previous[index] ?? -1) kept.add(index)
  return rows.filter((_, index) => !kept.has(index)).map(({ id }) => id)
}

// ── Scrolling ─────────────────────────────────────────────────────────────────

export function reachOf(view: Span, list: Span, scrolled: number, farthest: number): Reach {
  return {
    from: Math.max(0, scrolled + Math.min(0, list.top - view.top - EDGE)),
    to: Math.min(farthest, scrolled + Math.max(0, list.bottom - view.bottom + EDGE)),
  }
}

export function pulledTo(position: number, step: number, { from, to }: Reach): number {
  return step < 0 ? Math.max(Math.min(position, from), position + step) : Math.min(Math.max(position, to), position + step)
}

export function pullAt(pointer: number, top: number, bottom: number): number {
  const edge = Math.min(EDGE, (bottom - top) / 2)
  if (edge <= 0) return 0
  if (pointer < top + edge) return -Math.min(1, (top + edge - pointer) / edge)
  return pointer > bottom - edge ? Math.min(1, (pointer - bottom + edge) / edge) : 0
}
