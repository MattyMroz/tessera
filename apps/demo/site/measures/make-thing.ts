import { NO_CORNERS } from './read-corners'
import type { Corners, Sizes, Thing } from './thing'

type Place = readonly [left: number, top: number, width: number, height: number]

const SIZES: Sizes = {
  heights: [
    { name: 'H', size: 32 },
    { name: 'inner', size: 24 },
    { name: 'bar', size: 40 },
  ],
  gaps: [
    { name: 'seam', size: 2 },
    { name: 'inset', size: 4 },
    { name: 'gap', size: 6 },
    { name: 'near', size: 8 },
    { name: 'stack', size: 16 },
    { name: 'section', size: 40 },
    { name: 'pad', size: 16 },
  ],
  pad: 16,
}

export function makeThing(kind: string, [left, top, width, height]: Place, more: Partial<Thing> = {}): Thing {
  return {
    kind,
    area: { left, top, right: left + width, bottom: top + height },
    corners: NO_CORNERS,
    sizes: SIZES,
    gap: undefined,
    isFloating: false,
    isPushed: false,
    isTall: false,
    inside: [],
    ...more,
  }
}

export function roundAll(radius: number): Corners {
  return { topLeft: radius, topRight: radius, bottomRight: radius, bottomLeft: radius }
}
