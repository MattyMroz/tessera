import { restOn, sampleFlight, trim, type Box, type Flight } from './flight'
import { findPart } from './parts'
import { measurePlace } from './place'
import type { Drawing } from './rider'

export type Slices = { readonly pill: HTMLElement; readonly left: HTMLElement; readonly middle: HTMLElement; readonly right: HTMLElement }

export type Shift = { readonly offset: number; readonly left: number; readonly right: number; readonly down: number }

const BASE = '--_base'

export function createSlices(pill: HTMLElement, host: HTMLElement): Drawing {
  const slices = findSlices(pill)
  return { fly: (flight) => (flight.duration > 0 ? flySlices(host, slices, listShifts(flight), { duration: flight.duration, easing: 'linear' }, 0) : []) }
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

export function flySlices(host: HTMLElement, slices: Slices, shifts: readonly Shift[], timing: KeyframeAnimationOptions, overlap: number): readonly Animation[] {
  const { pill, left, middle, right } = slices
  const { hidden, span } = measureJoints(measurePlace(host, left), measurePlace(host, middle), measurePlace(host, right))
  const reach = (shift: Shift): number => Math.max(0, span + shift.right - shift.left + 2 * overlap)
  const narrowest = Math.max(1, Math.min(...shifts.map(reach)))
  pill.style.setProperty(BASE, `${narrowest + 2 * hidden}px`)
  const follow = (side: 'left' | 'right'): Keyframe[] => shifts.map((shift) => ({ offset: shift.offset, translate: `${trim(shift[side])}px ${trim(shift.down)}px` }))
  const stretch = shifts.map((shift) => {
    const scale = reach(shift) / narrowest
    return { offset: shift.offset, translate: `${trim(shift.left + hidden - overlap - hidden * scale)}px ${trim(shift.down)}px`, scale: `${scale} 1` }
  })
  return [left.animate(follow('left'), timing), right.animate(follow('right'), timing), middle.animate(stretch, timing)]
}

function measureJoints(left: Box, middle: Box, right: Box): { readonly hidden: number; readonly span: number } {
  const hidden = (left.x + left.width - middle.x) / 2
  return { hidden, span: right.x + hidden - (middle.x + hidden) }
}
