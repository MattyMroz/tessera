import type { Page } from '@playwright/test'
import type { Point } from './picture'

export type Target = {
  readonly index: number
  readonly name: string
  readonly kind: string
  readonly isLink: boolean
  readonly isInText: boolean
  readonly isSlider: boolean
  readonly isTyped: boolean
  readonly width: number
  readonly height: number
  readonly cursor: string
  readonly center: Point
  readonly edges: readonly (Point & { readonly side: string })[]
}

type Watch = Window & {
  ownerOf?: (element: Element | null) => Element | null
  hits?: (number | undefined)[]
}

export const TARGETS = [
  'a[href]',
  'button',
  "input:not([aria-hidden='true'])",
  'textarea',
  ...['button', 'radio', 'checkbox', 'switch', 'tab', 'option', 'menuitem', 'menuitemcheckbox', 'menuitemradio', 'slider'].map((role) => `[role='${role}']`),
].join(', ')
const LISTS = "[data-part='tiles'], [data-part='rows'], [data-part='rowgroup']"

export async function watchTargets(page: Page): Promise<void> {
  await page.evaluate((targets) => {
    const watch: Watch = window
    const ownerOf = (element: Element | null): Element | null => {
      const own = element?.closest(targets) ?? element?.closest("label, [data-block='bar']")?.querySelector(targets)
      return own ?? element?.closest("[data-block='box'], [data-block='text']")?.querySelector("[data-slot='input']") ?? null
    }
    const hits: (number | undefined)[] = []
    Object.assign(watch, { ownerOf, hits })
    const answer = (event: Event): void => {
      if (!(event.target instanceof Element)) return
      const owner = ownerOf(event.target)
      hits.push(owner ? [...document.querySelectorAll(targets)].indexOf(owner) : undefined)
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    const keepClosed = (event: Event): void => {
      if (event.target instanceof Element && event.target.closest('[aria-haspopup]:not(input)')) event.stopImmediatePropagation()
    }
    addEventListener('click', answer, { capture: true })
    for (const kind of ['pointerdown', 'mousedown']) addEventListener(kind, keepClosed, { capture: true })
  }, TARGETS)
}

export async function findGaps(page: Page): Promise<string[]> {
  return page.locator(LISTS).evaluateAll(listGaps, TARGETS)
}

export async function readTargets(page: Page): Promise<Target[]> {
  const targets = await page.locator(TARGETS).evaluateAll(measureTargets)
  return targets.filter(({ width }) => width > 0)
}

export async function readHits(page: Page): Promise<(number | undefined)[]> {
  return page.evaluate(() => {
    const watch: Watch = window
    return watch.hits?.splice(0) ?? []
  })
}

export async function readFocused(page: Page): Promise<number> {
  return page.evaluate((targets) => [...document.querySelectorAll(targets)].findIndex((target) => target === document.activeElement), TARGETS)
}

function listGaps(lists: readonly Element[], targets: string): string[] {
  const nameOf = (thing: Element | undefined): string => `"${thing?.getAttribute('aria-label') ?? thing?.textContent?.trim().slice(0, 20)}"`
  const placedBefore = (thing: Element): Element | null => {
    const before = thing.previousElementSibling
    return before && ['absolute', 'fixed'].includes(getComputedStyle(before).position) ? placedBefore(before) : before
  }
  return lists.flatMap((list) => {
    const things = [...list.children].filter((thing) => thing.matches(targets) && thing.checkVisibility())
    return things.slice(1).flatMap((thing, index) => {
      const [before, after] = [(things[index] ?? thing).getBoundingClientRect(), thing.getBoundingClientRect()]
      const isBeside = after.left >= before.right
      const [across, down] = isBeside ? [(before.right + after.left) / 2, (after.top + after.bottom) / 2] : [(after.left + after.right) / 2, (before.bottom + after.top) / 2]
      const isApart = isBeside ? after.left > before.right : after.top > before.bottom
      return isApart && placedBefore(thing) === things[index] && !document.elementFromPoint(across, down)?.closest(targets)
        ? [`nothing answers between ${nameOf(things[index])} and ${nameOf(thing)}`]
        : []
    })
  })
}

function measureTargets(targets: readonly Element[]): Target[] {
  const FARTHEST = 40
  const STEP = 0.5
  const watch: Watch = window
  const layer = [...document.querySelectorAll("[data-block='layer']")].at(-1)
  const ownerAt = (x: number, y: number): Element | null => watch.ownerOf?.(document.elementFromPoint(x, y)) ?? null
  const reach = (target: Element, [x, y]: readonly [number, number], [right, down]: readonly [number, number]): number => {
    let steps = 0
    while (steps * STEP < FARTHEST && ownerAt(x + right * (steps + 1) * STEP, y + down * (steps + 1) * STEP) === target) steps += 1
    return steps * STEP
  }
  return targets.map((target, index) => {
    const isTyped = target.matches('input, textarea')
    const box = target.closest(isTyped ? "[data-block='box'], [data-block='text']" : "label, [data-block='bar']") ?? target
    const { left, right, top, bottom } = box.getClientRects()[0] ?? new DOMRect()
    const center = [(left + right) / 2, (top + bottom) / 2] as const
    const isUnder = layer !== undefined && !layer.contains(target)
    const isOff = isUnder || target.matches(":disabled, [aria-disabled='true'], [data-disabled]") || ownerAt(...center) !== target
    const across = isOff ? 0 : reach(target, center, [-1, 0]) + reach(target, center, [1, 0])
    const along = isOff ? 0 : reach(target, center, [0, -1]) + reach(target, center, [0, 1])
    const words = target.getAttribute('aria-label') ?? target.textContent?.trim().slice(0, 30)
    const example = (target.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    const place = target.parentElement?.closest("[data-block='track'], [data-block='box'], [data-block='surface']")?.getAttribute('data-block')
    const read = (attribute: string): string => box.getAttribute(attribute) ?? ''
    const below = document.elementFromPoint(...center)
    return {
      index,
      name: `"${words}" in ${example}`,
      kind: [target.localName, read('data-look'), read('data-tone'), read('data-square') === '' && box.hasAttribute('data-square') ? 'square' : '', place].join(' '),
      isLink: target.matches("a[data-block='text']"),
      isInText: target.matches("[data-block='text'], [data-block='text'] > [data-slot='input']"),
      isSlider: target.matches("[role='slider']"),
      isTyped,
      width: across,
      height: along,
      cursor: below ? getComputedStyle(below).cursor : '',
      center: { x: center[0], y: center[1] },
      edges: [
        { side: 'left', x: left + 1, y: center[1] },
        { side: 'right', x: right - 1, y: center[1] },
        { side: 'top', x: center[0], y: top + 1 },
        { side: 'bottom', x: center[0], y: bottom - 1 },
      ],
    }
  })
}
