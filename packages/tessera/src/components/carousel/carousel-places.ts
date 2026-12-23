export type Throw = { readonly from: number; readonly at: number; readonly reach: number }

const SAME_PLACE = 1

export function isSamePlace(one: number, other: number): boolean {
  return Math.abs(one - other) < SAME_PLACE
}

export function areSamePlaces(places: readonly number[], others: readonly number[]): boolean {
  return places.length === others.length && places.every((place, index) => isSamePlace(place, others[index] ?? 0))
}

export function clampPlaces(middles: readonly number[], end: number): readonly number[] {
  return middles.map((middle) => Math.min(Math.max(0, end), Math.max(0, middle)))
}

export function numberStops(places: readonly number[]): readonly number[] {
  let stop = 0
  return places.map((place, index) => {
    if (index > 0 && !isSamePlace(place, places[index - 1] ?? 0)) stop += 1
    return stop
  })
}

export function findThing(stops: readonly number[], stop: number): number {
  return stop === 0 ? 0 : stops.lastIndexOf(stop)
}

export function findNearest(places: readonly number[], at: number): number {
  const distances = places.map((place) => Math.abs(place - at))
  return distances.indexOf(Math.min(...distances))
}

export function chooseLanding(places: readonly number[], { from, at, reach }: Throw): number {
  const nearest = findNearest(places, at + reach)
  const start = places[from] ?? 0
  const isThrownOn = reach !== 0 && Math.sign(at - start) === Math.sign(reach)
  if (!isThrownOn || !isSamePlace(places[nearest] ?? 0, start)) return nearest
  const next = reach > 0 ? places.findIndex((place) => place - start >= SAME_PLACE) : places.findLastIndex((place) => start - place >= SAME_PLACE)
  return next < 0 ? nearest : next
}
