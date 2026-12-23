import { restOn, sampleFlight, trim, type Box, type Flight } from './flight'
import { findPart } from './parts'
import { measurePlace } from './place'
import type { Drawing } from './rider'

export type Slices = { readonly pill: HTMLElement; readonly left: HTMLElement; readonly middle: HTMLElement; readonly right: HTMLElement }

export type Shift = { readonly offset: number; readonly left: number; readonly right: number; readonly down: number }

const WIDEST = '--_widest'
const SPARE = 2

export function createSlices(pill: HTMLElement, host: HTMLElement): Drawing {
  const slices = findSlices(pill)
  return { fly: (flight) => flySlices(host, slices, listShifts(flight), { duration: flight.duration, easing: 'linear' }) }
}

export function findSlices(pill: HTMLElement): Slices {
  return { pill, left: findPart(pill, 'capLeft'), middle: findPart(pill, 'body'), right: findPart(pill, 'capRight') }
}

export function listShifts(flight: Flight): readonly Shift[] {
  const rest = restOn(flight.to)
  return sampleFlight(flight).map(({ offset, sides }) => ({
    offset,
    left: sides.left.at - rest.left.at,
    right: sides.right.at - rest.right.at,
    down: sides.top.at - rest.top.at,
  }))
}

export function flySlices(host: HTMLElement, { pill, left, middle, right }: Slices, shifts: readonly Shift[], timing: KeyframeAnimationOptions): readonly Animation[] {
  const span = measureSpan(measurePlace(host, left), measurePlace(host, middle), measurePlace(host, right))
  const widest = Math.max(1, ...shifts.map((shift) => span + shift.right - shift.left)) * SPARE
  pill.style.setProperty(WIDEST, `${widest}px`)
  const follow = (side: 'left' | 'right'): Keyframe[] => shifts.map((shift) => ({ offset: shift.offset, translate: `${trim(shift[side])}px ${trim(shift.down)}px` }))
  const stretch = shifts.map((shift) => ({ scale: `${Math.max(0, (span + shift.right - shift.left) / widest)} 1` }))
  return [
    left.animate(follow('left'), timing),
    right.animate(follow('right'), timing),
    middle.animate(
      follow('left').map((frame, index) => ({ ...frame, ...stretch[index] })),
      timing,
    ),
  ]
}

function measureSpan(left: Box, middle: Box, right: Box): number {
  const tuck = left.x + left.width - middle.x
  return right.x + tuck - middle.x
}
