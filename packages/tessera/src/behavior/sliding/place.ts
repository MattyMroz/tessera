import type { Box } from './flight'

export type Rect = Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>

export type Room = Pick<HTMLElement, 'offsetWidth' | 'offsetHeight' | 'clientLeft' | 'clientTop' | 'scrollLeft' | 'scrollTop'>

const ROUNDING = 1
const SMALLEST_MOVE = 0.5

export function measurePlace(host: HTMLElement, thing: Element): Box {
  return placeInHost(thing.getBoundingClientRect(), host.getBoundingClientRect(), host)
}

export function placeInHost(thing: Rect, outer: Rect, room: Room): Box {
  const across = readScale(outer.width, room.offsetWidth)
  const down = readScale(outer.height, room.offsetHeight)
  return {
    x: (thing.left - outer.left) / across - room.clientLeft + room.scrollLeft,
    y: (thing.top - outer.top) / down - room.clientTop + room.scrollTop,
    width: thing.width / across,
    height: thing.height / down,
  }
}

export function isDrawn({ width, height }: Box): boolean {
  return width > 0 && height > 0
}

export function hasMoved(before: Box, now: Box): boolean {
  return (['x', 'y', 'width', 'height'] as const).some((side) => Math.abs(before[side] - now[side]) >= SMALLEST_MOVE)
}

function readScale(seen: number, laidOut: number): number {
  return laidOut > 0 && Math.abs(seen - laidOut) >= ROUNDING ? seen / laidOut : 1
}
