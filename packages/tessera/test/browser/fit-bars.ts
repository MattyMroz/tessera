import type { Page } from '@playwright/test'
import { compareLengths, type Finding } from './findings'

type Length = { readonly what: string; readonly given: number; readonly wanted: number }

type Bar = { readonly name: string; readonly lengths: readonly Length[] }

export async function readBars(page: Page): Promise<Bar[]> {
  return page.locator("[data-block='bar']").evaluateAll(measureBars)
}

export function judgeBar({ name, lengths }: Bar, where: string): Finding[] {
  return lengths.flatMap(({ what, given, wanted }) => compareLengths(`${what} of the bar ${name} is wrong`, given, wanted, where))
}

function measureBars(bars: readonly Element[]): Bar[] {
  const LOST_IN_WIDTH = 0.5
  const readerOf = (host: Element) => (style: string): number => {
    const probe = host.appendChild(document.createElement('i'))
    probe.style.cssText = `position: absolute; inline-size: var(${style})`
    const { width } = probe.getBoundingClientRect()
    probe.remove()
    return width
  }
  const measureTile = (bar: Element): Length[] => {
    const [window, frame, tile, line] = ['window', 'frame', 'tile', 'line'].map((part) => [...bar.querySelectorAll(`[data-part='${part}']`)].at(-1))
    if (!window || !frame || !tile || !line) return []
    const [read, readInside] = [readerOf(bar), readerOf(window)]
    const [well, shown, whole, mark] = [bar, frame, tile, line].map((part) => part.getBoundingClientRect())
    if (!well || !shown || !whole || !mark) return []
    const [left, right] = [Math.max(shown.left, whole.left), Math.min(shown.right, whole.right)]
    const isTurned = getComputedStyle(bar).direction !== getComputedStyle(document.documentElement).direction
    const [before, after] = isTurned ? [well.right - right, mark.left - left] : [left - well.left, right - mark.right]
    const isAlone = bar.querySelector("[data-slot='gripStart']") === null
    const square = readInside('--ts-place-size')
    return [
      { what: 'the height', given: well.height, wanted: read('--ts-own-size') },
      { what: 'the space over the tile', given: whole.top - well.top, wanted: read('--ts-fit-inset') },
      { what: 'the space under the tile', given: well.bottom - whole.bottom, wanted: read('--ts-fit-inset') },
      { what: 'the space before the tile', given: isAlone ? before : read('--ts-fit-inset'), wanted: read('--ts-fit-inset') },
      { what: 'the shortest tile', given: right - left > square - LOST_IN_WIDTH ? square : right - left, wanted: square },
      { what: 'the space between the line and the end of the tile', given: after, wanted: read('--ts-fit-near') },
      { what: 'the width of the line', given: mark.width, wanted: read('--ts-fit-seam') },
      { what: 'the height of the line', given: mark.height, wanted: read('--ts-size-icon') },
      { what: 'the middle of the line', given: (mark.top + mark.bottom) / 2, wanted: (well.top + well.bottom) / 2 },
    ]
  }
  return bars.map((bar) => {
    const words = bar.getAttribute('aria-label') ?? bar.closest('[aria-label]')?.getAttribute('aria-label')
    const example = (bar.closest('[data-demo]') ?? document.querySelector('[data-demo]'))?.getAttribute('data-demo')
    const isRail = bar.getAttribute('data-look') === 'rail'
    const rail = { what: 'the height', given: bar.getBoundingClientRect().height, wanted: readerOf(bar)('--ts-size-rail') }
    return { name: `"${words}" in ${example}`, lengths: isRail ? [rail] : measureTile(bar) }
  })
}
