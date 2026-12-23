import { isRightToLeft } from '../direction'
import { readPillar } from '../pillar'
import { cutTo, isSeen, joinLines, type Box, type Shape } from './outline'

const WORDS = "[data-block='text']:not([data-spoken]), [data-block='cell'] > :is([data-slot='label'], [data-slot='description'], [data-slot='end'])"
const RAIL = "[data-block='bar'][data-look='rail']"
const SIGNS = "[data-block='mark'], [data-block='bar'], [data-block='cell'] > :is([data-slot='icon'], [data-slot='iconEnd'])"
const PLATES = "[data-block='box']:not([data-look='ghost'], [data-look='bare']), [data-block='track'], [data-block='media']:not([data-shape='none'])"
const THINGS = [WORDS, SIGNS, PLATES].join(', ')
const BODY = ":scope > :is([data-block='cell'], [data-block='mark'], [data-part='window'], [data-part='frame'])"
const SCROLLER = '[data-fade]'
const LAST_LINE = 2 / 3
const ROUND = 'round'

export function readShapes(region: Element): readonly Shape[] {
  const things = [...region.querySelectorAll(THINGS)].filter((thing) => !isInside(region, thing.parentElement?.closest(THINGS)))
  return things.flatMap((thing) => {
    const shapes = thing.matches(WORDS) ? readWords(thing) : [readBody(thing)]
    const scroller = thing.parentElement?.closest(SCROLLER)
    const window = isInside(region, scroller) ? scroller?.getBoundingClientRect() : undefined
    return shapes.map((shape) => (window ? { ...shape, ...cutTo(shape, window) } : shape)).filter(isSeen)
  })
}

function isInside(region: Element, around: Element | null | undefined): boolean {
  return around !== null && around !== undefined && region.contains(around)
}

function readWords(words: Element): readonly Shape[] {
  const { fontSize, lineHeight } = getComputedStyle(words)
  const pixel = readPillar(words, '--ts-size-pixel')
  const snap = (length: number): number => Math.round(length / pixel) * pixel
  const height = snap(Number.parseFloat(fontSize) * readPillar(words, '--ts-type-cap'))
  const corner = height * readPillar(words, '--ts-shape-part')
  const frame = toBox(words.getBoundingClientRect())
  const pieces = words.textContent === '' ? ruleLines(words, frame, Number.parseFloat(lineHeight)) : readPieces(words)
  return joinLines(pieces).flatMap((line) => {
    const middle = (line.top + line.bottom) / 2
    if (middle < frame.top || middle > frame.bottom) return []
    const top = frame.top + snap(middle - height / 2 - frame.top)
    return [{ left: Math.max(line.left, frame.left), right: Math.min(line.right, frame.right), top, bottom: top + height, corner }]
  })
}

function readPieces(words: Element): readonly Box[] {
  const range = words.ownerDocument.createRange()
  range.selectNodeContents(words)
  return [...range.getClientRects()].map(toBox).filter(isSeen)
}

function ruleLines(words: Element, { left, right, top }: Box, height: number): readonly Box[] {
  const count = Number(words.getAttribute('data-lines') ?? 1)
  const isMirrored = isRightToLeft(words)
  return Array.from({ length: count }, (_, index) => {
    const isShort = index > 0 && index === count - 1
    const width = (right - left) * (isShort ? LAST_LINE : 1)
    const [start, end] = isMirrored ? [right - width, right] : [left, left + width]
    return { left: start, right: end, top: top + index * height, bottom: top + (index + 1) * height }
  })
}

function readBody(thing: Element): Shape {
  const body = (thing.matches(RAIL) ? undefined : thing.querySelector(BODY)) ?? thing
  const box = toBox(body.getBoundingClientRect())
  if (body.matches(RAIL)) return { ...box, corner: box.bottom - box.top }
  const style = getComputedStyle(body)
  const given = Number.parseFloat(style.borderTopLeftRadius)
  if (given === 0 && thing.matches(SIGNS)) return { ...box, corner: (box.bottom - box.top) * readPillar(body, '--ts-shape-part') }
  const isBent = !['', ROUND].includes(style.getPropertyValue('corner-top-left-shape'))
  return { ...box, corner: isBent ? given / readPillar(body, '--ts-shape-curve') : given }
}

function toBox({ left, right, top, bottom }: DOMRect): Box {
  return { left, right, top, bottom }
}
