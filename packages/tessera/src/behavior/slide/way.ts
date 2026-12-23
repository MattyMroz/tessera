import { fromShare, moveBySteps, toShare, type Range } from '../range'

export type Stroke = Pick<KeyboardEvent, 'key' | 'shiftKey' | 'altKey' | 'ctrlKey' | 'metaKey'>

export type Way = { readonly start: number; readonly travel: number; readonly reach: number; readonly lines: readonly number[]; readonly isMirrored: boolean }

const LONGEST_PULL = 15
const MANY_STEPS = 10

export function placeOfLine(way: Way, grip: number, share: number): number {
  return way.start + signOf(way) * ((way.lines[grip] ?? 0) + share * way.travel)
}

export function shareUnder(way: Way, grip: number, x: number): number {
  return (signOf(way) * (x - way.start) - (way.lines[grip] ?? 0)) / way.travel
}

export function findGrip(way: Way, shares: readonly number[], x: number): number {
  const distances = shares.map((share, grip) => Math.abs(x - placeOfLine(way, grip, share)))
  return distances.indexOf(Math.min(...distances))
}

export function holdShare(share: number, shares: readonly number[], grip: number): number {
  return Math.min(shares[grip + 1] ?? 1, Math.max(shares[grip - 1] ?? 0, share))
}

export function moveGrip(values: readonly number[], grip: number, value: number): readonly number[] {
  const [low, high] = [values[grip - 1] ?? Number.NEGATIVE_INFINITY, values[grip + 1] ?? Number.POSITIVE_INFINITY]
  const held = Math.min(high, Math.max(low, value))
  return values.map((kept, index) => (index === grip ? held : kept))
}

export function stepBehind(share: number, last: number, range: Range): number {
  const nearest = fromShare(share, range)
  const reached = toShare(nearest, range)
  if (nearest > last && reached > share) return Math.max(last, moveBySteps(nearest, -1, range))
  if (nearest < last && reached < share) return Math.min(last, moveBySteps(nearest, 1, range))
  return nearest
}

export function pullBeyond(distance: number, limit: number): number {
  const part = Math.min(1, distance / (limit * LONGEST_PULL))
  return limit * (1 - (1 - part) ** 2)
}

export function valueByKey(stroke: Stroke, isMirrored: boolean, value: number, range: Range): number | undefined {
  const { key, shiftKey, altKey, ctrlKey, metaKey } = stroke
  if (altKey || ctrlKey || metaKey) return undefined
  const step = shiftKey ? MANY_STEPS : 1
  if (key === 'ArrowUp' || key === (isMirrored ? 'ArrowLeft' : 'ArrowRight')) return moveBySteps(value, step, range)
  if (key === 'ArrowDown' || key === (isMirrored ? 'ArrowRight' : 'ArrowLeft')) return moveBySteps(value, -step, range)
  if (key === 'PageUp') return moveBySteps(value, MANY_STEPS, range)
  if (key === 'PageDown') return moveBySteps(value, -MANY_STEPS, range)
  if (key === 'Home') return fromShare(0, range)
  return key === 'End' ? fromShare(1, range) : undefined
}

function signOf({ isMirrored }: Way): 1 | -1 {
  return isMirrored ? -1 : 1
}
