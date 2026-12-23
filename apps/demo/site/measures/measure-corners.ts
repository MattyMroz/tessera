import { isSame, type Area, type Corners, type Thing } from './thing'

export type Circle = {
  readonly x: number
  readonly y: number
  readonly radius: number
}

export type CornerPair = {
  readonly outer: Circle
  readonly inner: Circle
}

type Corner = keyof Corners

const CORNERS: readonly Corner[] = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft']
const SHARP = 0.5

export function measureCorners(outer: Thing): readonly CornerPair[] {
  return isRounded(outer) ? findRounded(outer).flatMap((inner) => CORNERS.flatMap((corner) => pairCorners(corner, outer, inner))) : []
}

function isRounded({ corners }: Thing): boolean {
  return CORNERS.some((corner) => corners[corner] >= SHARP)
}

function findRounded(outer: Thing): readonly Thing[] {
  return outer.inside.flatMap((thing) => (isRounded(thing) ? [thing] : findRounded(thing)))
}

function pairCorners(corner: Corner, outer: Thing, inner: Thing): readonly CornerPair[] {
  const pair = { outer: circleAt(corner, outer), inner: circleAt(corner, inner) }
  const { radius } = pair.outer
  const [far, near] = [pointAt(corner, outer.area), pointAt(corner, inner.area)]
  const isInCorner = Math.abs(near.x - far.x) < radius && Math.abs(near.y - far.y) < radius
  return isInCorner && pair.inner.radius >= SHARP && !isSameCircle(pair.outer, pair.inner) ? [pair] : []
}

export function isSameCircle(first: Circle, second: Circle): boolean {
  return isSame(first.x, second.x) && isSame(first.y, second.y) && isSame(first.radius, second.radius)
}

function pointAt(corner: Corner, { left, top, right, bottom }: Area): { readonly x: number; readonly y: number } {
  return { x: corner.endsWith('Left') ? left : right, y: corner.startsWith('top') ? top : bottom }
}

function circleAt(corner: Corner, { area, corners }: Thing): Circle {
  const { x, y } = pointAt(corner, area)
  const radius = corners[corner]
  return { x: corner.endsWith('Left') ? x + radius : x - radius, y: corner.startsWith('top') ? y + radius : y - radius, radius }
}
