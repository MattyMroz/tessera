import { readMotion } from '../../sliding/motion'
import { createPopupFlight, menuGrace, type FlightPopup, type FlightPositioner } from '../../sliding/popup-flight'
import type { Point } from '../../sliding/targets'
import { SUBMENU_REST } from '../menu/submenu-pointer'
import { betweenItemAndPanel, headingToPanel } from './navigation-menu-values'

// ── Types ─────────────────────────────────────────────────────────────────────

export type PanelAnchor = { readonly contextElement: Element; readonly getBoundingClientRect: () => DOMRect }

export type PanelFlight = (hanger: HTMLElement, panel: HTMLElement, opener: () => string | undefined) => () => void

export type BarPointer = {
  readonly items: string
  readonly openers: string
  readonly shown: HTMLElement | null
  readonly panel: () => HTMLElement | null
  readonly show: (opener: HTMLElement | null) => void
}

type Panel = FlightPopup & { readonly element: HTMLElement }

// ── Panel ─────────────────────────────────────────────────────────────────────

const RTL = ':dir(rtl)'
const WATCHED = ['style', 'data-closed'] as const
const MIRRORED: Readonly<Record<string, string>> = { start: 'end', end: 'start' }

export function anchorUnder(menu: HTMLElement, opener: HTMLElement): PanelAnchor {
  return {
    contextElement: opener,
    getBoundingClientRect() {
      const { left, width } = opener.getBoundingClientRect()
      const { top, height } = menu.getBoundingClientRect()
      return new DOMRect(left, top, width, height)
    },
  }
}

function placeOf(positioner: HTMLElement): FlightPositioner {
  return {
    style: {
      get transform() {
        const { left, right, top, bottom } = positioner.style
        return `${left} ${right} ${top} ${bottom}`.trim()
      },
    },
    hasAttribute: (name) => positioner.hasAttribute(name),
  }
}

function panelOf(element: HTMLElement): Panel {
  const pinnedEdge = (): string | undefined => {
    const { align } = element.dataset
    if (align === undefined || !element.matches(RTL)) return align
    return MIRRORED[align] ?? align
  }
  return {
    element,
    get isConnected() {
      return element.isConnected
    },
    get dataset() {
      return { ...element.dataset, align: pinnedEdge() }
    },
    getBoundingClientRect: () => element.getBoundingClientRect(),
    animate: (keyframes, options) => element.animate(keyframes, options),
  }
}

export function createPanelFlight(): PanelFlight {
  const flight = createPopupFlight<Panel>({ grace: menuGrace, motion: ({ element }) => readMotion(element) })
  return (hanger, element, opener) => {
    const place = placeOf(hanger)
    const panel = panelOf(element)
    const update = (): void => flight.update(place, panel, opener())
    const observer = new MutationObserver(update)
    observer.observe(hanger, { attributes: true, attributeFilter: [...WATCHED] })
    update()
    return () => {
      observer.disconnect()
      flight.release(place, panel)
    }
  }
}

// ── Pointer ───────────────────────────────────────────────────────────────────

const SAMPLE = 4

export function watchBarPointer(bar: HTMLElement, { items, openers, shown, panel, show }: BarPointer): () => void {
  const view = bar.ownerDocument
  const page = view.documentElement
  const source: EventTarget = shown ? view : bar
  let muted = shown ? null : bar.querySelector<HTMLElement>(`:is(${items}):hover`)
  let sample: Point | null = null
  let heading = false
  let waiting: HTMLElement | null | undefined
  let timer: number | undefined

  const cancel = (): void => {
    window.clearTimeout(timer)
    waiting = undefined
  }
  const settle = (next: HTMLElement | null): void => {
    cancel()
    if (next !== shown) show(next)
  }
  const rest = (next: HTMLElement | null): void => {
    cancel()
    waiting = next
    timer = window.setTimeout(() => settle(next), SUBMENU_REST)
  }
  const itemUnder = (target: Element | null): HTMLElement | null => {
    const item = target?.closest<HTMLElement>(items) ?? null
    return item && bar.contains(item) ? item : null
  }
  const track = (point: Point, popup: HTMLElement | null): void => {
    if (sample && popup) {
      if (Math.hypot(point.x - sample.x, point.y - sample.y) < SAMPLE) return
      heading = headingToPanel(sample, point, popup.getBoundingClientRect(), popup.dataset.side)
    }
    sample = point
  }
  const closed = (item: HTMLElement | null): void => {
    const next = item?.matches(openers) && item !== muted ? item : null
    if (next === null) cancel()
    else if (waiting !== next) rest(next)
  }
  const onMove = (event: Event): void => {
    if (!(event instanceof PointerEvent) || event.pointerType !== 'mouse') return
    const target = event.target instanceof Element ? event.target : null
    const item = itemUnder(target)
    if (item !== muted) muted = null
    if (!shown) {
      closed(item)
      return
    }
    const point = { x: event.clientX, y: event.clientY }
    const popup = panel()
    track(point, popup)
    const inside =
      item === shown ||
      popup?.contains(target) === true ||
      (item === null && popup !== null && betweenItemAndPanel(point, shown.getBoundingClientRect(), popup.getBoundingClientRect()))
    if (inside) {
      cancel()
      return
    }
    const next = item?.matches(openers) ? item : null
    if (heading) rest(next)
    else if (item) settle(next)
    else if (waiting !== null) rest(null)
  }
  const onLeave = (): void => {
    muted = null
    if (shown) rest(null)
    else cancel()
  }

  source.addEventListener('pointermove', onMove, { passive: true })
  const edge = shown ? page : bar
  edge.addEventListener('pointerleave', onLeave)
  return () => {
    cancel()
    source.removeEventListener('pointermove', onMove)
    edge.removeEventListener('pointerleave', onLeave)
  }
}

// ── Room ──────────────────────────────────────────────────────────────────────

export function watchRoom(menu: HTMLElement, parts: readonly HTMLElement[], onRoom: (fits: boolean) => void): () => void {
  let needed = 0
  const measure = (): void => {
    const gap = Number.parseFloat(getComputedStyle(menu).columnGap) || 0
    const widths = parts.map((part) => part.offsetWidth).filter((width) => width > 0)
    if (widths.length > 0) needed = widths.reduce((sum, width) => sum + gap + width, -gap)
    onRoom(menu.clientWidth >= needed)
  }
  const observer = new ResizeObserver(measure)
  observer.observe(menu)
  for (const part of parts) observer.observe(part)
  measure()
  return () => observer.disconnect()
}
