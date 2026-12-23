import { isControl } from './measure-heights'
import { NO_CORNERS, readCorners } from './read-corners'
import type { SizeReader } from './read-sizes'
import { isSame, type Area, type Sizes, type Thing } from './thing'

type Place = {
  readonly sizes: Sizes
  readonly visible: Area
  readonly isPushed: boolean
}

type Reader = {
  readonly origin: DOMRect
  readonly readSizes: SizeReader
}

const UNSEEN = 'svg, [data-block="pill"], [data-spoken]'
const OWN_SIZES = '[data-size], [data-corners]'
const MAIN_SLOT = '[data-slot="label"], [data-slot="input"]'
const CELL = '[data-block="cell"]'
const EVERYWHERE: Area = { left: -Infinity, top: -Infinity, right: Infinity, bottom: Infinity }

export function readScene(example: Element, canvas: SVGSVGElement, readSizes: SizeReader): Thing {
  const reader = { origin: canvas.getBoundingClientRect(), readSizes }
  const sizes = readSizes(example)
  return {
    kind: 'frame',
    area: placeArea(example.getBoundingClientRect(), reader),
    corners: NO_CORNERS,
    sizes,
    gap: undefined,
    isFloating: false,
    isPushed: false,
    isTall: false,
    inside: readInside(example, { sizes, visible: EVERYWHERE, isPushed: false }, reader),
  }
}

function readInside(element: Element, place: Place, reader: Reader): readonly Thing[] {
  const isSpread = getComputedStyle(element).justifyContent.startsWith('space-')
  const children = [...element.children]
  const main = children.findIndex((child) => child.matches(MAIN_SLOT))
  return children.flatMap((child, index) => {
    const isPushed = place.isPushed || isSpread || (main >= 0 && index > main)
    return child.matches(UNSEEN) ? [] : readElement(child, { ...place, isPushed }, reader)
  })
}

function readElement(element: Element, place: Place, reader: Reader): readonly Thing[] {
  const style = getComputedStyle(element)
  if (style.display === 'none' || style.visibility === 'hidden') return []
  const sizes = element.matches(OWN_SIZES) ? reader.readSizes(element) : place.sizes
  if (style.display === 'contents' || element.matches(CELL)) return readInside(element, { ...place, sizes }, reader)
  const rect = element.getBoundingClientRect()
  const area = placeArea(rect, reader)
  const visible = shareArea(area, place.visible)
  const kind = nameKind(element)
  if (visible.left > visible.right || visible.top > visible.bottom || (isControl({ kind }) && !isWhole(area, visible))) return []
  const isClipping = style.overflowX !== 'visible' || style.overflowY !== 'visible'
  const inside = readInside(element, { sizes, visible: isClipping ? visible : place.visible, isPushed: false }, reader)
  const isFloating = style.position === 'absolute' || style.position === 'fixed'
  const { isPushed } = place
  if (rect.width === 0 || rect.height === 0 || (kind === 'plain' && inside.length < 2)) {
    return inside.map((thing) => ({ ...thing, isPushed, isFloating: isFloating || thing.isFloating }))
  }
  const corners = readCorners(element.querySelector(`:scope > ${CELL}`) ?? element, rect)
  const isTall = (element.getAttribute('data-lines') ?? 'one') !== 'one'
  return [{ kind, area: visible, corners, sizes, gap: element.getAttribute('data-gap') ?? undefined, isFloating, isPushed, isTall, inside }]
}

function nameKind(element: Element): string {
  const slot = element.getAttribute('data-slot')
  return element.getAttribute('data-block') ?? (slot === null ? 'plain' : `${slot} slot`)
}

function placeArea({ left, top, right, bottom }: DOMRect, { origin }: Reader): Area {
  return { left: left - origin.left, top: top - origin.top, right: right - origin.left, bottom: bottom - origin.top }
}

function shareArea(first: Area, second: Area): Area {
  return {
    left: Math.max(first.left, second.left),
    top: Math.max(first.top, second.top),
    right: Math.min(first.right, second.right),
    bottom: Math.min(first.bottom, second.bottom),
  }
}

function isWhole(area: Area, visible: Area): boolean {
  return isSame(area.left, visible.left) && isSame(area.top, visible.top) && isSame(area.right, visible.right) && isSame(area.bottom, visible.bottom)
}
