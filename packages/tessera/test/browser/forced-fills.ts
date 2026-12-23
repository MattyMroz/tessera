import type { Page } from '@playwright/test'
import { ratioOf } from './contrast'
import { round } from './findings'
import { pixelAt, SIDES } from './focus-rings'
import { colorAt, type Box, type Picture } from './picture'

type Fill = { readonly name: string; readonly box: Box }

const PLACES_ALONG = [0.5, 0.3, 0.7]
const AROUND_THE_EDGE = [-2, -1, 0, 1]
const FILLS = "[data-block]:not([data-block='layer'], [data-highlighted] > *), [data-part]:not([data-pile]:not(:last-child) > *)"

export async function readFills(page: Page): Promise<Fill[]> {
  return page.locator(FILLS).evaluateAll(listFills)
}

export function judgeFills(fills: readonly Fill[], picture: Picture, least: number): string[] {
  return fills.flatMap(({ name, box }) => {
    const ratioAt = (side: (typeof SIDES)[number], along: number): number => {
      const points = AROUND_THE_EDGE.map((depth) => pixelAt(box, { side, depth, along }, 1))
      if (points.some(({ x, y }) => x < 0 || y < 0 || x >= picture.width || y >= picture.height)) return Infinity
      const colors = points.map(({ x, y }) => colorAt(picture, x, y))
      return Math.max(...colors.slice(1).map((color, index) => ratioOf(color, colors[index] ?? color)))
    }
    const weakest = Math.min(...SIDES.map((side) => Math.max(...PLACES_ALONG.map((along) => ratioAt(side, along)))))
    return weakest < least ? [`${name} ends without an edge that can be seen, ${round(weakest)} : 1`] : []
  })
}

function listFills(things: readonly Element[]): Fill[] {
  const CLEAR = /, 0\)$|\/ 0\)$/
  const OFF = ":disabled, [aria-disabled='true'], [data-disabled]"
  const popups = [...document.querySelectorAll("[data-block='layer'] [data-block='surface']")].filter((popup) => popup.checkVisibility())
  const boxOf = (thing: Element): DOMRect => {
    let { left, right, top, bottom } = thing.getBoundingClientRect()
    for (let around = thing.parentElement; around && around !== document.body; around = around.parentElement) {
      if (getComputedStyle(around).overflowX === 'visible') continue
      const box = around.getBoundingClientRect()
      ;[left, right, top, bottom] = [Math.max(left, box.left), Math.min(right, box.right), Math.max(top, box.top), Math.min(bottom, box.bottom)]
    }
    return new DOMRect(left, top, Math.max(0, right - left), Math.max(0, bottom - top))
  }
  return things.flatMap((thing) => {
    const own = thing.closest('[data-block]')
    const isShown = thing.checkVisibility({ opacityProperty: true, visibilityProperty: true })
    if (!own || !isShown || thing.closest(OFF) || CLEAR.test(getComputedStyle(thing).backgroundColor) || thing.querySelector('img')) return []
    const box = boxOf(thing)
    const tiles = thing.matches("[data-part='dot']") ? own.querySelectorAll("[data-part='tile']") : []
    const covers = [...tiles, ...popups.filter((popup) => thing.compareDocumentPosition(popup) === Node.DOCUMENT_POSITION_FOLLOWING)].map(boxOf)
    const isCovered = covers.some(({ left, right, top, bottom }) => left < box.right && right > box.left && top < box.bottom && bottom > box.top)
    if (isCovered || box.width < 1 || box.height < 1) return []
    const part = thing === own ? '' : ` ${thing.getAttribute('data-part')}`
    const words = own.closest('[aria-label]')?.getAttribute('aria-label') ?? own.textContent?.trim().slice(0, 30)
    const example = (own.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    return [{ name: `the ${own.getAttribute('data-block')}${part} "${words}" in ${example}`, box: { x: box.x, y: box.y, width: box.width, height: box.height } }]
  })
}
