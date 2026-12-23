import { measureCorners, type Circle, type CornerPair } from './measure-corners'
import { measureGaps, type Gap } from './measure-gaps'
import { isControl, measureHeights, type Height } from './measure-heights'
import { isSame, type Area, type Thing } from './thing'

export type ContentLine = {
  readonly x: number
  readonly edge: number
  readonly top: number
  readonly bottom: number
}

export type Drawing = {
  readonly lines: readonly ContentLine[]
  readonly heights: readonly Height[]
  readonly gaps: readonly Gap[]
  readonly circles: readonly Circle[]
}

type Parts = Omit<Drawing, 'circles'> & { readonly pairs: readonly CornerPair[] }

export function measure(scene: Thing): Drawing {
  const { lines, heights, gaps, pairs } = measureThing(scene, undefined)
  return { lines, heights, gaps, circles: listCircles(pairs) }
}

function measureThing(thing: Thing, outer: Area | undefined): Parts {
  const control = outer ?? (isControl(thing) ? thing.area : undefined)
  const inner = thing.inside.map((child) => measureThing(child, control))
  return {
    lines: [...measureContent(thing), ...inner.flatMap(({ lines }) => lines)],
    heights: [...measureHeights(thing, control), ...inner.flatMap(({ heights }) => heights)],
    gaps: [...measureGaps(thing, control), ...inner.flatMap(({ gaps }) => gaps)],
    pairs: [...measureCorners(thing), ...inner.flatMap(({ pairs }) => pairs)],
  }
}

function measureContent({ kind, area, sizes }: Thing): readonly ContentLine[] {
  if (kind !== 'surface') return []
  const { left, right, top, bottom } = area
  return [
    { x: left + sizes.pad, edge: left, top, bottom },
    { x: right - sizes.pad, edge: right, top, bottom },
  ]
}

function listCircles(pairs: readonly CornerPair[]): readonly Circle[] {
  const circles: Circle[] = []
  for (const circle of pairs.flatMap(({ outer, inner }) => [outer, inner])) {
    if (!circles.some(({ x, y, radius }) => isSame(x, circle.x) && isSame(y, circle.y) && isSame(radius, circle.radius))) circles.push(circle)
  }
  return circles
}
