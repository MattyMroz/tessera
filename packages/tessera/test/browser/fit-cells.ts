import type { Page } from '@playwright/test'
import { compareLengths, round, type Finding } from './findings'

type Part = { readonly slot: string; readonly left: number; readonly right: number; readonly middle: number }

type Numbers = Readonly<Record<'size' | 'side' | 'icon' | 'gap' | 'inset' | 'least' | 'tip', number>>

export type Cell = {
  readonly name: string
  readonly look: string
  readonly left: number
  readonly right: number
  readonly parts: readonly Part[]
  readonly numbers: Numbers
}

const CLOSE = 0.05
const LOOSE = 'bare'
const ICONS: ReadonlySet<string> = new Set(['icon', 'iconEnd'])
const WRITTEN: ReadonlySet<string> = new Set(['label', 'input'])
const CELLS: ReadonlySet<string> = new Set(['cells', 'cellsEnd'])
const PLACES = ['icon', 'label', 'input', 'end', 'iconEnd', 'cells', 'cellsEnd'] as const

export async function readCells(page: Page): Promise<Cell[]> {
  return page.locator("[data-block='box'] > [data-block='cell']").evaluateAll(measureCells, PLACES)
}

export function judgeCell(cell: Cell, where: string): Finding[] {
  const { name, look, left, right, parts, numbers } = cell
  const [first, last] = [parts[0], parts.at(-1)]
  if (!first || !last) return [{ what: `${name} is empty`, where }]
  const inside = [
    ...parts.slice(1).flatMap((part, index) => judgeGap(cell, parts[index] ?? part, part, where)),
    ...parts.flatMap(({ slot, middle }) => (WRITTEN.has(slot) ? [] : compareLengths(`the ${slot} of ${name} is not in the middle of its line`, middle, numbers.size / 2, where))),
  ]
  if (look === LOOSE) return [...inside, ...compareLengths(`${name} does not start with its first thing`, first.left, left, where)]
  const isAlone = parts.length === 1 && ICONS.has(first.slot)
  const isClosed = ICONS.has(last.slot) && !isAlone
  const start = first.left - left - sideAt(first, look, numbers, isAlone)
  const end = right - last.right - sideAt(last, look, numbers, isAlone)
  return [
    ...(isAlone ? compareLengths(`${name} is not a square`, right - left, Math.max(numbers.size, numbers.least), where) : []),
    ...(isClosed ? compareLengths(`the last icon of ${name} is not at its end`, end, 0, where) : compareLengths(`the content of ${name} is not in the middle between its two sides`, start, end, where)),
    ...(start < -CLOSE ? [{ what: `the content of ${name} stands too close to its start`, where: `by ${round(-start)}px ${where}` }] : []),
    ...inside,
  ]
}

function sideAt({ slot }: Part, look: string, { size, side, icon, gap, inset, tip }: Numbers, isAlone: boolean): number {
  const centered = (size - icon) / 2
  if (CELLS.has(slot)) return inset
  if (!ICONS.has(slot)) return side
  if (isAlone) return centered
  if (look === 'field') return slot === 'icon' ? side : side - tip
  return Math.max(side - gap, centered)
}

function judgeGap({ name, numbers: { gap } }: Cell, before: Part, { slot, left }: Part, where: string): Finding[] {
  const distance = left - before.right
  if (slot !== 'iconEnd') return compareLengths(`the ${slot} of ${name} does not stand --ts-fit-gap after the thing before it`, distance, gap, where)
  return distance >= gap - CLOSE ? [] : [{ what: `the ${slot} of ${name} stands closer than --ts-fit-gap to the thing before it`, where: `${round(distance)}px ${where}` }]
}

function measureCells(cells: readonly (HTMLElement | SVGElement)[], places: typeof PLACES): Cell[] {
  return cells.map((cell) => {
    const root = cell.parentElement ?? cell
    const { left, right, top } = root.getBoundingClientRect()
    const read = (name: string): number => {
      cell.style.setProperty('text-indent', `var(${name})`)
      const length = Number.parseFloat(getComputedStyle(cell).textIndent)
      cell.style.removeProperty('text-indent')
      return length
    }
    const parts = [...cell.children].flatMap((part) => {
      const slot = places.find((place) => place === part.getAttribute('data-slot'))
      if (!slot) return []
      const { left: start, right: end, top: above, bottom: below } = part.getBoundingClientRect()
      return [{ slot, left: start, right: end, middle: (above + below) / 2 - top }]
    })
    const words = root.getAttribute('aria-label') ?? root.querySelector('input')?.getAttribute('aria-label') ?? root.textContent?.trim().slice(0, 30)
    const own = { size: read('--ts-own-size'), side: read(root.getAttribute('data-height') === 'line' ? '--ts-fit-near' : '--ts-own-side'), icon: read('--ts-own-icon') }
    const least = root.closest("[data-block='track']") ? read('--ts-size-target') - read('--ts-fit-seam') : 0
    const numbers = { ...own, gap: read('--ts-fit-gap'), inset: read('--ts-fit-inset'), tip: read('--ts-size-tip-down'), least }
    const example = root.closest('[data-demo]') ?? document.querySelector('[data-demo]')
    const name = `box "${words}" in ${example?.getAttribute('data-demo')}`
    return { name, look: root.getAttribute('data-look') ?? '', left, right, parts, numbers }
  })
}
