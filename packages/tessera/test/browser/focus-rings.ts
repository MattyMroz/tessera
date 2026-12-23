import type { Page } from '@playwright/test'
import { ratioOf } from './contrast'
import { round } from './findings'
import { colorAt, takePicture, type Box, type Picture, type Point } from './picture'
import type { Color } from './pillar-values'

type Ring = keyof typeof LINES

export type Stop = {
  readonly index: number
  readonly name: string
  readonly ring: Ring
  readonly outline: string
  readonly shadow: string
  readonly wantedShadow: string
  readonly isBroken: boolean
  readonly box: Box
}

type Line = { readonly depth: number; readonly beside: number; readonly isOnGround: boolean }

type Place = { readonly side: (typeof SIDES)[number]; readonly depth: number; readonly along: number }

type Reachable = { readonly index: number; readonly name: string; readonly isLink: boolean }

const ROOM = 8
const HARDLY_SEEN = 2
const PLACES_ALONG = [0.5, 0.35, 0.65, 0.2, 0.8]
const LINES = {
  around: [{ depth: -3, beside: -3, isOnGround: true }],
  inside: [{ depth: 1, beside: 3, isOnGround: false }],
  edge: [
    { depth: 0.25, beside: 1, isOnGround: false },
    { depth: 0.25, beside: -5, isOnGround: true },
  ],
} as const satisfies Readonly<Record<string, readonly Line[]>>
const STOPS = ['a[href]', 'button', 'input', 'textarea', '[tabindex]'].map((stop) => `${stop}:not([aria-hidden='true'], [data-base-ui-focus-guard])`).join(', ')
const OPEN_ROWS = "[role^='menuitem'], [role='option']"
const [EDGE, GLOW] = ['inset 0 0 0 var(--ts-focus-edge)', '0 0 0 var(--ts-focus-glow)']

export const SIDES = ['left', 'top', 'right', 'bottom'] as const

export const SHADOWS = {
  calm: `${EDGE} var(--ts-focus-edge-color), ${GLOW} var(--ts-focus-glow-color)`,
  invalid: `${EDGE} var(--ts-color-danger), ${GLOW} var(--ts-state-danger-1)`,
} as const

export async function listStops(page: Page): Promise<Reachable[]> {
  return page.locator(STOPS).evaluateAll((stops, rows) => {
    const hasList = document.querySelector(rows) !== null
    return stops.flatMap((stop, index) => {
      const isReached = stop instanceof HTMLElement && (hasList ? stop.matches(rows) : stop.tabIndex >= 0)
      if (!isReached || stop.matches(":disabled, [aria-disabled='true']") || !stop.checkVisibility()) return []
      const { left, right, top, bottom } = stop.getClientRects()[0] ?? new DOMRect()
      const above = document.elementFromPoint((left + right) / 2, (top + bottom) / 2)
      const isCovered = !stop.contains(above) && above?.closest('label')?.contains(stop) !== true
      return isCovered ? [] : [{ index, name: `"${stop.getAttribute('aria-label') ?? stop.textContent?.trim().slice(0, 30)}"`, isLink: stop.matches('a') }]
    })
  }, OPEN_ROWS)
}

export async function readStop(page: Page): Promise<Stop | undefined> {
  return page.evaluate(describeFocused, { stops: STOPS, shadows: SHADOWS })
}

export async function judgeSides(page: Page, before: Picture, { name, box, ring, isBroken }: Stop, least: number): Promise<string[]> {
  const scale = await page.evaluate(() => devicePixelRatio)
  const clip = { x: Math.floor(box.x) - ROOM, y: Math.floor(box.y) - ROOM, width: Math.ceil(box.width) + 2 * ROOM, height: Math.ceil(box.height) + 2 * ROOM }
  const after = await takePicture(page, clip)
  const calmAt = ({ x, y }: Point): Color => colorAt(before, x, y)
  const shownAt = ({ x, y }: Point): Color => colorAt(after, x - clip.x * scale, y - clip.y * scale)
  const ratioOfLine = (side: Place['side'], { depth, beside, isOnGround }: Line): number => {
    const ratioAt = (along: number): number => ratioOf(shownAt(pixelAt(box, { side, depth, along }, scale)), (isOnGround ? calmAt : shownAt)(pixelAt(box, { side, depth: beside, along }, scale)))
    return Math.max(...PLACES_ALONG.map(ratioAt))
  }
  const sides = (isBroken ? SIDES.slice(0, 2) : SIDES).map((side) => ({ side, ratio: Math.min(...LINES[ring].map((line) => ratioOfLine(side, line))) }))
  const hidden = sides.filter(({ ratio }) => ratio < HARDLY_SEEN).map(({ side }) => side)
  const best = Math.max(...sides.map(({ ratio }) => ratio))
  return [
    ...(hidden.length > 0 ? [`the ring of ${name} cannot be seen on its ${hidden.join(', ')}`] : []),
    ...(best >= least ? [] : [`the ring of ${name} has the contrast ${round(best)} : 1, less than ${least} : 1`]),
  ]
}

export function pixelAt({ x, y, width, height }: Box, { side, depth, along }: Place, scale: number): Point {
  const [left, top, right, bottom] = [x, y, x + width, y + height].map((edge) => Math.round(edge * scale))
  if (left === undefined || top === undefined || right === undefined || bottom === undefined) throw new Error('A box has four edges')
  const inside = Math.floor(depth * scale)
  const [across, down] = [Math.floor(left + (right - left) * along), Math.floor(top + (bottom - top) * along)]
  if (side === 'left') return { x: left + inside, y: down }
  if (side === 'right') return { x: right - 1 - inside, y: down }
  return { x: across, y: side === 'top' ? top + inside : bottom - 1 - inside }
}

function describeFocused({ stops, shadows }: { readonly stops: string; readonly shadows: typeof SHADOWS }): Stop | undefined {
  const thing = document.activeElement
  if (!(thing instanceof HTMLElement) || thing === document.body) return undefined
  const isField = thing.matches("[data-slot='input'], [role='combobox']")
  const edge = isField ? (thing.parentElement?.querySelector(":scope > [data-ring='edge']") ?? thing.querySelector("[data-ring='edge']")) : null
  const isFull = thing.matches("[data-look='solid']")
  const isGrip = !thing.hasAttribute('data-block') && thing.closest("[data-block='bar']") !== null
  const isInside = isGrip || (!isFull && thing.closest("[data-block='track'], [data-block='row'], [role='listbox'], [role='menu']") !== null)
  const { outlineStyle, outlineWidth, outlineOffset } = getComputedStyle((isInside ? thing.querySelector(":scope > [data-block='cell']") : null) ?? thing)
  const rects = (edge ?? thing).getClientRects()
  const { x, y, width, height } = rects[0] ?? new DOMRect()
  const probe = thing.ownerDocument.createElement('i')
  probe.style.setProperty('box-shadow', thing.closest('[data-invalid]') ? shadows.invalid : shadows.calm)
  const wantedShadow = (thing.parentElement ?? document.body).appendChild(probe) && getComputedStyle(probe).boxShadow
  probe.remove()
  const example = (thing.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
  return {
    index: [...document.querySelectorAll(stops)].indexOf(thing),
    name: `"${thing.getAttribute('aria-label') ?? thing.textContent?.trim().slice(0, 30)}" in ${example}`,
    ring: isField ? 'edge' : isInside ? 'inside' : 'around',
    outline: outlineStyle === 'none' ? '' : `${outlineWidth} at ${outlineOffset}`,
    shadow: edge ? getComputedStyle(edge).boxShadow : 'none',
    wantedShadow,
    isBroken: rects.length > 1,
    box: { x, y, width, height },
  }
}
