import type { Point, Rect } from '../../sliding/targets'
import { headingInto } from '../menu/submenu-pointer'

// ── Constants ─────────────────────────────────────────────────────────────────

export const LIST_LEVEL = 3
export const WINDOW_MARGIN = 16

// ── Types ─────────────────────────────────────────────────────────────────────

export type PanelWay = 'forward' | 'backward'

// ── Pointer ───────────────────────────────────────────────────────────────────

function turned({ x, y }: Point): Point {
  return { x: y, y: x }
}

export function headingToPanel(from: Point, to: Point, panel: Rect, side: string | undefined): boolean {
  const above = side === 'top'
  const reached = above ? to.y <= panel.top + panel.height : to.y >= panel.top
  if (reached) return false
  const { left, top, width, height } = panel
  return headingInto(turned(from), turned(to), { left: top, top: left, width: height, height: width }, above ? 'left' : 'right')
}

export function betweenItemAndPanel(point: Point, item: Rect, panel: Rect): boolean {
  const start = Math.min(item.top, panel.top)
  const end = Math.max(item.top + item.height, panel.top + panel.height)
  return point.x >= item.left && point.x <= item.left + item.width && point.y >= start && point.y <= end
}

// ── Panels ────────────────────────────────────────────────────────────────────

export function wayBetween<T>(items: readonly T[], from: T | null, to: T | null): PanelWay | null {
  if (from === null || to === null || from === to) return null
  return items.indexOf(to) > items.indexOf(from) ? 'forward' : 'backward'
}
