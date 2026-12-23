import { findInstances, HERE } from './marked'

export type Point = readonly [x: number, y: number]

const ACROSS = [0.5, 0.2, 0.8, 0.05, 0.95, 0.35, 0.65]
const ALONG = [0.5, 0.15, 0.85]
const PRESSED = '[data-press], button, a[href], input, textarea, [role]'

export function isShown(path: string): boolean {
  return listBoxes(path).length > 0
}

export function findPoints(path: string): Point[] {
  const boxes = listBoxes(path)
  const own = (point: Point): boolean => findAt(point)[0] === path
  const spread = boxes.flatMap(({ x, y, width, height }) => ALONG.flatMap((down) => ACROSS.map((across) => roundPoint(x + width * across, y + height * down))))
  const first = spread.find(own) ?? spread.find((point) => findAt(point).includes(path))
  const inside = [...document.querySelectorAll(PRESSED)].filter((node) => findInstances(node)[0] === path).map(readMiddle)
  return [first, ...inside.filter(own)].flatMap((point) => (point ? [point] : [])).filter(isApart)
}

function listBoxes(path: string): DOMRect[] {
  const boxes = HERE.get(path)?.fragment.getClientRects() ?? []
  return boxes.filter(({ width, height }) => Math.max(width, height) > 1 && Math.min(width, height) > 0)
}

function findAt([x, y]: Point): string[] {
  const node = document.elementFromPoint(x, y)
  return node ? findInstances(node) : []
}

function readMiddle(node: Element): Point {
  const { x, y, width, height } = node.getBoundingClientRect()
  return roundPoint(x + width / 2, y + height / 2)
}

function roundPoint(x: number, y: number): Point {
  return [Math.round(x), Math.round(y)]
}

function isApart([x, y]: Point, place: number, points: readonly Point[]): boolean {
  const thing = document.elementFromPoint(x, y)?.closest(PRESSED)
  return points.findIndex(([left, top]) => document.elementFromPoint(left, top)?.closest(PRESSED) === thing) === place
}
