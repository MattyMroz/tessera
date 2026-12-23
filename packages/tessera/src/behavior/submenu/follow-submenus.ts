import { findThing, isUsable } from '../things'
import { isHeadingInto, type Point } from './heading'
import type { Submenus } from './submenus'

export type SubmenuRules = { readonly submenus: Submenus; readonly readWait: () => number; readonly readSlack: () => number }

const OPENS = '[aria-haspopup]'
const POINTED = ['pointermove', 'mousemove', 'mouseover', 'pointerover'] as const

export function followSubmenus(list: HTMLElement, { submenus, readWait, readSlack }: SubmenuRules): () => void {
  const listening = new AbortController()
  const everywhere = { capture: true, signal: listening.signal }
  let last: Point | undefined
  let isHeading = false
  let timer: ReturnType<typeof setTimeout> | undefined

  const settle = (row: HTMLElement): void => {
    isHeading = false
    submenus.open(row.matches(OPENS) ? row : undefined)
    row.focus({ preventScroll: true })
  }
  const steer = (point: Point): void => {
    const target = findPopup(submenus.opened())
    if (!target || !last) isHeading = false
    else if (Math.hypot(point.x - last.x, point.y - last.y) < readSlack()) return
    else isHeading = isHeadingInto(last, point, target.getBoundingClientRect())
    last = point
  }
  const move = (event: MouseEvent): void => {
    if (event instanceof PointerEvent && event.pointerType !== 'mouse') return
    if (event.type === 'pointermove') steer({ x: event.clientX, y: event.clientY })
    const row = findThing(list, event.target)
    const opened = submenus.opened()
    const crosses = opened !== undefined && isHeading && row !== opened
    if (crosses) event.stopPropagation()
    if (event.type !== 'pointermove') return
    clearTimeout(timer)
    if (!(row instanceof HTMLElement) || !isUsable(row) || row === opened) return
    if (!crosses && opened) submenus.open(undefined)
    if (crosses || row.matches(OPENS)) timer = setTimeout(() => settle(row), readWait())
  }

  for (const name of POINTED) list.addEventListener(name, move, everywhere)
  list.addEventListener('pointerleave', () => clearTimeout(timer), { signal: listening.signal })
  return () => {
    clearTimeout(timer)
    listening.abort()
  }
}

function findPopup(trigger: HTMLElement | undefined): Element | null | undefined {
  const id = trigger?.getAttribute('aria-controls')
  return id ? trigger?.ownerDocument.getElementById(id) : undefined
}
