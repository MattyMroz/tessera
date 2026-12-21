import { SETTLED, type Box, type ScreenAxis, type Walls } from './edges'

// ── Types ─────────────────────────────────────────────────────────────────────

export type Point = { readonly x: number; readonly y: number }
export type Rect = { readonly left: number; readonly top: number; readonly width: number; readonly height: number }
export type Size = { readonly width: number; readonly height: number }
export type Scrollport = Pick<Element, 'clientWidth' | 'clientHeight' | 'scrollLeft' | 'scrollTop'>
export type Padding = Pick<CSSStyleDeclaration, 'paddingLeft' | 'paddingTop' | 'paddingRight' | 'paddingBottom'>
export type Placement = 'reveal' | 'follow' | 'slide' | 'hide' | 'stay'
export type PillSource = 'hover' | 'focus' | 'active'
export type PillTargets<T> = { readonly [S in PillSource]?: T | null }
export type PillPlace<T> = { readonly target: T | null; readonly box: Box | null; readonly visible: boolean }
export type Hit<T> = { closest(selector: string): T | null }

const SOURCES: readonly PillSource[] = ['hover', 'focus', 'active']
const ROUNDING = 1

// ── Targets ───────────────────────────────────────────────────────────────────

export function pickTarget<T extends { readonly isConnected: boolean }>(targets: PillTargets<T>, under: T | null = null): T | null {
  for (const source of SOURCES) {
    const target = targets[source]
    if (!target?.isConnected) continue
    return target === under ? null : target
  }
  return null
}

export function stickyHover<T>(hit: Hit<T> | null, contains: (node: T) => boolean, items: string, current: T | null): T | null {
  const item = hit?.closest(items) ?? null
  return item !== null && contains(item) ? item : current
}

export function inside(rect: Rect, x: number, y: number): boolean {
  return x > rect.left && x < rect.left + rect.width && y > rect.top && y < rect.top + rect.height
}

export function warm(hiddenAt: number | null, now: number, window: number): boolean {
  return hiddenAt !== null && now - hiddenAt <= window
}

// ── Places ────────────────────────────────────────────────────────────────────

function near(a: Box, b: Box): boolean {
  return [a.x - b.x, a.y - b.y, a.width - b.width, a.height - b.height].every((delta) => Math.abs(delta) < SETTLED)
}

export function place<T>(state: PillPlace<T>, target: T | null, box: Box | null, warmGroup = false): Placement {
  if (target === null || box === null || box.width <= 0 || box.height <= 0) return 'hide'
  if (state.box === null) return 'reveal'
  if (!state.visible) return warmGroup ? 'slide' : 'reveal'
  if (target !== state.target) return 'slide'
  return near(state.box, box) ? 'stay' : 'follow'
}

function scaleOf(rendered: number, layout: number): number {
  return layout > 0 && Math.abs(rendered - layout) >= ROUNDING ? rendered / layout : 1
}

export function measureBox(target: Rect, container: Rect, containerLayout: Size, inset: Point): Box {
  const scaleX = scaleOf(container.width, containerLayout.width)
  const scaleY = scaleOf(container.height, containerLayout.height)
  const width = target.width / scaleX
  const height = target.height / scaleY
  const centreX = (target.left + target.width / 2 - container.left) / scaleX - inset.x
  const centreY = (target.top + target.height / 2 - container.top) / scaleY - inset.y
  return { x: centreX - width / 2, y: centreY - height / 2, width, height }
}

export function wallsOf(container: Scrollport, padding: Padding, axis: ScreenAxis): Walls {
  const scroll = axis === 'x' ? container.scrollLeft : container.scrollTop
  const client = axis === 'x' ? container.clientWidth : container.clientHeight
  const start = Number.parseFloat(axis === 'x' ? padding.paddingLeft : padding.paddingTop) || 0
  const end = Number.parseFloat(axis === 'x' ? padding.paddingRight : padding.paddingBottom) || 0
  return { start: scroll + start, end: scroll + client - end }
}
